import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const raw=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');const js=raw.match(/<script>([\s\S]+)<\/script>/)[1];
const els=new Map();const get=id=>{if(!els.has(id))els.set(id,{value:'',hidden:true,innerHTML:'',textContent:'',disabled:false,querySelector(){return null},focus(){},addEventListener(){},reset(){},requestSubmit(){}});return els.get(id)}
const storage={};const context=vm.createContext({document:{getElementById:get,querySelectorAll:()=>[],addEventListener(){},activeElement:null},localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v},Intl,Date,JSON,console});
vm.runInContext(js,context);const run=code=>vm.runInContext(code,context);
assert.equal(run('items.length'),6);assert.equal(run('fits({w:65,h:90},85,60)'),true);assert.equal(run('fits({w:65,h:90},95,60)'),false);
run('query={type:"fabric",w:85,h:60,dist:3};render()');assert.match(get('cards').innerHTML,/Лён оливковый/);assert.doesNotMatch(get('cards').innerHTML,/Хлопок молочный/);
run('reserve(1); cartRender()');assert.equal(get('badge').textContent,1);assert.match(get('total').textContent,/250/);assert.match(get('cards').innerHTML,/Пока нет/);run('reserve(1)');assert.equal(run('reserved.length'),1);assert.equal(JSON.parse(storage['petlya-reserved-v1']).length,1);run('cancel(1)');assert.equal(get('badge').textContent,0);assert.match(get('cards').innerHTML,/Лён оливковый/);
assert.match(run('esc("<img>")'),/&lt;img&gt;/);
run('query={type:"all",w:500,h:500,dist:10};render()');assert.match(get('cards').innerHTML,/Пока нет/);
console.log("PASS: match checks both orientations; incompatible dimensions rejected; filtering by material and distance; reserve; repeat-reserve guard; total; cancellation; localStorage payload; empty state; escaping user HTML.");
console.log("Scope: Node VM with minimal mock DOM, not browser E2E. Real browser test blocked; no browser screenshots generated.");
