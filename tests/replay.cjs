const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2] || require('node:path').join(__dirname,'../index.html'),'utf8');
const fn=html.match(/function setOrient\(o\)\{[\s\S]*?\n\}/)[0];
for(const choice of ['A','B'])for(const time of [0,450,660,960,1000]){
 const nodes=Object.fromEntries(['#oriA','#oriB'].map(id=>[id,{attributes:{},classList:{toggle(){}},setAttribute(k,v){this.attributes[k]=v;}}]));
 const events=[];
 const ctx={time,orient:'A',tweenQueue:{target:450},STAGE_VIEW:[70,230,450,660,960],$:s=>nodes[s],pauseMei(){events.push('pause');},cancelTween(){events.push('cancel');},setTime(t){ctx.time=t;events.push('reset');},playMei(){ctx.playing=true;events.push('play');},animateTo(t){ctx.target=t;},renderMei(){}};
 vm.createContext(ctx);vm.runInContext(fn,ctx);ctx.setOrient(choice);
 assert.equal(ctx.time,0,`${choice} from ${time} must restart before replication`);
 assert.equal(ctx.playing,true,'selection must replay the full process');
 assert.equal(ctx.tweenQueue,null,'old transitions must not interrupt replay');
 assert.equal(ctx.target,undefined,'selection must not jump to a later stage');
 assert.equal(nodes[choice==='A'?'#oriA':'#oriB'].attributes['aria-pressed'],'true');
 assert(events.indexOf('reset')<events.indexOf('play'),'reset before playing');
}
console.log('PASS: both combinations restart before replication and replay from early, middle, late and finished states.');
