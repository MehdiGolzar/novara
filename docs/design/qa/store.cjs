const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const elems={},intervals=[],stored={};
const mock=()=>({value:'',innerHTML:'',innerText:'',textContent:'',children:[],dataset:{},clientWidth:750,clientHeight:500,naturalWidth:760,naturalHeight:500,open:false,hidden:false,style:{},classList:{contains(){return false},add(){},remove(){},toggle(){}},querySelector(){return null},querySelectorAll(){return []},reportValidity(){return true},focus(){},showModal(){this.open=true},close(){this.open=false},setAttribute(){},addEventListener(){},insertAdjacentHTML(pos,txt){this.innerHTML+=txt}});
const get=id=>elems[id]||(elems[id]=mock());
const path=require('node:path');
const output=(name,val)=>{assert(!val.includes('undefined'),name)};
const t={assert,console,output,get,intervals,stored,matchMedia:()=>({matches:false}),setTimeout:()=>{},clearTimeout(){},setInterval(f,x){intervals.push([f,x])},localStorage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},document:{...mock(),getElementById:get},scrollTo(){},addEventListener(){},event:{preventDefault(){}}};
for(let id of 'notice head app bar foot dlg studio toast seed'.split(' '))t[id]=get(id);
t.seed.textContent='null';t.studio.hidden=true;t.window=t;
const filename=process.argv[2]||path.join(__dirname,'../prototype/Novara-Integrated-5.4-R1.html');
const source=Buffer.from(fs.readFileSync(filename,'utf8').split('const shopSource="')[1].split('"')[0],'base64').toString();
const appSrc=source.split('id=seed>null</script><script>')[1]?.split('</script>')[0];
assert.ok(appSrc,'Expected Novara 5.2 demo HTML with seed and embedded script');
vm.createContext(t);
function run(str){return vm.runInContext(str,t,{displayErrors:true})}

t.parent={publicItems:()=>[1,13].map(id=>({id,name:'Sample',category:'test',features:[{key:'testkey',value:'testval'}],variants:['a','b'].map((shade,i)=>({shade,sku:id===13?shade:id+shade,label:'m',image:'test'+i,hex:'#123456',price:12000,stock:7,limit:2,active:true}))}))};
run(appSrc);
run("product(12);assert.ok(app.innerHTML.includes('testval'));assert.equal(countLeft(12,1,0),2);openVariant(12,1,0);assert.equal(variantCover(12,1,0),'test1');add(12,1,0);add(12,1,0);add(12,1,0);assert.equal(bag['12-1-0'],2);go('cart');go('home');list();product(0)");

t.parent.demoBag=[{key:'12-0-0',qty:5,sku:'b'}];
run("bag={};showManaged(13);assert.equal(bag['12-1-0'],2);assert.equal(bag['12-0-0'],undefined)");
console.log('PASS new product, key/value, second photo, order ceiling, restoration by SKU')

run("branches.push({id:24,parent:17,title:'sport',keys:[]});installCatalog([{...managed.get(12),categoryId:24}]);assert.ok(inBranch(12,2)&&inBranch(12,16)&&inBranch(12,17)&&inBranch(12,24));assert.ok(!inBranch(12,0));list(2);product(12);assert.match(app.innerHTML,/sport/)");
console.log('PASS product in all ancestors and linked trail');

run(`
const demoItem={...managed.get(12),intro:'introText',description:'descriptionText',introImages:[{src:'image-one',alt:'photo1'}],descriptionImages:[{src:'image-two',alt:'photo2'}],features:[{key:'Origin',value:'Iran',filterable:true},{key:'detail',value:'privateFilter'}],variants:[{...managed.get(12).variants[0],label:'',shade:''}]};
installCatalog([demoItem]);prepareFacets();
assert.ok(readProductRoute('#product-12-0-0'));
const output5=detail(12);
for(const label of ['introText','descriptionText','image-one','image-two','<table class=specTable','<th scope=row>Origin','part-comments'])assert.ok(output5.includes(label),label);
assert.ok(!managedChoices(12).includes('selectManaged('));
const key5=facetKeys([12]).find(k=>titles[k]==='Origin');
assert.ok(key5);assert.ok(!facetKeys([0]).includes(key5));assert.ok(!facetKeys([12]).includes('color'));
assert.ok(accepts(12,{[key5]:['Iran']}));assert.ok(!accepts(12,{[key5]:['Japan']}));
assert.ok(!facetKeys([12]).some(k=>titles[k]==='detail'));
assert.ok(!storyHtml(12,'intro').includes('image-two'));
installCatalog([{...demoItem,intro:'',introImages:[],description:'',descriptionImages:[],features:[]}]);
assert.ok(!productSections(12).includes('part-intro'));
assert.ok(!productSections(12).includes('part-description'));
assert.ok(!productSections(12).includes('part-specs'));
assert.ok(productSections(12).includes('part-comments'));
`);
console.log('PASS optional model, cart link, sections, images, empty content and scoped facets');

t.parent.clientOrder=id=>id===140482?{status:'sent',tracking:'TRACK123',carrier:'Post',title:'ارسال'}:null;
run("showManaged(-140482);assert.ok(app.innerHTML.includes('TRACK123'));installCatalog([{...demoItem,brand:'Brand',gallery:['picture2'],variants:[{...demoItem.variants[0],sale:5000,days:2,supply:'direct'}]}]);assert.equal(variant(12,0,0).cash,5000);assert.equal(statusR(12,0,0).mode,'direct');assert.ok(photoList(12,0).some(p=>p.src==='picture2'));installCatalog([{...demoItem,publication:'draft'}]);assert.equal(card(12),'')");
console.log('PASS customer tracking, sale, sourcing, gallery and draft');

t.parent.clientOrder=id=>id===140426?{status:'returned',claim:{stage:'paid',title:'paid',amount:3360000,ref:'CASE-REF'}}:null;
run("showManaged(-140426);assert.ok(app.innerHTML.includes('CASE-REF'));assert.ok(!app.innerHTML.includes('returnOrder52()'))");
console.log('PASS customer refund receipt and completed claim');
