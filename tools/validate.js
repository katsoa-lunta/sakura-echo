/* 《樱色回声》剧本全路径遍历验证 */
const fs = require('fs'), path = require('path');
global.window = {};
require('/Coze/Drive/game/sakura-echo/js/story.js');
const STORY = window.STORY;
const root = '/Coze/Drive/game/sakura-echo';
const endings = new Set(), errors = [], routesHit = new Set();
const routeCastChecks = new Set(), routeCastErrors = new Set();
let paths = 0, sayCount = 0;
const checked = new Set();
function checkRouteCast(route, chars) {
  const forbidden = route === 'route_koharu' ? ['mio']
    : route === 'route_mio' ? ['koharu']
    : ['koharu', 'mio'];
  forbidden.forEach(name => {
    if (chars[name]) routeCastErrors.add(`${route} 开场残留立绘: ${name} (在场: ${Object.keys(chars).join(', ')})`);
  });
  routeCastChecks.add(route);
}
function checkAsset(p) {
  if (checked.has(p)) return;
  checked.add(p);
  if (!fs.existsSync(path.join(root, p))) errors.push('缺失素材: ' + p);
}
function run(label, idx, vars, chars) {
  let guard = 0, pendingRoute = null;
  while (true) {
    if (++guard > 3000) { errors.push('疑似死循环: ' + label); return; }
    const cmds = STORY.labels[label];
    if (!cmds) { errors.push('未知label: ' + label); return; }
    if (idx >= cmds.length) { errors.push('指令越界: ' + label); return; }
    const c = cmds[idx];
    if (c.say) {
      // 在每条线路的首个对白前检查开场可见立绘；此时入口 hide 已执行。
      if (pendingRoute) { checkRouteCast(pendingRoute, chars); pendingRoute = null; }
      sayCount++; idx++; continue;
    }
    idx++;
    if (c.bg) checkAsset(`assets/bg/${c.bg}.png`);
    else if (c.bgm) checkAsset(`assets/bgm/${c.bgm}.mp3`);
    else if (c.show) {
      const prev = chars[c.show] || {};
      const expr = c.expr || prev.expr || 'normal';
      chars[c.show] = { expr, pos: c.pos || prev.pos || 'center' };
      checkAsset(`assets/chars/cut/${c.show}_${expr}.png`);
    }
    else if (c.hide) delete chars[c.hide];
    else if (c.choice) {
      c.choice.forEach(opt => {
        paths++;
        if (!STORY.labels[opt.goto]) { errors.push('选项指向未知label: ' + opt.goto); return; }
        const nv = JSON.parse(JSON.stringify(vars));
        if (opt.add) Object.keys(opt.add).forEach(k => nv[k] = (nv[k] || 0) + opt.add[k]);
        run(opt.goto, 0, nv, JSON.parse(JSON.stringify(chars)));
      });
      return;
    }
    else if (c.goto) { label = c.goto; idx = 0; }
    else if (c.route) {
      const k = vars.koharu, m = vars.mio;
      if (k >= 4 && k > m) label = 'route_koharu';
      else if (m >= 4 && m > k) label = 'route_mio';
      else label = 'route_normal';
      routesHit.add(label + ` (k=${k},m=${m})`);
      pendingRoute = label;
      idx = 0;
    }
    else if (c.cg) checkAsset(`assets/cg/${c.cg}.png`);
    else if (c.ending) {
      checkAsset(`assets/cg/${c.ending.cg}.png`);
      endings.add(c.ending.id);
      return;
    }
  }
}
checkAsset('assets/cg/title.png');
run(STORY.start, 0, { koharu: 0, mio: 0 }, {});
console.log('=== 验证结果 ===');
console.log('穷举选项路径数:', paths);
console.log('台词总触发次数(含重复路径):', sayCount);
console.log('到达结局:', [...endings].join(', '));
console.log('线路判定覆盖:', routesHit.size, '种组合');
['koharu', 'mio', 'normal'].forEach(e => {
  if (!endings.has(e)) errors.push('结局不可达: ' + e);
});
console.log('素材引用检查:', checked.size, '个文件');
console.log('立绘残留断言:', [...routeCastChecks].sort().join(', ') || '未执行');
['route_koharu', 'route_mio', 'route_normal'].forEach(route => {
  if (!routeCastChecks.has(route)) errors.push('未执行立绘断言: ' + route);
});
routeCastErrors.forEach(e => errors.push(e));
if (errors.length) { console.log('❌ 错误:'); errors.forEach(e => console.log('  -', e)); process.exit(1); }
console.log('✅ 全部通过：三条结局均可达，无死链，素材完整，分线入口无残留立绘');
