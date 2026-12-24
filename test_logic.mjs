import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8').split('<script>')[1].split('</script>')[0];
const el={},store={};
function get(id){
 return el[id]??={value:({dist:'10',type:'all',sort:'dist'})[id]||'',checked:true,classList:{toggle(){}},setAttribute(){},showModal(){this.open=true},close(){this.open=false}};
}
const ctx=vm.createContext({localStorage:{getItem:key=>store[key],setItem:(k,v)=>store[k]=v},document:{getElementById:get,querySelectorAll:()=>[],addEventListener(){}},clearTimeout(){},setTimeout(){}});
const run=x=>vm.runInContext(x,ctx);
run(src);
assert.equal(run('matching().length'),6);
run('query={type:"fabric",w:85,h:60,rotate:true,dist:3};render()');
assert.equal(run('matching().length'),1);
assert.equal(run('matching()[0].name'),'Лён оливковый');
assert.equal(run('used(find(1))'),87);
assert.equal(run('fits(find(1),85,60,false)'),false);
assert.equal(run('fits(find(1),500,500)'),false);
run('view(find(1))');assert.match(el.panel.innerHTML,/750 см²/);
run('reserve(1);reserve(1);cartRender()');
assert.equal(run('matching().length'),0);
assert.match(el.panel.innerHTML,/250/);
assert.deepEqual(JSON.parse(store['petlya2-bag']),[1]);
run('cancel(1)');assert.equal(run('matching().length'),1);
run('query=current();onlyFav=true;fav=[2];render()');assert.equal(run('matching()[0].id'),2);
run('onlyFav=false;$("sort").value="price"');assert.equal(run('matching()[0].price'),90);
assert.equal(run('esc("<i>")'),'&lt;i&gt;');
console.log("PASS • 6 listings, dimensions, rotation on/off, distance, area, booking, duplicate prevention, cancellation, saved state, favorites, sorting, escaping.");
