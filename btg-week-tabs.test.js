var assert = require('assert');
var fs = require('fs');
var path = require('path');

var html = fs.readFileSync(path.join(__dirname, 'beat-the-golfdoc.html'), 'utf8');
var js = fs.readFileSync(path.join(__dirname, 'btg-week-tabs.js'), 'utf8');

assert.ok(html.indexOf('id="standings"') !== -1, 'standings section missing');
assert.ok(html.indexOf('role="tablist"') !== -1, 'tablist missing');
assert.ok(html.indexOf('Bowl Week LIVE') !== -1, 'bowl week tab missing');
assert.ok(html.indexOf('Current / Week 16') !== -1, 'current tab missing');
assert.ok(html.indexOf('Week 15 (Army–Navy)') !== -1, 'week 15 tab missing');
assert.ok(html.indexOf('Season Standings') !== -1, 'season tab missing');
assert.ok(html.indexOf('data-tab="bowl-week"') !== -1);
assert.ok(html.indexOf('data-tab="current"') !== -1);
assert.ok(html.indexOf('id="tab-bowl-week"') !== -1 && html.indexOf('aria-selected="true"') !== -1);
assert.ok(html.indexOf('<!-- BOWL-WEEK-LIVE:START -->') !== -1);
assert.ok(html.indexOf('<!-- BOWL-WEEK-LIVE:END -->') !== -1);
assert.ok(html.indexOf('id="bowl-week-standings"') !== -1);
assert.ok(html.indexOf('Bowl Week Live Standings') !== -1);
assert.ok(html.indexOf('56.60') !== -1);
assert.ok(html.indexOf('Sunshine') !== -1);
assert.ok(html.indexOf('id="week-16-results"') !== -1);
assert.ok(html.indexOf('id="week-15-results"') !== -1);
assert.ok(html.indexOf('id="week-14-results"') !== -1);
assert.ok(html.indexOf('id="week-13-results"') !== -1);
assert.ok(html.indexOf('id="week-12-results"') !== -1);
assert.ok(html.indexOf('id="season-standings"') !== -1);
assert.ok(html.indexOf('id="team-standings"') !== -1);
assert.ok(html.indexOf('DBREEZY') !== -1);
assert.ok(html.indexOf('8.50') !== -1);
assert.ok(html.indexOf('Red raiders natty') !== -1);
assert.ok(html.indexOf('8.25') !== -1);
assert.ok(html.indexOf('48-36-1') !== -1);
assert.ok(html.indexOf('btg-week-tabs.js') !== -1);
assert.strictEqual(html.indexOf('mailto:'), html.lastIndexOf('mailto:'));
assert.ok(!/call_sign[^<]*@/.test(html));
assert.ok(js.indexOf("initial = tabFromHash(location.hash) || 'bowl-week'") !== -1);
assert.ok(js.indexOf('#week-15-results') !== -1);
assert.ok(js.indexOf('#bowl-week-standings') !== -1);
assert.ok(js.indexOf('#week-16-results') !== -1);

var week12 = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/btg-live-week12.json'), 'utf8'));
assert.ok(html.indexOf('Texas Hoss') !== -1);
assert.strictEqual(week12.week, 12);
assert.strictEqual(JSON.stringify(week12).indexOf('@'), -1);

console.log('btg-week-tabs tests passed');
