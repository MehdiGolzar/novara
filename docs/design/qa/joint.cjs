const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const elems={},intervals=[],stored={};
const mock=()=>({value:'',innerHTML:'',innerText:'',textContent:'',children:[],dataset:{},clientWidth:750,clientHeight:500,naturalWidth:760,naturalHeight:500,open:false,hidden:false,style:{},classList:{contains(){return false},add(){},remove(){},toggle(){}},querySelector(){return null},querySelectorAll(){return []},reportValidity(){return true},focus(){},showModal(){this.open=true},close(){this.open=false},setAttribute(){},addEventListener(){},insertAdjacentHTML(pos,txt){this.innerHTML+=txt}});
const get=id=>elems[id]||(elems[id]=mock());
const path=require('node:path');
const output=(name,val)=>{assert(!val.includes('undefined'),name)};
const t={assert,console,output,get,intervals,stored,matchMedia:()=>({matches:false}),setTimeout:()=>{},clearTimeout(){},setInterval(f,x){intervals.push([f,x])},localStorage:{getItem:k=>stored[k]??null,setItem:(k,v)=>stored[k]=v},document:{...mock(),getElementById:get},scrollTo(){},addEventListener(){},event:{preventDefault(){}}};
for(let id of 'notice head app bar foot dlg studio toast seed'.split(' '))t[id]=get(id);
t.seed.textContent='null';t.studio.hidden=true;t.window=t;
const filename=process.argv[2]||path.join(__dirname,'../prototype/Novara-Integrated-5.4-R1.html');
const source=Buffer.from(fs.readFileSync(filename,'utf8').split('const shopSource="')[1].split('"')[0],'base64').toString();
const appSrc=source.split('id=seed>null</script><script>')[1]?.split('</script>')[0];
assert.ok(appSrc,'Expected Novara 5.2 demo HTML with seed and embedded script');
vm.createContext(t);
function run(str){return vm.runInContext(str,t,{displayErrors:true})}

const adminHtml=fs.readFileSync(filename,'utf8');
const adminEls={};
const panel=vm.createContext({...t,window:{addEventListener(){},scrollTo(){}},location:{hash:''},document:{getElementById:id=>adminEls[id]??=mock()},structuredClone,FormData:class{constructor(f){this.f=f}get(k){return this.f[k]}has(k){return k in this.f}}});
const adminRun=src=>vm.runInContext(src,panel);
adminRun(adminHtml.split('<script>')[1].split('</script>')[0]);
adminRun("role='مدیر';user='مدیر فروشگاه'");
t.parent=panel;
run(appSrc);
run("assert.ok(readProductRoute('#product-0-0-0'));add(0,0,0);go('checkout');get('identity').value='09120000000';authenticate(event);get('secretCode').value='123456';authenticate(event);sampleReceiver();useBalance=false;finish(event,'paid');assert.equal(historyList.length,1)");
const purchase=run("historyList[0]"),summary=adminRun("orders[0]");
assert.equal(summary.id,purchase.id);assert.equal(summary.amount,run('tomans(historyList[0].due)'));assert.equal(summary.items[0].sku,purchase.lines[0].sku);
assert.equal(summary.address,run('location4(historyList[0].receiver)'));assert.equal(summary.customer,purchase.receiver.first+' '+purchase.receiver.last);
console.log(summary.id,summary.amount,summary.items[0].sku,summary.customer,summary.status);
adminRun(`function step(v){const o=orders[0];changeOrder({preventDefault(){},submitter:{value:v},currentTarget:{agent:user,address:o.address,tracking:'NV45001',carrier:'پست',source0:0}},o.id,o.status)}
step('ready');step('sent');`);
run("showManaged(-140501);assert.ok(app.innerHTML.includes('NV45001'));assert.equal(openOrder.shipped,true)");
adminRun("step('done')");
run("showManaged(-140501);assert.equal(openOrder.state,2);assert.equal(openOrder.due,historyList[0].due)");
console.log('PASS product link > OTP > paid > admin > shipping NV45001 > customer > delivery')
