/* =========================================================
   蓝梦宠物用品有限公司官网 · 公共脚本
   无数据库 · 页面之间通过 <a href> 多页面跳转 · 访客与点击率用 LocalStorage 模拟统计
   ========================================================= */

/* ========== LocalStorage 统计（无数据库） ========== */
var KEYS = {total:'bp_totalVisitor', home:'bp_pageHome', product:'bp_pageProduct', detail:'bp_pageDetail', about:'bp_pageAbout', coop:'bp_pageCoop'};
var VIEW_NAME = {home:'网站首页', product:'产品中心', detail:'产品详情', about:'关于我们', coop:'招商合作'};
var PAGE_KEY = {home:'home', product:'product', detail:'detail', about:'about', cooperation:'coop'};
var PAGE = document.body.getAttribute('data-page') || 'home';

function initStore(){
  for (var k in KEYS){ if (localStorage.getItem(KEYS[k]) === null) localStorage.setItem(KEYS[k], '0'); }
}
function getNum(k){ return Number(localStorage.getItem(KEYS[k])) || 0; }
function inc(k){ localStorage.setItem(KEYS[k], String(getNum(k) + 1)); }

/* ========== 简易渲染工具 ========== */
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function query(name){
  var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
  return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
}
function cardHtml(p){
  return '<a class="p-card reveal" href="detail.html?id=' + p.id + '">'
    + '<div class="p-img"><span class="p-tag">' + p.cat + '</span><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"></div>'
    + '<div class="p-body"><h3 class="p-name">' + p.name + '</h3><p class="p-desc">' + p.desc + '</p>'
    + '<div class="p-foot"><span class="p-price"><small>参考价</small>¥' + p.price + '</span>'
    + '<span class="p-arrow"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div></div></a>';
}

var state = {filter:'全部', kw:''};

function renderHome(){
  if (!$('cat-grid')) return;
  $('cat-grid').innerHTML = CATS.map(function(c){
    var count = PRODUCTS.filter(function(p){ return p.cat === c.name; }).length;
    return '<a class="cat reveal" href="product.html?cat=' + encodeURIComponent(c.name) + '">'
      + '<img src="' + c.img + '" alt="' + c.name + '" loading="lazy">'
      + '<div class="cap"><div><h3>' + c.name + '</h3><p>' + c.sub + ' · ' + count + ' 款</p></div><span class="more">→</span></div></a>';
  }).join('');
  $('home-grid').innerHTML = PRODUCTS.filter(function(p){ return p.featured; }).map(cardHtml).join('');
  observeReveals();
}

function renderChips(){
  if (!$('chips')) return;
  var cats = ['全部'].concat(CATS.map(function(c){ return c.name; }));
  $('chips').innerHTML = cats.map(function(c){
    return '<button class="chip' + (state.filter === c ? ' active' : '') + '" data-cat="' + c + '">' + c + '</button>';
  }).join('');
}

function renderProducts(){
  if (!$('product-grid')) return;
  var list = PRODUCTS.filter(function(p){
    var okCat = state.filter === '全部' || p.cat === state.filter;
    var okKw = !state.kw || (p.name + p.cat + p.desc).indexOf(state.kw) > -1;
    return okCat && okKw;
  });
  $('product-grid').innerHTML = list.length
    ? list.map(cardHtml).join('')
    : '<p class="empty">没有找到相关商品，换个关键词试试。</p>';
  $('result-count').innerText = '共找到 ' + list.length + ' 款商品' + (state.kw ? ' · 关键词：' + state.kw : '');
  observeReveals();
}

function renderDetail(id){
  if (!$('dc-title')) return;
  var p = PRODUCTS.find(function(x){ return x.id === Number(id); }) || PRODUCTS[0];
  $('dc-name').innerText = p.name;
  $('dc-img').src = p.img;
  $('dc-img').alt = p.name;
  $('dc-cat').innerText = p.cat;
  $('dc-title').innerText = p.name;
  $('dc-desc').innerText = p.desc;
  $('dc-points').innerHTML = p.points.map(function(t){ return '<span>' + t + '</span>'; }).join('');
  $('dc-price').innerText = '¥' + p.price;
  $('dc-specs').innerHTML = p.specs.map(function(s){ return '<tr><td>' + s[0] + '</td><td>' + s[1] + '</td></tr>'; }).join('');
  var rel = PRODUCTS.filter(function(x){ return x.cat === p.cat && x.id !== p.id; });
  if (rel.length < 4){
    PRODUCTS.forEach(function(x){ if (rel.length < 4 && x.id !== p.id && rel.indexOf(x) === -1) rel.push(x); });
  }
  rel = rel.slice(0,4);
  $('related-grid').innerHTML = rel.map(cardHtml).join('');
  document.title = p.name + ' - 蓝梦宠物用品有限公司';
  observeReveals();
}

/* ========== 统计刷新 ========== */
function refreshStat(){
  var total = getNum('total');
  if ($('nav-visitor')) $('nav-visitor').innerText = total;
  if (!$('stat-tbody')) return;
  animateNum($('stat-total'), total);
  var rows = '', bars = '';
  ['home','product','detail','about','coop'].forEach(function(k){
    var cnt = getNum(k);
    var rate = total > 0 ? (cnt / total * 100).toFixed(1) : '0.0';
    rows += '<tr><td>' + VIEW_NAME[k] + '</td><td><b>' + cnt + '</b> 次</td><td>' + rate + '%</td></tr>';
    bars += '<div class="bar-row"><div class="bar-top"><b>' + VIEW_NAME[k] + '</b><span>' + cnt + ' 次 · ' + rate + '%</span></div>'
      + '<div class="bar-track"><div class="bar-fill" data-w="' + Math.min(100, Number(rate)) + '"></div></div></div>';
  });
  $('stat-tbody').innerHTML = rows;
  $('bar-list').innerHTML = bars;
  setTimeout(function(){
    document.querySelectorAll('.bar-fill').forEach(function(el){ el.style.width = el.getAttribute('data-w') + '%'; });
  }, 60);
}

var lastAnimated = null;
function animateNum(el, target){
  if (!el) return;
  if (lastAnimated === target){ el.innerText = target; return; }
  lastAnimated = target;
  var start = 0, dur = 700, t0 = null;
  function step(ts){
    if (!t0) t0 = ts;
    var pro = Math.min(1, (ts - t0) / dur);
    el.innerText = Math.round(start + (target - start) * (1 - Math.pow(1 - pro, 3)));
    if (pro < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ========== 其他交互 ========== */
function toast(msg){
  var t = $('toast');
  if (!t) return;
  t.innerText = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(function(){ t.classList.remove('show'); }, 2400);
}

var io = null;
function revealAll(){
  document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
}
function observeReveals(){
  if (!('IntersectionObserver' in window)){
    revealAll();
    return;
  }
  if (!io){
    io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, {threshold:0.08, rootMargin:'0px 0px -30px 0px'});
  }
  document.querySelectorAll('.reveal:not(.in)').forEach(function(el){ io.observe(el); });
}

/* 品类筛选按钮（事件委托） */
document.addEventListener('click', function(e){
  var chip = e.target.closest ? e.target.closest('.chip') : null;
  if (chip){
    state.filter = chip.getAttribute('data-cat');
    try {
      history.replaceState(null, '', 'product.html' + (state.filter === '全部' ? '' : '?cat=' + encodeURIComponent(state.filter)));
      sessionStorage.setItem('bp_last', location.pathname + location.search);
    } catch (err) {}
    renderChips(); renderProducts();
  }
});

if ($('burger')) $('burger').addEventListener('click', function(){ $('menu').classList.toggle('open'); });

if ($('search-input')) $('search-input').addEventListener('input', function(e){
  state.kw = e.target.value.trim();
  renderProducts();
});

window.addEventListener('scroll', function(){
  if ($('top-btn')) $('top-btn').classList.toggle('show', window.scrollY > 420);
});
if ($('top-btn')) $('top-btn').addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });

/* ========== 初始化 ========== */
initStore();

/* 访客统计（多页面版）：
   1) 每打开一次页面，“累计访客（人次）”+1；
   2) 首次落地的那一页只计总访客，不计页面点击；
   3) 之后从站内链接跳转到其他页面，给目标页面 +1；同一页面刷新不重复计；
   4) 关闭页面重新打开视为新访客，落地页同样只计总访客。 */
var here = location.pathname + location.search;
var entered = sessionStorage.getItem('bp_entered');
var lastPage = sessionStorage.getItem('bp_last');
inc('total');
if (entered && PAGE_KEY[PAGE] && lastPage !== here) { inc(PAGE_KEY[PAGE]); }
if (!entered) sessionStorage.setItem('bp_entered', '1');
sessionStorage.setItem('bp_last', here);

/* 页面渲染 */
if (PAGE === 'home'){ renderHome(); }
if (PAGE === 'product'){
  var c = query('cat');
  state.filter = (c && CATS.some(function(x){ return x.name === c; })) ? c : '全部';
  renderChips(); renderProducts();
}
if (PAGE === 'detail'){ renderDetail(query('id')); }

refreshStat();
observeReveals();
setTimeout(revealAll, 1200);   /* 兜底：确保未触发的元素也能正常显示 */
