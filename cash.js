(function () {
  var IM = { c1: 'img/cash1.png', c2: 'img/cash2.png', c3: 'img/cash3.png', c4: 'img/cash4.png', bill: 'img/bill.png' };
  Object.keys(IM).forEach(function (k) { new Image().src = IM[k]; });
  function spr(k, h) { return '<img src="' + IM[k] + '" alt="" style="height:' + h + 'px;width:auto;display:block;flex:none">'; }
  function lv(n) { return n <= 1 ? 'c1' : n === 2 ? 'c2' : n <= 5 ? 'c3' : 'c4'; }
  var st = document.createElement('style');
  st.textContent = '.cstk2{position:relative;flex:none;display:flex;align-items:flex-end}' +
    '.cdrop{transform-origin:50% 100%;animation:cdrop2 .8s cubic-bezier(.3,1.5,.5,1) .15s both}' +
    '@keyframes cdrop2{0%{transform:translateY(-150px) rotate(-25deg) scale(1.25);opacity:0}50%{opacity:1}100%{transform:none;opacity:1}}' +
    '.cbill{position:absolute;left:50%;top:10px;opacity:0;animation:bfly2 1.3s ease-out var(--d) both}' +
    '@keyframes bfly2{0%{opacity:0;transform:translate(-50%,40px) scale(.6)}25%{opacity:1}100%{opacity:0;transform:translate(calc(-50% + var(--x)),-50px) rotate(25deg)}}' +
    '#toast .cplus{position:absolute;left:50%;top:-6px;transform:translateX(-50%);font-weight:900;color:#2f9e44;font-size:20px;z-index:2;animation:cplus2 1.4s ease-out .9s both}' +
    '@keyframes cplus2{0%{opacity:0;transform:translate(-50%,10px)}30%{opacity:1}100%{opacity:0;transform:translate(-50%,-16px)}}';
  document.head.appendChild(st);
  // 스케줄표: 대직 넣을 때 돈다발이 떨어지고 지폐가 날림
  window.coinStack = function (n) {
    if (n < 1) return '';
    var k = lv(n), H = { c1: 96, c2: 108, c3: 124, c4: 140 }[k], xs = [-46, 40, -20, 54, -60, 18], fly = '';
    for (var i = 0; i < 6; i++) fly += '<em class="cbill" style="--x:' + xs[i] + 'px;--d:' + (0.85 + i * 0.12) + 's">' + spr('bill', 24) + '</em>';
    return '<div class="cstk2" style="height:' + (H + 8) + 'px"><span class="cplus">+1</span>' + fly + '<div class="cdrop">' + spr(k, H) + '</div></div>';
  };
  // VTS 앱 배너: 대직 횟수에 따라 커지는 돈다발
  function fixBanner() {
    document.querySelectorAll('.schb .cpile:not([data-cs])').forEach(function (el) {
      var m = /(\d+)/.exec(el.title || ''), n = m ? +m[1] : 0; if (!n) return;
      el.setAttribute('data-cs', '1');
      el.style.cssText = 'width:auto;height:48px;margin:0 0 0 auto;align-self:center;position:static';
      el.innerHTML = spr(lv(n), 48);
    });
  }
  new MutationObserver(fixBanner).observe(document.body, { childList: true, subtree: true });
  fixBanner();
})();
