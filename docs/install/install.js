'use strict';
(() => {
  const byId = id => document.getElementById(id);
  // 공유 주소는 고정한다. 접속할 때 붙은 매개변수나 계정 정보는 넘기지 않는다.
  const landing = 'https://central-install.central-dashboard-kr.workers.dev/';
  const ua = navigator.userAgent || '';
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const mobile = ios || android || /Mobi/i.test(ua);
  const kakao = /KAKAOTALK/i.test(ua);
  const embedded = mobile && /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(ua);
  const root = document.documentElement;
  if (mobile) root.classList.add('is-mobile');
  if (ios || android) byId(ios ? 'ios' : 'android').classList.add('on');

  const go = byId('go');
  if (!mobile) go.target = '_blank';
  if (embedded) {
    root.classList.add('in-app');
    if (ios) root.classList.add('is-ios');
    if (!kakao) root.classList.add('not-kakao');
    function external(url) {
      if (kakao) return 'kakaotalk://web/openExternal?url=' + encodeURIComponent(url);
      if (android) return 'intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end';
      return url;
    }
    const entry = landing + (['#multi','#plus','#pc'].includes(location.hash) ? location.hash : '');
    byId('kkGo').href = external(entry);
    go.href = external(go.href);
    if (kakao) {
      let tried = false;
      try {
        tried = sessionStorage.getItem('cdKkTried') === '1';
        sessionStorage.setItem('cdKkTried', '1');
      } catch {}
      if (!tried) setTimeout(() => { location.href = external(entry); }, 400);
    }
  }
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const picture = byId('picture');
  const movie = byId('movie'), video = byId('mpVideo');
  const movies = new Map([
    [byId('multi'), {src:'multiphoto.mp4?v=159b', seconds:26.875, info:'movieInfo'}],
    [byId('plus'), {src:'plus-session.mp4?v=176', seconds:31, info:'plusInfo'}]
  ]);
  const zoomed = byId('zoomed'), full = zoomed.querySelector('.full');
  const startMovie = () => video.play().catch(() => {
    // 환경에서 자동 재생을 제한하면 재생 단추로 시작할 수 있다.
    if (video.error) byId('movieError').hidden = false;
  });
  video.addEventListener('error', () => { byId('movieError').hidden = false; });
  byId('retry').addEventListener('click', () => {
    byId('movieError').hidden = true;
    video.load();
    startMovie();
  });
  const player = byId('player'), play = byId('play'), surface = byId('surface'), seek = byId('seek');
  function syncButton() {
    const label = video.ended ? '다시 재생' : video.paused ? '재생' : '일시 정지';
    player.classList.toggle('playing', !video.paused);
    play.setAttribute('aria-label', label);
    surface.setAttribute('aria-label', '영상 ' + label);
  }
  let pendingTime = null;
  function jump(time) {
    if (!video.readyState) return;
    if (video.seeking) pendingTime = time;
    else video.currentTime = time;
  }
  video.addEventListener('seeked', () => {
    if (pendingTime === null) return;
    const target = pendingTime;
    pendingTime = null;
    jump(target);
  });
  function syncTime() {
    const current = pendingTime ?? video.currentTime;
    const total = Math.round(Number.isFinite(video.duration) ? video.duration : Number(seek.max));
    const t = video.ended ? total : Math.min(Math.floor(current), total);
    const formatTime = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    seek.value = current;
    seek.setAttribute('aria-valuetext', t + '초 / ' + total + '초');
    byId('clock').textContent = formatTime(t) + ' / ' + formatTime(total);
  }
  function togglePlayback() {
    if (video.paused) startMovie();
    else video.pause();
  }
  for (const event of ['play','pause','ended']) video.addEventListener(event, syncButton);
  video.addEventListener('timeupdate', syncTime);
  video.addEventListener('loadedmetadata', () => { seek.max = video.duration; syncTime(); });
  play.addEventListener('click', togglePlayback);
  surface.addEventListener('click', togglePlayback);
  seek.addEventListener('input', () => {
    jump(seek.valueAsNumber);
  });
  seek.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    jump(Math.max(0,Math.min(Number(seek.max),(pendingTime ?? video.currentTime) + (e.key === 'ArrowRight' ? 1 : -1))));
  });
  function select(tab) {
    for (const item of tabs) {
      item.setAttribute('aria-selected', String(tab === item));
      item.tabIndex = tab === item ? 0 : -1;
    }
    const clip = movies.get(tab), isMovie = !!clip;
    const name = isMovie ? tab.querySelector('.sample').textContent.trim() : tab.textContent.trim();
    byId('kind').textContent = isMovie ? '인앱' : '예시치과';
    picture.hidden = isMovie;
    movie.hidden = !isMovie;
    byId('screen').setAttribute('aria-labelledby', tab.id);
    byId('caption').textContent = byId('zoomTitle').textContent = name;
    if (isMovie) {
      if (video.getAttribute('src') !== clip.src) {
        pendingTime = null;
        byId('movieError').hidden = true;
        for (const item of movies.values()) byId(item.info).hidden = item !== clip;
        video.setAttribute('aria-label', name + ' 미리보기');
        video.setAttribute('aria-describedby', clip.info);
        seek.max = clip.seconds;
        video.src = clip.src;
        video.load();
        syncTime();
      }
      startMovie();
      return;
    }
    video.pause();
    const base = 'preview/' + tab.id;
    const img = picture.querySelector('img');
    picture.querySelector('source').srcset = base + '-phone.png';
    img.src = base + '-pc.png';
    img.alt = name + ' 예시 화면 · 가짜 자료';
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => {
      const keys = {ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1};
      if (!Object.hasOwn(keys, e.key)) return;
      e.preventDefault();
      const next = tabs[(keys[e.key]+tabs.length)%tabs.length];
      next.focus();
      select(next);
    });
  });
  for (const d of document.querySelectorAll('dialog')) {
    d.addEventListener('click', e => {
      if (e.target.closest('[data-close]') || e.target === d) d.close();
    });
    d.addEventListener('close', () => {
      const body = d.querySelector('.db');
      if (body) body.scrollTop = 0;
    });
  }
  function openMovie(tab) {
    if (!movies.has(tab)) return;
    select(tab);
    tab.focus({preventScroll:true});
    document.querySelector('.showcase').scrollIntoView({block:'start'});
  }
  document.querySelector('a[href="#multi"]').addEventListener('click', event => {
    event.preventDefault();
    openMovie(byId('multi'));
  });
  const openLinkedMovie = () => openMovie(byId(location.hash.slice(1)));
  if (movies.has(byId(location.hash.slice(1)))) {
    window.addEventListener('load', () => requestAnimationFrame(openLinkedMovie), {once:true});
  }
  window.addEventListener('hashchange', openLinkedMovie);
  function moveVideo(parent) {
    const playing = !video.paused;
    parent.prepend(player);
    if (playing) startMovie();
  }
  zoomed.addEventListener('close', () => {
    if (full.contains(player)) moveVideo(movie);
  });
  function zoom() {
    if (!movie.hidden) {
      full.replaceChildren();
      moveVideo(full);
    } else {
      full.replaceChildren(picture.querySelector('picture').cloneNode(true));
    }
    zoomed.showModal();
  }
  byId('zoomIn').addEventListener('click', zoom);
  picture.addEventListener('click', zoom);
  for (const button of document.querySelectorAll('[data-start]')) {
    button.addEventListener('click', () => byId('before').showModal());
  }
  go.addEventListener('click', () => byId('before').close());
  const sac = byId('sac');
  byId('get').addEventListener('click', () => {
    sac.showModal();
    // Windows 10이면 안내를 바꿈 (Chrome·Edge의 platformVersion: 13 이상 = Windows 11)
  try {
    if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) navigator.userAgentData.getHighEntropyValues(['platformVersion']).then(v => {
      if (navigator.userAgentData.platform === 'Windows' && parseInt(String(v.platformVersion).split('.')[0], 10) < 13) document.getElementById('win10').style.display = 'block';
    }).catch(() => {});
  } catch (e) {}
  });
  for (const id of ['dl','direct']) {
    byId(id).addEventListener('click', () => setTimeout(() => sac.close(),300));
  }

  const status = byId('feedback'), field = byId('manual');
  async function copy() {
    field.hidden = true;
    try {
      await navigator.clipboard.writeText(landing);
      status.textContent = '안내 주소를 복사했어요. 치과 PC에서 확인할 메시지에 붙여 넣으세요.';
    } catch {
      field.value = landing;
      field.hidden = false;
      field.focus();
      field.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch {}
      field.hidden = ok;
      status.textContent = ok ? '안내 주소를 복사했어요.' : '아래 주소를 길게 누르거나 선택해 복사하세요.';
    }
  }
  byId('copy').addEventListener('click', copy);
  byId('shareLink').addEventListener('click', async () => {
    field.hidden = true;
    status.textContent = '';
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({title:'Central Dashboard 설치 안내',url:landing});
        return;
      } catch (e) {
        if (e.name === 'AbortError') {
          status.textContent = '공유를 취소했어요.';
          return;
        }
      }
    }
    await copy();
  });
})();
