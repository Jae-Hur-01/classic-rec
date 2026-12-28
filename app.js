'use strict';

const get = id => document.getElementById(id);
const colors = ['#e8cff7','#ffe3ac','#ffbccd','#cce8d8','#ffd0ae','#cddffb','#ffe3ac','#f5b6ab'];
const heart = '<svg viewBox="0 0 24 24"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg>';
const shuffle = '<svg viewBox="0 0 24 24"><path d="M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/></svg>';
const artists = {
  "0": "Nikolai Lugansky · Antoni Wit",
  "1": "Paul Barton",
  "2": "Luke Faulkner",
  "5": "hr-Sinfonieorchester · Andrés Orozco-Estrada",
  "6": "hr-Sinfonieorchester · Andrés Orozco-Estrada",
  "7": "Luke Faulkner",
  "8": "Nikolai Lugansky · Antoni Wit",
  "68": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "77": "Mr & Mrs Cello",
  "78": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "79": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "80": "Luke Faulkner",
  "81": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "82": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "83": "Vadim Chaimovich",
  "84": "Vadim Chaimovich",
  "85": "Vadim Chaimovich",
  "86": "Vadim Chaimovich",
  "87": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "88": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "89": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "90": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "91": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "92": "Orchestra da Camera Fiorentina, Giuseppe Lanzetta",
  "93": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "94": "Metamorphose String Orchestra, Pavel Lyubomudrov, Andrey Baranov",
  "95": "Metamorphose String Orchestra, Pavel Lyubomudrov, Andrey Baranov",
  "110": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "111": "Metamorphose String Orchestra, Pavel Lyubomudrov, Nike Hutchisson",
  "112": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "113": "Orchestra Filarmonica Ucraina, Silvano Frontalini",
  "114": "Mr & Mrs Cello",
  "115": "Ignacy Gaydamovich, Janusz Grzelązka",
  "116": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "117": "Metamorphose String Orchestra, Pavel Lyubomudrov",
  "118": "Opole Philarmonic Orchestra, Silvano Frontalini, Ursula Mazurek",
  "119": "Giovanni Umberto Battel",
  "120": "Vadim Chaimovich",
  "121": "Vadim Chaimovich",
  "122": "Vadim Chaimovich",
  "123": "Vadim Chaimovich",
  "124": "Luke Faulkner",
  "125": "Vadim Chaimovich",
  "126": "Michele Nobler",
  "127": "Giovanni Umberto Battel",
  "128": "Giovanni Umberto Battel",
  "129": "Luke Faulkner",
  "130": "Vadim Chaimovich",
  "131": "Vadim Chaimovich",
  "132": "Vadim Chaimovich",
  "133": "Vadim Chaimovich"
};
const originalNotes = [
  ['말로 다 전하지 못한 마음이 있다면.', 'For the things you couldn’t put into words.'],
  ['오래 간직한 편지를 천천히 펼쳐 보는 시간.', 'Like unfolding a letter you kept for years.'],
  ['참았던 마음이 한꺼번에 밀려오는 순간.', 'Listen for the moment everything spills over.'],
  ['창문을 열자마자 쏟아지는 햇살처럼.', 'Sunlight pouring through an open window.'],
  ['피아노 소리가 잔잔한 물결처럼 번져요.', 'The piano ripples across still water.'],
  ['한 걸음씩, 같은 박자로 곁을 걸어주는 음악.', 'A steady pulse walking alongside you.'],
  ['가만히 앉아 있기 어려울 만큼 경쾌한 질주.', 'A dash to the finish that’s hard to sit through quietly.'],
  ['조금씩 달라지는 선율을 따라 천천히 숨을 쉬어요.', 'Follow the melody as it changes with each return.'],
  ['마침내 해냈다는 기분을 온몸으로 느껴봐요.', 'That feeling of finally making it.']
,
["한 주제가 옷을 갈아입듯 바뀌어요","One idea keeps changing costumes"],
["물결 위로 긴 선율이 미끄러져요","A long melody glides over ripples"],
["나직한 노래 사이로 장난기가 스쳐요","A playful flash interrupts a quiet song"],
["길게 이어지는 선율이 품을 넓혀 가요","A long tune opens into a wide embrace"],
["플루트가 한숨을 노래로 바꿔요","The flute turns a sigh into song"],
["흥얼거리는 듯한 선율에 쓸쓸함이 배어 있어요","A wistful tune hums to itself"],
["짧은 말들이 다정한 대화로 이어져요","Short phrases become a tender conversation"],
["가사 없이도 목소리가 들리는 듯해요","The tune sings without words"],
["현악기가 한 호흡으로 점점 높이 올라가요","The strings climb in a single breath"],
["거친 외침 뒤로 눈물 같은 선율이 흘러요","Fierce cries give way to a tearful melody"],
["짧게 떨리는 음들이 추위를 그려요","Shivering notes paint the cold"],
["한숨처럼 내려앉는 선율이 마음을 짚어 줘요","A sighing line gives sadness a voice"],
["같은 꿈으로 몇 번이고 돌아오는 듯해요","The tune slips back into the same dream"],
["부드러운 반주가 노래를 받쳐 줘요","A soft accompaniment cradles the tune"],
["낮은 한 음과 화음이 번갈아 흔들려요","A bass note and a chord rock back and forth"],
["흐릿한 화음 사이로 선율이 떠올라요","A tune emerges from hazy chords"],
["빠른 음들 위에 느린 노래가 떠 있어요","A slow song floats over a flurry of notes"],
["여린 고백이 벅찬 환희로 커져요","A whispered confession grows into joy"],
["피아노가 말 대신 한 소절씩 건네요","The piano speaks one phrase at a time"],
["망설이던 목소리가 끝내 환하게 웃어요","A hesitant voice breaks into a smile"],
["또박또박 걷는 리듬에 여유가 묻어나요","A measured step has an easy grace"],
["높은 종소리가 반짝이며 뛰어다녀요","A high bell skips and sparkles"],
["쏟아지는 음표 사이에 고요한 노래가 숨어 있어요","A still song hides inside a rush of notes"],
["서로 다른 물결이 부드럽게 포개져요","Two rippling patterns gently overlap"],
["같은 패턴 속에서 화음만 조금씩 달라져요","Changing chords color a steady pattern"],
["넓게 흔들리는 반주가 밤의 적막을 채워요","A wide rocking motion fills the night"],
["배가 물살을 타듯 선율이 출렁여요","The tune sways like a boat on water"],
["밤공기처럼 가벼운 선율이 맴돌아요","A light tune lingers like night air"],
["같은 음이 빗방울처럼 계속 떨어져요","One note falls like persistent rain"],
["멀리 있는 사람을 부르듯 노래해요","The tune calls to someone far away"],
["촘촘한 반주를 따라 긴 노래가 흘러요","A long song flows over a busy current"],
["반복되는 바탕 위로 표정이 달라져요","A repeating foundation takes on new colors"],
["춤추는 박자에 쓸쓸한 미소가 묻어나요","A wistful smile slips into the dance"],
["곤돌라처럼 흔들리는 박자가 생각을 늦춰 줘요","A gondola rhythm slows your thoughts"],
["작은 노래 한 줄이 귓가에 오래 남아요","A tiny song lingers in the ear"],
["익숙해진 선율이 다른 모습으로 찾아와요","A familiar tune returns in disguise"],
["한숨처럼 시작한 노래가 높은 곳으로 번져요","A sigh rises into the upper register"],
["세 박자마다 작별 인사를 건네는 듯해요","Each three-step turn feels like goodbye"],
["첫 두 음이 망설이듯 오가요","Two opening notes hover in hesitation"],
["가볍게 돌아오던 선율이 마지막엔 속삭여요","A lilting refrain ends in a whisper"],
["사랑을 고백하듯 선율이 활짝 열려요","A melody opens like a declaration of love"],
["왼손이 거센 물살처럼 몰아쳐요","The left hand surges like a torrent"],
["숨 돌릴 틈 없이 마지막을 향해 달려요","The music races breathlessly to the finish"],
["낙엽처럼 가라앉는 선율이 여운을 남겨요","A falling melody trails off like autumn leaves"],
["두 손 사이를 오가는 노래가 한숨처럼 번져요","A song passes between hands like a sigh"],
["다정한 첫 선율이 격한 중간을 지나 돌아와요","A tender tune returns after a storm"],
["첫 마디부터 현악기가 힘차게 인사해요","Strings greet you with a bold flourish"],
["둥글게 감싸는 선율이 몇 번이고 돌아와요","A warm refrain keeps coming back"],
["크게 도약하는 첫 음들이 잠을 깨워요","Wide opening leaps wake you up"],
["서두르는 반주 위로 애틋한 노래가 흘러요","A yearning line rides a restless pulse"],
["묵직한 화음 뒤로 재빠른 대화가 시작돼요","Weighty chords give way to quick exchanges"],
["작게 속닥이던 소리가 순식간에 커져요","A whisper swells in an instant"],
["네 목소리가 서로의 말을 재빨리 받아요","Four voices finish each other’s sentences"],
["바이올린과 피아노가 서로 장난을 걸어요","Violin and piano tease each other"],
["잔물결 위에 피아노가 사뿐히 내려앉아요","The piano lands softly on ripples"],
["밝은 인사에 피아노가 답을 건네요","The piano answers a sunny greeting"],
["클라리넷의 둥근 소리가 긴 숨을 이끌어요","A mellow clarinet invites a long breath"],
["바이올린이 가뿐하게 높이 날아올라요","The violin takes flight with ease"],
["플루트가 긴 호흡으로 시간을 늦춰요","Long flute phrases slow time"],
["낮은 음이 한 걸음씩 걷는 동안 긴 선율이 그 위를 감싸요","A long melody wraps around a walking bass"],
["이어지는 음들이 끊임없이 원을 그려요","Flowing notes trace an unbroken circle"],
["강렬한 첫 외침이 여러 목소리로 번져요","A bold call spills into many voices"],
["두 목소리가 같은 말을 따라 해요","Two voices echo the same idea"],
["두 선율이 술래잡기하듯 달려요","Two lines chase each other"],
["짧고 빠른 음들이 웃음처럼 터져요","Quick notes burst out like laughter"],
["세 걸음씩 나아가는 춤이 가벼워요","The dance moves in three easy steps"],
["바이올린 한 대가 춤의 박자까지 채워요","One violin carries both tune and dance"],
["첼로 한 대가 낮은 곳과 높은 곳을 뛰어넘어요","A lone cello leaps between registers"],
["세 박자를 따라 꽃잎처럼 선율이 펼쳐져요","A waltz unfolds like petals"],
["현악기가 유연하게 원을 그려요","The strings turn in graceful circles"],
["조용한 노래가 곁에 오래 머물러요","A hushed song stays by your side"],
["내려가는 음계가 벅찬 파도로 커져요","A descending scale grows into a great wave"],
["멀리서 부르는 듯한 선율에 그리움이 실려요","A distant call carries longing"],
["두터운 현의 울림이 슬픔을 받아 줘요","Rich strings make room for sorrow"],
["따뜻한 화음이 불빛처럼 일렁여요","Warm chords flicker like firelight"],
["여린 선율 사이로 밝은 기운이 스며들어요","Light seeps through delicate phrases"],
["썰매가 달리듯 리듬이 튀어 올라요","A bouncing rhythm suggests a sleigh ride"],
["춤추는 세 박자가 연말의 설렘을 불러요","A waltz brings holiday anticipation"],
["장난감 병정처럼 또박또박 움직여요","The beat steps like toy soldiers"],
["유리구슬 같은 소리가 어둠 속에서 반짝여요","Glassy notes sparkle in the dark"],
["갈수록 빨라지는 춤이 기운을 끌어올려요","An accelerating dance lifts your energy"],
["짧은 음들이 발끝으로 살금살금 걸어요","Tiny notes tiptoe along"],
["강한 악센트가 춤에 불을 붙여요","Sharp accents ignite the dance"],
["큰 원을 그리는 선율에 몸이 흔들려요","A sweeping tune sets you swaying"],
["현악기들이 서로 앞서거니 뒤서거니 달려요","The strings race for the lead"],
["빠른 춤 사이로 익살스러운 표정이 보여요","A playful grin peeks through the dance"],
["길게 노래하는 바이올린에 추억이 묻어나요","A singing violin carries a memory"],
["폭풍 같은 질주가 답답함을 쓸어 가요","A stormy rush sweeps tension away"],
["짧은 네 음이 끈질기게 문을 두드려요","Four notes keep knocking"],
["빠른 흐름을 엉뚱한 한 음이 끊어 웃음을 줘요","An unexpected note interrupts the rush"],
["짧게 끊는 발걸음이 행진으로 커져요","Tiny steps grow into a march"],
["엇박자가 걸음을 들썩이게 해요","Offbeat accents put a spring in your step"],
["꼬리를 쫓듯 빠르게 맴도는 선율이에요","The tune spins as if chasing its tail"],
["손뼉을 치고 싶은 박자가 또렷해요","A firm beat invites you to clap"],
["재잘대는 말처럼 짧은 음들이 오가요","Quick notes chatter back and forth"],
["천둥 같은 강세가 졸음을 깨워요","Thunderous accents shake off sleep"],
["여러 춤이 이어져 파티에 온 듯해요","One dance follows another like a party"],
["살짝 튀는 박자에 우아함이 묻어나요","A delicate bounce lends the dance grace"],
["반짝이는 리듬이 아침 공기를 깨워요","A bright rhythm wakes the morning"],
["조급한 리듬이 긴장을 밖으로 끌어내요","A restless rhythm draws tension out"],
["거칠게 휘몰아치다 새벽처럼 고요해져요","A wild storm subsides into dawn"],
["기도처럼 긴 선율이 숨을 고르게 해요","A long prayerful line steadies the breath"],
["조용히 시작한 노래가 뜨겁게 피어나요","A quiet song blooms with passion"],
["차분한 춤의 발걸음이 중심을 잡아 줘요","Measured dance steps help you settle"],
["간절한 질문처럼 선율이 하늘로 향해요","The line rises like a heartfelt question"],
["고요한 시작 뒤로 따뜻한 화음이 차올라요","Warm chords well up from stillness"],
["자장가처럼 흔들리는 박자가 긴장을 풀어요","A lullaby pulse eases tension"],
["세 박자에 무게를 실어 천천히 걸어요","A slow dance gives weight to each step"],
["가느다란 선율이 분주함을 잠시 멈춰 줘요","A delicate line offers a pause"],
["플루트와 하프가 서로의 빈자리를 채워요","Flute and harp fill each other’s pauses"],
["고른 반주 위에서 노래가 자유롭게 흘러요","A song drifts freely above an even pulse"],
["세 음씩 되풀이되는 물결이 생각을 가라앉혀요","Waves of three notes settle the mind"],
["부드럽게 겹치는 리듬이 마음을 흔들어요","Overlapping rhythms rock you gently"],
["반복되는 높은 음 아래에서 낮은 노래가 떠올라요","A low song emerges beneath repeating high notes"],
["느린 기도와 흐르는 반주가 나란히 걸어요","A slow prayer walks beside a flowing line"],
["박자를 잊게 하는 낯선 선율이 맴돌아요","A strange tune floats free of the beat"],
["먼 곳에서 춤을 바라보듯 아련해요","The dance feels far away"],
["작은 울림이 겹치며 그리움이 깊어져요","Soft echoes deepen a sense of longing"],
["소박한 첫 선율이 햇살처럼 따뜻해요","The simple opening feels like sunlight"],
["느린 춤이 오래된 기억을 깨워요","A slow dance wakes an old memory"],
["종처럼 울리는 세 음이 가슴을 두드려요","Three bell-like notes strike deep"],
["낮게 출렁이는 반주가 슬픔을 받쳐 줘요","A low swell supports a mournful tune"],
["화음이 조금씩 내려앉으며 한숨을 닮아 가요","Chords sink little by little like a sigh"],
["걸음을 옮기듯 리듬이 무거운 마음을 이끌어요","A walking pulse carries a heavy heart"],
["촘촘한 화음 안에서 한 목소리가 노래해요","One voice sings through dense chords"]
];

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* In private browsing, keep the current session usable. */ }
}

let english = read('classicRec.language', 'ko') === 'en';
const tr = (ko, en) => english ? en : ko;
const saved = new Set([].concat(read('classicRec', [])).filter(Number.isInteger));
const recent = read('classicRec.recent', {});
const blocked = read('classicRec.blocked', {});
let daily = read('classicRec.daily', {});
let catalog, tracks;
let view = history.state?.screen ? history.state : {screen:'home', page:0};
let currentPlayer;
let pendingFrame;
let loadingTimer;
let failure = false;
let playingFrom;

function unavailable() {
  return new Set(Object.keys(blocked).filter(video => blocked[video] > Date.now()));
}

function picks(mood, refresh = false) {
  const day = localDay();
  if (daily.day !== day) daily = {day};
  const prior = daily[mood];
  const bad = unavailable();
  if (!refresh && prior?.ids.length === 3 && prior.ids.every(id => tracks[id] && !bad.has(tracks[id].video))) {
    return prior.ids;
  }
  const theme = catalog.moods[mood][0];
  const round = (prior?.round ?? -1) + 1;
  let previous = prior?.previous || [];
  const ids = recommend(tracks, mood, theme, day, round, previous, recent, bad);
  if (ids.some(id => previous.includes(id))) previous = [];
  daily[mood] = {round, ids, previous:previous.concat(ids)};
  save('classicRec.daily', daily);
  return ids;
}

function navigate(next, replace = false) {
  stopPlayer();
  alternate=false;
  view = next;
  history[replace ? 'replaceState' : 'pushState'](view, '',view.screen==='music' && tracks[view.id] ? pieceURL(view) : location.pathname);
  render();
  scrollTo(0,0);
}

function choose(mood, refresh = false) {
  const ids = picks(mood, refresh);
  rememberMood(mood,ids[0]);
  navigate({screen:'music', mood, ids, id:ids[0]}, refresh);
}

function label(track) {
  return tr(track.composer.replace('슈트라우스','슈트라우스 '), catalog.names[track.composer]);
}
function title(track) { return tr(track.ko,track.en); }
function like(track) {
  const on = saved.has(track.id);
  return '<button class="heart '+(on?'on':'')+'" data-like="'+track.id+'" aria-label="'+
    tr('저장','Save')+' · '+title(track)+'" aria-pressed="'+on+'">'+heart+'</button>';
}

function cover(track) {
  const theme = catalog.moods[view.mood]?.[0] ?? Number(track.tags[0]);
  return '<span class="cover" aria-hidden="true" style="--tone:'+colors[theme]+';--x:'+(15+track.id*17%70)+'%"><b>▶</b></span>';
}
function clock(s) {
  return new Date(s*1000).toISOString().slice(s>=3600?12:14,19).replace(/^0/,'').replace(/^:/,'0:');
}
function pieceURL(state) {
  const q = new URLSearchParams();
  if (state.mood != null) q.set('mood',state.mood);
  q.set('piece',state.id);
  return location.origin+location.pathname+'?'+q;
}
async function share() {
  const url = pieceURL(view);
  const track = performanceOf(tracks[view.id]);
  const text = [get('heading').textContent,label(track),title(track)].slice(view.mood==null?1:0).join(' · ');
  try {
    if (navigator.share) return await navigator.share({title:'classic.rec',text,url});
  } catch(e) { if(e.name==='AbortError') return; }
  try {
    await navigator.clipboard.writeText(url);
    if(get('share')) get('share').textContent=tr('링크 복사 완료','Link copied');
  } catch { prompt(tr('링크 복사','Copy link'),url); }
}
function alternatives(track) {
  const q=encodeURIComponent(catalog.names[track.composer]+' '+track.en);
  return '<div class="services">'+tr('다른 연주 검색','Find other recordings')+
    '<nav>'+[['YouTube','https://www.youtube.com/results?search_query='],['Spotify','https://open.spotify.com/search/'],['Apple Music','https://music.apple.com/search?term=']].map(([name,path])=>
      '<a target="_blank" rel="noopener noreferrer" href="'+path+q+'">'+name+' ↗</a>').join('')+'</nav></div>';
}
function row(track) {
  return '<div class="row"><button class="select" data-select="'+track.id+'">'+cover(track)+
    '<span><small>'+label(track)+'</small>'+title(track)+'</span></button>'+like(track)+'</div>';
}
function renderHome() {
  get('heading').textContent = tr('지금, 어떤 기분이에요?', 'How are you feeling?');
  const offset = view.page * 6;
  const bubbles = catalog.moods.slice(offset,offset+6).map(([theme,ko,en],i) =>
    '<button class="orb" data-mood="'+(offset+i)+'" style="--c:'+colors[theme]+'">'+
    tr(ko,en).split('/').map(line=>'<span>'+line+'</span>').join(' ')+'</button>');
  get('content').innerHTML = '<div class="intro">'+tr('기분을 고르면, 어울리는 클래식 세 곡을 골라드려요.','Pick a mood for three classical pieces.')+'</div><div class="grid">'+bubbles.join('')+'</div><footer><button id="moods">'+
    shuffle+' '+tr('다른 기분 보기','More moods')+'</button><button id="calendar">'+tr('감정 달력','Calendar')+'</button></footer>';
}

function watch(track, seconds) {
  return 'https://www.youtube.com/watch?v='+track.video+'&t='+seconds+'s';
}
function playLink(track, seconds, css, text) {
  return '<a class="'+css+'" data-play="'+seconds+'" href="'+watch(track,seconds)+'" target="_blank" rel="noopener">'+text+'</a>';
}
function renderDetail(track, theme) {
  get('detail').hidden = false;
  const original=track;
  track=performanceOf(track);
  const offset = track.highlight - track.start;
  const time = Math.floor(offset/60)+':'+String(offset%60).padStart(2,'0');
  const note = originalNotes[track.id];
  const meta = [track.end ? clock(track.end-track.start) : '', alternate?recordings[track.id][1]:artists[track.id]].filter(Boolean).join(' · ');
  const preview = pendingFrame ? '' : playLink(track,track.start,'preview',cover(track));
  get('info').innerHTML = preview+'<div class="line"><div>'+label(track)+'<h2>'+title(track)+'</h2></div>'+
    like(track)+'</div><div class="meta">'+meta+'</div><p>'+tr(...note)+'</p>'+
    (alternate ? playLink(track,0,'cta',tr('▶ 다른 연주 다시 듣기','▶ Replay version')) : playLink(track,track.highlight,'cta','▶ '+tr('하이라이트 듣기','Play highlight')+' <small>'+tr('곡 '+time,'Piece '+time)+'</small>'))+
    playLink(original,original.start,'start',alternate?tr('원래 연주 듣기','Original version'):tr('처음부터 듣기','Play from the start'))+
    '<button id="share">'+tr('이 곡 공유하기','Share this piece')+'</button>'+
    (track.start?'<div class="meta">'+tr('모음집에서 하이라이트','Highlight in compilation')+' · YouTube '+clock(track.highlight)+'</div>':'')+'<div class="actions"><button id="story">'+tr('스토리 카드','Story card')+'</button>'+
    (recordings[track.id]&&!alternate?'<button id="version">'+tr('다른 연주 듣기','Another recording')+'<small>'+recordings[track.id][1]+'</small></button>':'')+'</div>'+alternatives(track);
  if (pendingFrame) {
    get('external').textContent = tr('YouTube에서 열기 ↗','Open in YouTube ↗');
    pendingFrame.title = title(track)+' · YouTube';
    if (failure) showFailure();
  } else {
    document.querySelector('.preview').setAttribute('aria-label',tr('처음부터 재생','Play from the start'));
  }
}

function render() {
  document.documentElement.lang = tr('ko','en');
  document.title = 'classic.rec · '+tr('오늘의 클래식','Classical music for today');
  get('lang').textContent = tr('EN','한국어');
  get('lang').setAttribute('aria-label',tr('English','한국어'));
  get('home').setAttribute('aria-label',tr('첫 화면','Home'));
  get('back').setAttribute('aria-label',tr('뒤로','Back'));
  get('back').style.visibility = view.screen === 'home' ? 'hidden' : 'visible';
  get('library').innerHTML = heart;
  get('library').setAttribute('aria-label',tr('보관함','Favorites'));
  get('library').classList.toggle('on',view.screen==='library');
  get('content').replaceChildren();
  get('rows').replaceChildren();
  get('detail').hidden = view.screen !== 'music';
  get('status').textContent = '';
  const mood = catalog.moods[view.mood];
  get('app').style.setProperty('--wash',mood ? colors[mood[0]]+'65' : '#fff7ed');
  if (view.screen === 'home') return renderHome();
  get('heading').textContent = view.ids && !mood ? tr('공유한 음악','Shared piece') : tr('마음에 담은 음악','Favorites');
  let ids = view.ids || [...saved].reverse().filter(id=>tracks[id]);
  if (view.screen === 'library' && !ids.length) {
    get('content').innerHTML = '<p class="empty">'+tr('좋아하는 곡 옆의 ♡를 눌러 보세요.','Tap ♡ beside a piece to save it here.')+'</p>';
  }
  if (mood) {
    get('heading').innerHTML = '<span class="orb" style="--c:'+colors[mood[0]]+'"></span>'+
      tr(mood[1],mood[2]).replace('/',' ');
    ids = view.ids;
  }
  if (view.screen === 'music') {
    if (tracks[view.id]) renderDetail(tracks[view.id], mood?.[0]);
    else get('status').textContent = tr('지금 추천할 수 있는 영상이 없어요.','No recordings are available right now.');
  }
  get('rows').innerHTML = ids.filter(id => id !== view.id).map(id=>row(tracks[id])).join('')+
    (mood ? '<button id="more">'+shuffle+' '+tr('다른 음악 추천받기','Show me other pieces')+'</button>' : '');
}

function stopPlayer() {
  clearTimeout(loadingTimer);
  pendingFrame = null;
  currentPlayer?.destroy();
  currentPlayer = null;
  failure = false;
  get('area').replaceChildren();
}

function showFailure() {
  failure = true;
  const next = view.ids?.find(id=>id!==view.id && !unavailable().has(tracks[id].video));
  get('status').innerHTML = tr('재생이 안 되나요?','Having trouble playing?')+' '+
    (next !== undefined ? '<button data-select="'+next+'">'+tr('다음 추천곡 보기 →','Try another piece →')+'</button>' :
    '<a target="_blank" rel="noopener" href="'+watch(performanceOf(tracks[view.id]),playingFrom)+'">'+tr('YouTube에서 열기 ↗','Open in YouTube ↗')+'</a>');
}

function observePlayer() {
  if (!pendingFrame || currentPlayer || !window.YT?.Player) return;
  const frame = pendingFrame;
  const track = performanceOf(tracks[view.id]);
  currentPlayer = new YT.Player(frame, {events:{
    onReady(event) {
      if(frame!==pendingFrame || track.end) return;
      const end=Math.floor(event.target.getDuration());
      if(end>track.highlight) { track.end=end; render(); }
    },
    onStateChange(event) {
      if (frame !== pendingFrame || event.data !== 1) return;
      clearTimeout(loadingTimer);
      failure = false;
      get('status').textContent = '';
      rememberMood(view.mood,track.id);
      recent[track.id] = localDay();
      save('classicRec.recent',recent);
      delete blocked[track.video];
      save('classicRec.blocked',blocked);
    },
    onError(event) {
      if (frame !== pendingFrame) return;
      clearTimeout(loadingTimer);
      // Only react to unavailable/private videos and owner embedding restrictions.
      if ([100,101,150].includes(event.data)) {
        blocked[track.video] = Date.now() + 86400000;
        save('classicRec.blocked',blocked);
      }
      showFailure();
    }
  }});
}
window.onYouTubeIframeAPIReady = observePlayer;

function play(seconds) {
  stopPlayer();
  const track = performanceOf(tracks[view.id]);
  playingFrom = seconds;
  const params = new URLSearchParams({
    origin:location.origin, autoplay:1, playsinline:1, enablejsapi:1, start:seconds
  });
  if (track.end) params.set('end',track.end);
  const frame = document.createElement('iframe');
  frame.title = title(track)+' · YouTube';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = 'https://www.youtube.com/embed/'+track.video+'?'+params;
  const external = document.createElement('a');
  external.id = 'external';
  external.className = 'start';
  external.href = watch(track,seconds);
  external.target = '_blank';
  external.rel = 'noopener';
  pendingFrame = frame;
  get('area').replaceChildren(frame,external);
  render();
  loadingTimer = setTimeout(showFailure,15000);
  if (!get('youtube-api') && !window.YT?.Player) {
    const script = document.createElement('script');
    script.id = 'youtube-api';
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => script.remove();
    document.head.append(script);
  }
  observePlayer();
  get('area').scrollIntoView({block:'nearest'});
}

get('app').addEventListener('error',event=>{
  if (event.target.tagName === 'IMG') event.target.remove();
},true);

get('app').addEventListener('click',event=>{
  const button = event.target.closest('button,a');
  if (!button || !catalog) return;
  const {mood,select,like:favorite,play:seconds} = button.dataset;
  if(button.id==='story')return story();
  if(button.id==='calendar'){
    const now=new Date();
    month=new Date(now.getFullYear(),now.getMonth(),1);selected=dateKey(now);return calendar();
  }
  if(button.id==='version'){alternate=true;return play(0);}
  if(button.id==='share') return share();
  if (seconds !== undefined) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if(button.classList.contains('start'))alternate=false;
    play(Number(seconds));
  } else if (favorite !== undefined) {
    const id = Number(favorite);
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    save('classicRec',[...saved]);
    render();
  } else if (mood !== undefined) {
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = rect.left + rect.width/2 - 10 + 'px';
    ripple.style.top = rect.top + rect.height/2 - 10 + 'px';
    ripple.style.background = button.style.getPropertyValue('--c');
    document.body.append(ripple);
    setTimeout(()=>ripple.remove(),700);
    choose(Number(mood));
  } else if (select !== undefined) {
    navigate({...view,screen:'music',id:Number(select)},view.screen==='music');
  } else if (button.id === 'lang') {
    english = !english;
    save('classicRec.language',tr('ko','en'));
    render();
  } else if (button.id === 'more') choose(view.mood,true);
  else if (button.id === 'moods') navigate({screen:'home',page:(view.page+1)%8},true);
  else if (button.id === 'home') navigate({screen:'home',page:0},true);
  else if (button.id === 'back' || button.id === 'library' && view.screen==='library') history.back();
  else if (button.id === 'library') navigate({screen:'library'});
});

window.onpopstate = () => {
  alternate=false;
  stopPlayer();
  view = history.state?.screen ? history.state : {screen:'home',page:0};
  if (catalog) render();
};

async function initialize() {
  try {
    const response = await fetch('catalog.json?v=4');
    if (!response.ok) throw new Error('Catalog unavailable');
    catalog = await response.json();
    tracks = unpack(catalog);
    const q = new URLSearchParams(location.search);
    const index = key => /^\d+$/.test(q.get(key)) ? Number(q.get(key)) : -1;
    const id=index('piece'), mood=index('mood');
    if (!history.state?.screen && tracks[id]) {
      history.replaceState(view,'',location.pathname);
      const next={screen:'music',id,ids:[id]};
      if (catalog.moods[mood] && tracks[id].tags.includes(String(catalog.moods[mood][0]))) {
        next.mood=mood;
        next.ids=[...new Set([id,...picks(mood)])].slice(0,3);
      }
      return navigate(next);
    }
    history.replaceState(view,'');
    render();
  } catch {
    get('status').textContent = tr('목록을 불러오지 못했어요. 새로고침해 주세요.','Could not load the catalog. Please refresh.');
  }
}

// Alternate performances are independent videos, with their own timeline.
const recordings = {
  0:['HfPE3cgYyco','Krystian Zimerman · Seiji Ozawa'],
  1:['cb8QPgQHsag','Grigory Sokolov'],
  2:['ujlhmg5IpRI','Arthur Rubinstein'],
  3:['CcrrXHnN5uU','American Baroque'],
  4:['97_VJve7UVc','Seong-Jin Cho'],
  5:['vCHREyE5GzQ','Leonard Bernstein · Wiener Philharmoniker'],
  6:['7E_Nzh2gG6Y','Herbert von Karajan · Berliner Philharmoniker'],
  7:['YGRO05WcNDk','Arthur Rubinstein'],
  8:['Rq_MTH06-zY','Krystian Zimerman · Seiji Ozawa'],
  68:['CvglW3KNSsQ','HAUSER']
};
let alternate = false;
function performanceOf(track) {
  if(!alternate || !recordings[track.id]) return track;
  return {...track,video:recordings[track.id][0],start:0,end:null,highlight:0};
}
const dialog = get('sheet');
let imageURL;
dialog.onclose=()=>{
  if(imageURL) URL.revokeObjectURL(imageURL);
  imageURL=null;
  dialog.replaceChildren();
};
function sheet(heading,body) {
  dialog.innerHTML='<div class="line"><strong id="sheetTitle">'+heading+'</strong><button data-action="close" aria-label="'+tr('닫기','Close')+'">×</button></div>'+body;
  if(!dialog.open) dialog.showModal();
}
function storyCanvas(track,mood) {
  const card=document.createElement('canvas');
  card.width=1080;card.height=1920;
  const ctx=card.getContext('2d');
  const tone=colors[mood?.[0] ?? Number(track.tags[0])];
  const bg=ctx.createLinearGradient(0,0,480,1920);
  bg.addColorStop(0,'#fffaf2'); bg.addColorStop(.57,tone); bg.addColorStop(1,'#fff3e6');
  ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1920);
  const orb=ctx.createRadialGradient(440,720,15,540,845,295);
  orb.addColorStop(0,'#ffffffed');orb.addColorStop(.75,tone);orb.addColorStop(1,'#ffffff73');
  ctx.fillStyle=orb;ctx.beginPath();ctx.arc(540,845,295,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#69384645';ctx.lineWidth=2;
  for(let i=0;i<21;i++){
    ctx.beginPath();ctx.moveTo(-10,960+i*10);
    ctx.bezierCurveTo(380,630+i*22,750,1260-i*19,1090,840+i*10);ctx.stroke();
  }
  ctx.textAlign='center';ctx.fillStyle='#482837';
  function line(value,y,size,font='serif'){
    ctx.font=size+'px '+font;
    ctx.fillText(value,540,y,940);
  }
  const words=mood ? tr(mood[1],mood[2]).split('/') : [tr('마음에 담은 음악','A piece I love')];
  words.forEach((s,i)=>line(s,355+95*i,78));
  line(label(track),1280,46,'sans-serif');
  const parts=title(track).split(' · ');
  parts.forEach((s,i)=>line(s,1390+82*i,70));
  ctx.font='italic bold 56px Georgia,serif';ctx.fillText('classic.rec.',540,1660);
  return card;
}
function story(){
  const card=storyCanvas(tracks[view.id],catalog.moods[view.mood]);
  sheet(tr('스토리 카드','Story card'),'<div id="art"></div><div id="exports" class="actions"></div>');
  const host=get('art');
  host.append(card);
  card.toBlob(blob=>{
    if(host!==get('art')) return;
    if(!blob){get('exports').textContent=tr('이미지를 만들지 못했어요.','Image unavailable.');return;}
    imageURL=URL.createObjectURL(blob);
    const actions=get('exports');
    actions.innerHTML='<a download="classic-rec.png" href="'+imageURL+'">'+tr('PNG 저장','Save PNG')+'</a>';
    if(typeof File==='undefined') return;
    const data={files:[new File([blob],'classic-rec.png',{type:'image/png'})]};
    if(navigator.share && navigator.canShare?.(data)){
      const button=document.createElement('button');
      button.textContent=tr('이미지 공유','Share image');
      button.onclick=async()=>{try{await navigator.share(data)}catch(e){
        if(e.name!=='AbortError') button.textContent=tr('PNG 저장을 이용해 주세요','Use Save PNG');
      }};
      actions.append(button);
    }
  },'image/png');
}

const journalKey='classicRec.journal';
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
let month,selected;
function writeJournal(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}
  catch{alert(tr('이 브라우저에 저장할 수 없어요.','Browser storage unavailable.'));return false}
}
function rememberMood(mood,id){
  if(!catalog.moods[mood] || !tracks[id] || !read(journalKey+'.enabled',false)) return;
  const data=read(journalKey,{}), day=dateKey(new Date());
  const rows=data[day]||[];
  data[day]=[[mood,id],...rows.filter(([m,t])=>m!==mood||t!==id)];
  writeJournal(journalKey,data);
}
function calendar(){
  const data=read(journalKey,{}),enabled=read(journalKey+'.enabled',false);
  const y=month.getFullYear(),m=month.getMonth();
  const today=dateKey(new Date());
  let cells=tr('일월화수목금토','SMTWTFS').split('').map(s=>'<small>'+s+'</small>').join('')+
    '<span></span>'.repeat(month.getDay());
  for(let d=1;d<=new Date(y,m+1,0).getDate();d++){
    const key=dateKey(new Date(y,m,d)),rows=data[key]||[];
    const mood=catalog.moods[rows[0]?.[0]];
    cells+='<button data-date="'+key+'" aria-pressed="'+(key===selected)+'" style="background:'+(mood?colors[mood[0]]:'transparent')+'" '+(rows.length?'':'disabled')+'>'+d+'</button>';
  }
  const rows=data[selected]||[];
  sheet(tr('나의 감정 달력','Mood calendar'),
    '<label><input type="checkbox" id="record" '+(enabled?'checked':'')+'> '+tr('기분과 추천곡 기록하기','Remember moods and pieces')+'</label>'+
    '<p>'+tr('선택한 기분과 추천곡은 이 브라우저에만 저장돼요.','Selections stay in this browser only.')+'</p>'+
    '<div class="line"><button data-action="prev" aria-label="'+tr('이전 달','Previous month')+'">‹</button>'+
    month.toLocaleDateString(tr('ko-KR','en-US'),{year:'numeric',month:'long'})+
    '<button data-action="next" aria-label="'+tr('다음 달','Next month')+'" '+(dateKey(month).slice(0,7)>=today.slice(0,7)?'disabled':'')+'>›</button></div>'+
    '<div class="days">'+cells+'</div>'+
    (rows.length?'<small>'+selected+'</small>'+rows.map(([a,b])=>{
      const mood=catalog.moods[a],track=tracks[b];
      return mood&&track?'<button class="entry" data-entry="'+a+','+b+'">'+tr(mood[1],mood[2]).replaceAll('/',' ')+'<br><small>'+label(track)+' · '+title(track)+'</small></button>':'';
    }).join(''):'<p>'+tr('색이 있는 날짜를 눌러 기록을 열어보세요.','Tap a colored date to revisit a piece.')+'</p>')+
    (Object.keys(data).length?'<button data-action="erase">'+tr('기록 전체 삭제','Clear history')+'</button>':''));
}
dialog.onchange=e=>{
  if(e.target.id==='record'&&!writeJournal(journalKey+'.enabled',e.target.checked)) calendar();
};
dialog.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const {action,date,entry}=b.dataset;
  if(action==='close')return dialog.close();
  if(entry){
    const [mood,id]=entry.split(',').map(Number);
    dialog.close();
    return navigate({screen:'music',mood,id,ids:[...new Set([id,...picks(mood)])].slice(0,3)});
  }
  if(date)selected=date;
  if(action==='prev'||action==='next'){
    month=new Date(month.getFullYear(),month.getMonth()+(action==='prev'?-1:1),1);
    selected='';
  }
  if(action==='erase'&&confirm(tr('모든 감정 기록을 지울까요?','Delete all mood history?')))writeJournal(journalKey,{});
  calendar();
};

initialize();


