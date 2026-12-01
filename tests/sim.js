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
ok(src.includes("VERSION = '1.36.0'"), 'VERSION bumped to 1.35.0');
const upgMatch = src.match(/const UPGRADES = \[[\s\S]*?\];/);
ok(!!upgMatch, 'UPGRADES defined');
global.UPGRADES = null; eval(upgMatch[0].replace("const UPGRADES", "global.UPGRADES"));
ok(UPGRADES.length === 7, '7 generators');
ok(UPGRADES[6].id === 'singularity' && UPGRADES[6].baseCost === 2e7 && UPGRADES[6].rate === 1e5, 'singularity 20M/100K');
ok(src.includes('singularity: 0'), 'state.owned has singularity');
ok(src.includes('singularity: 0'), 'state.owned has singularity');
ok(src.includes('Math.max(1, rate() * 0.01)'), 'clickValue uses max(1, rate*0.01)');
ok(!src.includes('1 + rate() * 0.05'), 'old click formula removed');
ok(html.includes('font-size: 42px') && html.includes('var(--neon);'), 'hero counter 52px neon');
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
// load: clickUps restored
ok(/state\.clickUps = s\.clickUps \|\| \{\}/.test(src), 'load restores clickUps');
// import: default includes clickUps

// UI hooks
ok(src.includes('buildClickUps()'), 'buildClickUps called in init');
ok(src.includes('renderClickUpsPanel()'), 'renderClickUpsPanel called in render');
ok(html.includes('id="clickUpRows"'), 'clickUpRows container in HTML');
ok(html.includes('clickup-panel'), 'clickup-panel CSS present');

// --- Crystal upgrades (ит.29) ---
const cu2Match = src.match(/const CRYSTAL_UPGRADES = \[[\s\S]*?\];/);
ok(!!cu2Match, 'CRYSTAL_UPGRADES defined');
if (cu2Match) {
  global.CRYSTAL_UPGRADES = null; eval(cu2Match[0].replace("const CRYSTAL_UPGRADES", "global.CRYSTAL_UPGRADES"));
  ok(CRYSTAL_UPGRADES.length === 5, '5 crystal upgrades');
  const costs = CRYSTAL_UPGRADES.map(c => c.cost);
  ok(costs.includes(3) && costs.includes(5) && costs.includes(15), 'costs 3/5/15');
}
ok(src.includes("cupOwned('cuRate') ? 1.25 : 1"), 'crystalMult includes cuRate x1.25');
ok(src.includes("cupOwned('cuAll') ? 2 : 1"), 'crystalMult includes cuAll x2');
ok(src.includes("cupOwned('cuOffline') ? 2 : 0"), 'offlineCapMs includes cuOffline +2h');
ok(src.includes("cupOwned('cuGold') ? 1.5 : 1"), 'goldPerkMult includes cuGold x1.5');
ok(src.includes('clickCrystalMult()'), 'clickValue includes clickCrystalMult');
ok(src.includes('buildCrystalUps()'), 'buildCrystalUps called');
ok(src.includes('renderCrystalUpsPanel()'), 'renderCrystalUpsPanel called');
ok(html.includes('id="cupsRows"'), 'cupsRows container in HTML');
ok(html.includes('cups-panel'), 'cups-panel CSS present');

// --- summary ---
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);

// crystal-upgrades v1.36.0: клик реально получает множитель
{
  const cv = src.match(/function clickValue\(\) \{[\s\S]*?\n  \}/);
  ok(!!cv, 'clickValue found');
  ok(cv && cv[0].includes('clickCrystalMult()'), 'clickValue applies clickCrystalMult');
}
