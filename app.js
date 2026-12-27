'use strict';

const get = id => document.getElementById(id);
const colors = ['#e8cff7','#ffe3ac','#ffbccd','#cce8d8','#ffd0ae','#cddffb','#ffe3ac','#f5b6ab'];
const heart = '<svg viewBox="0 0 24 24"><path d="M12 21 3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z"/></svg>';
const shuffle = '<svg viewBox="0 0 24 24"><path d="M3 6h3c5 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/></svg>';
const notes = [
  ['오늘은 이 선율에 마음을 잠시 기대 봐요.', 'Let the melody keep you company for a while.'],
  ['발끝으로 가볍게 박자를 따라가 보세요.', 'See when your feet start tapping along.'],
  ['떠오르는 그 사람에게 들려주고 싶은 한 소절을 찾아봐요.', 'Listen for a moment you’d love to share with them.'],
  ['눈을 감고 가장 멀리서 들리는 소리에 집중해 보세요.', 'Close your eyes and listen for the most distant sound.'],
  ['처음 마음이 설레는 순간은 어디인가요?', 'Which phrase gives you butterflies?'],
  ['음과 음 사이로 길게 숨을 내쉬어 보세요.', 'Take a slow breath between phrases.'],
  ['점점 힘이 실리는 리듬에 맞춰 한 걸음 내디뎌 봐요.', 'Take that first step with the rhythm.'],
  ['가장 거센 대목을 지나며 긴장을 풀어 보세요.', 'Let the stormiest passage carry some of that tension away.']
];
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
  view = next;
  history[replace ? 'replaceState' : 'pushState'](view, '');
  render();
  scrollTo(0,0);
}

function choose(mood, refresh = false) {
  const ids = picks(mood, refresh);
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
  const photo = track.id === 0;
  const image = photo ? '' : '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/'+track.video+'/hqdefault.jpg"><b>▶</b>';
  return '<span class="cover '+(photo?'photo':'')+'" style="--tone:'+colors[track.id%6]+'">'+image+'</span>';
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
  get('content').innerHTML = '<div class="grid">'+bubbles.join('')+'</div><footer><button id="moods">'+
    shuffle+' '+tr('다른 기분 보기','More moods')+'</button></footer>';
}

function watch(track, seconds) {
  return 'https://www.youtube.com/watch?v='+track.video+'&t='+seconds+'s';
}
function playLink(track, seconds, css, text) {
  return '<a class="'+css+'" data-play="'+seconds+'" href="'+watch(track,seconds)+'" target="_blank" rel="noopener">'+text+'</a>';
}
function renderDetail(track, theme) {
  get('detail').hidden = false;
  const offset = track.highlight - track.start;
  const time = Math.floor(offset/60)+':'+String(offset%60).padStart(2,'0');
  const note = originalNotes[track.id] || notes[theme ?? Number(track.tags[0])];
  const preview = pendingFrame ? '' : playLink(track,track.start,'preview',cover(track));
  get('info').innerHTML = preview+'<div class="line"><div>'+label(track)+'<h2>'+title(track)+'</h2></div>'+
    like(track)+'</div><p>'+tr(...note)+'</p>'+
    playLink(track,track.highlight,'cta','▶ '+tr('하이라이트 듣기','Play highlight')+' <small>'+tr(time+'부터','at '+time)+'</small>')+
    playLink(track,track.start,'start',tr('처음부터 듣기','Play from the start'));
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
  get('heading').textContent = tr('마음에 담은 음악','Favorites');
  let ids = [...saved].reverse().filter(id=>tracks[id]);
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
    '<a target="_blank" rel="noopener" href="'+watch(tracks[view.id],playingFrom)+'">'+tr('YouTube에서 열기 ↗','Open in YouTube ↗')+'</a>');
}

function observePlayer() {
  if (!pendingFrame || currentPlayer || !window.YT?.Player) return;
  const frame = pendingFrame;
  const track = tracks[view.id];
  currentPlayer = new YT.Player(frame, {events:{
    onStateChange(event) {
      if (frame !== pendingFrame || event.data !== 1) return;
      clearTimeout(loadingTimer);
      failure = false;
      get('status').textContent = '';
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
  const track = tracks[view.id];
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
  if (seconds !== undefined) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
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
  stopPlayer();
  view = history.state?.screen ? history.state : {screen:'home',page:0};
  if (catalog) render();
};

async function initialize() {
  try {
    const response = await fetch('catalog.json?v=3');
    if (!response.ok) throw new Error('Catalog unavailable');
    catalog = await response.json();
    tracks = unpack(catalog);
    history.replaceState(view,'');
    render();
  } catch {
    get('status').textContent = tr('목록을 불러오지 못했어요. 새로고침해 주세요.','Could not load the catalog. Please refresh.');
  }
}
initialize();
