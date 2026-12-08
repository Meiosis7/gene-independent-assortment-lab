const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2] || require('node:path').join(__dirname,'../index.html'),'utf8');
assert(!/\.sister\s*\+\s*\.sister\s+\.allele-badge\s*\{[^}]*display\s*:\s*none/.test(html),'Both sister chromatids must retain a visible gene marker on phones');
const badge=html.match(/function badge\([^]*?\n\}/)[0];
const drawX=html.match(/function drawX\([^]*?\n\}/)[0];
const ctx={Math,el:(tag,attrs,parent,text)=>{const e={tag,attrs,children:[],text};if(parent)parent.children.push(e);return e;},capsPath:()=>'',drawCentromere:()=>{}};
vm.createContext(ctx);vm.runInContext(badge+'\n'+drawX,ctx);
function all(n,test){return [...(test(n)?[n]:[]),...n.children.flatMap(c=>all(c,test))];}
for(const allele of ['Y','y','R','r'])for(const spread of [0,12,24]){
 const parent={children:[]};ctx.drawX(parent,{x:0,y:0,allele,color:'#000',dark:'#000',arm:allele.toLowerCase()==='y'?52:38,spread});
 const mobile=all(parent,n=>n.attrs?.class==='mobile-sister-badge');
 assert.equal(mobile.length,2,`${allele} at spread ${spread}: two mobile gene markers`);
 for(const m of mobile)assert.equal(all(m,n=>n.tag==='text')[0].text,allele,'Sister copies must carry the same gene');
 const circles=mobile.map(m=>all(m,n=>n.tag==='circle')[0]);
 assert(Math.abs(circles[0].attrs.cx-circles[1].attrs.cx)>=40,'Mobile markers need separated centers');
}
console.log('PASS: Y/y/R/r retain two identical, separated sister markers throughout replication and after replication.');
