// Run with node verify.cjs, optionally with --online for YouTube metadata.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const catalog = require('./catalog.json');
const logic = {};
vm.runInNewContext(fs.readFileSync('discovery.js','utf8'),logic);
const tracks = logic.unpack(catalog);
const videos = new Set(tracks.map(t=>t.video));
assert.equal(catalog.moods.length,48);
for (const lang of [1,2]) assert.equal(new Set(catalog.moods.map(row=>row[lang])).size,48);
assert.ok(tracks.length >= 100);
assert.equal(new Set(tracks.map(t=>t.video+':'+t.start)).size,tracks.length);
for (const t of tracks) {
  assert.ok(t.ko && t.en && catalog.names[t.composer]);
  assert.match(t.video,/^[\w-]{11}$/);
  assert.ok(Number.isInteger(t.start) && t.start >= 0);
  assert.ok(Number.isInteger(t.highlight) && t.highlight > t.start);
  assert.ok(t.end === null || t.highlight + 15 <= t.end);
  assert.match(t.tags,/^[0-7]+$/);
}

for (const [mood,[theme]] of catalog.moods.entries()) {
  const select = (day,round=0,history=[],recent={},bad=new Set()) =>
    logic.recommend(tracks,mood,theme,day,round,history,recent,bad);
  for(let day=20000;day<20031;day++) {
    const first=select(day);
    assert.deepEqual(first,select(day));
    assert.notDeepEqual(first,select(day+1));
    assert.equal(new Set(first.map(id=>tracks[id].composer)).size,3);
    assert.equal(new Set(first.map(id=>tracks[id].video)).size,3);
    const current=Object.fromEntries(first.map(id=>[id,day-6]));
    assert.ok(select(day,0,[],current).every(id=>!first.includes(id)));
    assert.deepEqual(select(day,0,[],Object.fromEntries(first.map(id=>[id,day-7]))),first);
    const bad = new Set([tracks[first[0]].video]);
    assert.ok(select(day,0,[],{},bad).every(id=>!bad.has(tracks[id].video)));
    let previous=[];
    for(let round=0;round<12;round++) {
      const ids=select(day,round,previous);
      assert.equal(new Set(ids).size,3);
      assert.ok(ids.every(id=>tracks[id].tags.includes(theme) && !previous.slice(-3).includes(id)));
      if (ids.some(id=>previous.includes(id))) previous=[];
      previous.push(...ids);
    }
  }
}

// Exercise presentation and local storage without fetching media.
const values=new Map(), elements={};
const canvasContext=new Proxy({},{get:()=>()=>({addColorStop(){}})});
const env={...logic,assert,catalogData:catalog,videos,URL,URLSearchParams,
  history:{},window:{},document:{
    getElementById(id){return elements[id]??={addEventListener(){},showModal(){}};},
    createElement(){return {getContext:()=>canvasContext};}
  },
  localStorage:{getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)}
};
vm.runInNewContext(fs.readFileSync('discovery.js','utf8')+'\n'+fs.readFileSync('app.js','utf8').replace(/initialize\(\);\s*$/, '')+`
catalog=catalogData;
tracks=unpack(catalog);
for(const [id,[video]] of Object.entries(recordings)){
  assert.match(video,/^[a-zA-Z0-9_-]{11}$/);
  alternate=true;
  assert.equal(performanceOf(tracks[id]).video,video);
  assert.equal(performanceOf(tracks[id]).start,0);
  alternate=false;
  assert.equal(performanceOf(tracks[id]),tracks[id]);
  videos.add(video);
}
for(english of [false,true]) for(const t of tracks){
  const card=storyCanvas(t,catalog.moods[t.id%48]);
  assert.equal(card.width,1080);
  assert.equal(card.height,1920);
}
rememberMood(3,68);
assert.equal(read(journalKey,null),null);
writeJournal(journalKey+'.enabled',true);
rememberMood(3,68);rememberMood(3,68);rememberMood(5,33);
assert.equal(read(journalKey,{})[dateKey(new Date())].length,2);
month=new Date(2024,1,1);calendar();
assert.match(dialog.innerHTML,/2024-02-29/);
assert.doesNotMatch(dialog.innerHTML,/2024-02-30/);
writeJournal(journalKey,{});
assert.equal(Object.keys(read(journalKey,null)).length,0);
`,env);
console.log('Validated',tracks.length,'tracks,',videos.size,'videos and 48 moods across 31 days.');

async function checkMetadata() {
  const failures = [];
  for (const id of videos) {
    const url = 'https://www.youtube.com/watch?v='+id;
    const endpoint = 'https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(url);
    try {
      const response = await fetch(endpoint,{signal:AbortSignal.timeout(10000)});
      if (!response.ok) throw new Error('HTTP '+response.status);
      const info = await response.json();
      assert.ok(info.title && info.type==='video');
      console.log(id,info.title);
    } catch (error) {
      failures.push([id,error.message]);
    }
  }
  if (failures.length) {
    const report = failures.map(([id,error])=>{
      const affected = tracks.filter(t=>t.video===id || vm.runInNewContext('recordings',env)[t.id]?.[0]===id).map(t=>t.en);
      return '- '+id+' ('+error+') — '+affected.join(', ');
    }).join('\n');
    console.error(report);
    if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY,
      '## Video metadata needs review\nCheck for temporary request restrictions before replacing recordings.\n'+report+'\n');
    process.exitCode=1;
  }
}
if (process.argv.includes('--online')) checkMetadata();

