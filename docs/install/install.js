'use strict';
(() => {
  const byId = id => document.getElementById(id);
  // 공유 주소는 고정한다. 접속할 때 붙은 매개변수나 계정 정보는 넘기지 않는다.
  const landing = 'https://central-dashboard-kr.github.io/CentralDashboard-v2/install/';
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
    byId('kkGo').href = external(landing);
    go.href = external(go.href);
    if (kakao) {
      let tried = false;
      try {
        tried = sessionStorage.getItem('cdKkTried') === '1';
        sessionStorage.setItem('cdKkTried', '1');
      } catch {}
      if (!tried) setTimeout(() => { location.href = external(landing); }, 400);
    }
  }
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const picture = byId('picture');
  function select(tab) {
    for (const item of tabs) {
      item.setAttribute('aria-selected', String(tab === item));
      item.tabIndex = tab === item ? 0 : -1;
    }
    const name = tab.textContent.trim();
    byId('screen').setAttribute('aria-labelledby', tab.id);
    byId('caption').textContent = byId('zoomTitle').textContent = name;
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
  function zoom() {
    const modal = byId('zoomed');
    modal.querySelector('.full').replaceChildren(picture.querySelector('picture').cloneNode(true));
    modal.showModal();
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
    const compare = document.getElementById('compare');
    byId('after').querySelector('.blank').addEventListener('click', () => {
      compare.click();
      compare.focus({preventScroll:true});
    });
    compare.addEventListener('click', () => {
      const show = compare.getAttribute('aria-expanded') !== 'true';
      compare.setAttribute('aria-expanded', String(show));
      document.querySelector('#after svg').style.display = show ? 'block' : 'none';
      document.querySelector('#after .blank').hidden = show;
      compare.textContent = show ? '처음으로 되돌리기' : '＋ 치료 후 사진 추가';
    });
  
})();
