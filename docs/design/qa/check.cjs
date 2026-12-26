const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const elems={},intervals=[],stored={};
const mock=()=>({value:'',innerHTML:'',innerText:'',textContent:'',children:[],dataset:{},clientWidth:750,clientHeight:500,naturalWidth:760,naturalHeight:500,open:false,hidden:false,style:{},classList:{contains(){return false},add(){},remove(){},toggle(){}},querySelector(){return null},querySelectorAll(){return []},reportValidity(){return true},focus(){},showModal(){this.open=true},close(){this.open=false},setAttribute(){},addEventListener(){},insertAdjacentHTML(pos,txt){this.innerHTML+=txt}});
const get=id=>elems[id]||(elems[id]=mock());
const path=require('node:path');
const output=(name,val)=>{assert(!val.includes('undefined'),name)};
const t={assert,console,output,get,intervals,stored,matchMedia:()=>({matches:false}),setTimeout:()=>{},clearTimeout(){},setInterval(f,x){intervals.push([f,x])},localStorage:{getItem:k=>stored[k],setItem:(k,v)=>stored[k]=v},document:{...mock(),getElementById:get},scrollTo(){},addEventListener(){},event:{preventDefault(){}}};
for(let id of 'notice head app bar foot dlg studio toast seed'.split(' '))t[id]=get(id);
t.seed.textContent='null';t.studio.hidden=true;t.window=t;
const filename=process.argv[2]||path.join(__dirname,'../prototype/Novara-Signature-5.2-R7.html');
const source=fs.readFileSync(filename,'utf8');
const appSrc=source.split('id=seed>null</script><script>')[1]?.split('</script>')[0];
assert.ok(appSrc,'Expected Novara 5.2 demo HTML with seed and embedded script');
vm.createContext(t);
function run(str){return vm.runInContext(str,t,{displayErrors:true})}
(async()=>{try{run(appSrc);await run(fs.readFileSync(path.join(__dirname,'cases.js'),'utf8'))}catch(e){console.error(e.message,e.stack.split('\n').filter(l=>l.length<500).slice(0,12));process.exit(1)}})();
