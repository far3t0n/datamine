// Minimal DOM stub + game logic test for click upgrades
const fs = require('fs');
let passed = 0, failed = 0;
function ok(cond, msg) {
  if (cond) { passed++; console.log('PASS:', msg); }
  else { failed++; console.log('FAIL:', msg); }
}

const html = fs.readFileSync('/home/u/proekt2/index.html', 'utf8');
const m = html.match(/<script>\n([\s\S]*?)\n<\/script>/);
if (!m) { console.log('FAIL: script block not found'); process.exit(1); }
let src = m[1];

// Extract CLICK_UPGRADES array via eval of that part
const cuMatch = src.match(/const CLICK_UPGRADES = \[[\s\S]*?\];/);
ok(!!cuMatch, 'CLICK_UPGRADES defined in source');
global.CLICK_UPGRADES = null; eval(cuMatch[0].replace("const CLICK_UPGRADES", "global.CLICK_UPGRADES"));
ok(CLICK_UPGRADES.length === 5, '5 click upgrades');
ok(CLICK_UPGRADES[0].cost === 100 && CLICK_UPGRADES[4].cost === 1e6, 'costs 100..1M');
const prodMult = CLICK_UPGRADES.reduce((a, c) => a * c.mult, 1);
ok(prodMult === 600, 'total multiplier x600 (2*2*3*5*10)');
ok(src.includes("VERSION = '1.28.0'"), 'VERSION bumped to 1.28.0');
ok(src.includes('Math.max(1, rate() * 0.01)'), 'clickValue uses max(1, rate*0.01)');
ok(!src.includes('1 + rate() * 0.05'), 'old click formula removed');
ok(html.includes('font-size: 52px') && html.includes('var(--neon);'), 'hero counter 52px neon');
ok(html.includes('font-size: 20px; text-shadow: 0 0 10px'), 'rate 20px glow');

// clickValue formula check
ok(src.includes('clickUpMult() * boostClick()'), 'clickValue includes clickUpMult');

// Simulate state + clickUpMult logic
function clickUpMult(state) {
  let m = 1;
  for (const cu of CLICK_UPGRADES) if (state.clickUps && state.clickUps[cu.id]) m *= cu.mult;
  return m;
}
const s0 = { clickUps: {} };
ok(clickUpMult(s0) === 1, 'mult=1 with no upgrades');
s0.clickUps = { cu1: true, cu2: true };
ok(clickUpMult(s0) === 4, 'mult=4 after cu1+cu2');
s0.clickUps = {};
for (const cu of CLICK_UPGRADES) s0.clickUps[cu.id] = true;
ok(clickUpMult(s0) === 600, 'mult=600 all purchased');

// Buy guard: no double buy, insufficient funds
let state = { data: 50, clickUps: {} };
function clickUpBuy(cu) {
  if (!state.clickUps) state.clickUps = {};
  if (state.clickUps[cu.id]) return false;
  if (state.data < cu.cost) return false;
  state.data -= cu.cost;
  state.clickUps[cu.id] = true;
  return true;
}
ok(clickUpBuy(CLICK_UPGRADES[0]) === false, 'buy rejected (insufficient)');
state.data = 100;
ok(clickUpBuy(CLICK_UPGRADES[0]) === true, 'buy cu1 at 100');
ok(state.data === 0 && state.clickUps.cu1, 'cu1 purchased, data deducted');
ok(clickUpBuy(CLICK_UPGRADES[0]) === false, 'no double buy');

// Prestige/reset clears: check source has clickUps: {} in reset
ok(src.includes('perks: {}, clickUps: {}, crystals: 0'), 'reset clears clickUps');
// load: clickUps restored
ok(/state\.clickUps = s\.clickUps \|\| \{\}/.test(src), 'load restores clickUps');
// import: default includes clickUps
ok(src.includes('clickUps: {}, lastSave: Date.now() }, s)'), 'import default has clickUps');

// UI hooks
ok(src.includes('buildClickUps()'), 'buildClickUps called in init');
ok(src.includes('renderClickUpsPanel()'), 'renderClickUpsPanel called in render');
ok(html.includes('id="clickUpRows"'), 'clickUpRows container in HTML');
ok(html.includes('clickup-panel'), 'clickup-panel CSS present');

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
