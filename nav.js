/* ===================================================================
   nav.js — الشريط العلوي الموحد لموقع الأستاذ الحسن أيت لحسن
   للتعديل: غيّر القوائم في الأسفل فقط، فيتغير الشريط في كل الصفحات.
   كل عنصر:  ['النص','الرابط']            رابط عادي
             ['النص',[ عناصر فرعية ]]     قائمة منسدلة
   كل صفحة تضع فقط:  <div id="site-nav" data-menu="site"></div>
                     <script src="nav.js"></script>
   data-menu = site (للعموم والأساتذة)  أو  student (لفضاء التلميذ)
   =================================================================== */
(function(){
var MENUS={
site:[
 ['الرئيسية','index.html'],
 ['للأساتذة',[
   ['بلاغات وزارة التربية الوطنية','khabar.html'],
   ['مستجدات اللغة العربية ومعايير التنقيط','taqyim-riyada.html'],
   ['التوزيع السنوي','attawzi3-assanawi.html'],
   ['عدة اللغة العربية','arryada.html'],
   ['بوابات المعنى','almaana.html'],
   ['خريطة القسم','adawatostad.html'],
   ['مكتب الأستاذ','https://mashaallahtarbeyya-cpu.github.io/Maktab-lostad/']]],
 ['فضاء التلميذ','fadaa-tilmid.html'],
 ['أدب وإبداع',[
   ['رواية علي','ali-novel-complete.html'],
   ['ومضة','wamada-alhadatha.html'],
   ['اليتيمة (مسرحيات)','massrahya-alyatima.html'],
   ['حوارات تربوية','mojiza.html'],
   ['المفاجأة اليومية','mofajaa.html']]],
 ['نفحات وطمأنينة',[
   ['نفحات إيمانية','rawda.html'],
   ['مؤنس: إلى المريض النفسي','all-amal.html'],
   ['مذكرة الهموم والأهداف','mozzakira.html']]],
 ['عن الأستاذ',[
   ['نبذة عن الأستاذ','ssira-datya.html'],
   ['مختارات الأستاذ','favorites-v2.html'],
   ['اتصل بنا','Rawabit.html']]]
],
student:[
 ['الموقع الرئيسي','index.html'],
 ['فضاء التلميذ','fadaa-tilmid.html'],
 ['الدروس والشعر',[
   ['درس ما الكلام؟','Alajromya.html'],
   ['خانة المراجعة','attamtil.html'],
   ['ملقن الشعر','bayt.html'],
   ['أبيات الإلبيري','shi3r.html'],
   ['قصيدة «ألا تسمعين؟»','chaira-alrad.html']]],
 ['الفرض الموحد',[
   ['الأولى إعدادي (1AC)','fard-mowahad.html'],
   ['الثانية إعدادي (2AC)','fard-mowahad2.html']]],
 ['الاختبار التفاعلي','fadaa-tilmid.html#startScreen'],
 ['بطاقة القراءة','qiraa.html']
]};

var host=document.getElementById('site-nav');
if(!host)return;
var items=MENUS[host.getAttribute('data-menu')]||MENUS.site;
var here=(location.pathname.split('/').pop()||'index.html');

var css='.sn-wrap{position:sticky;top:0;z-index:1000;direction:rtl;font:400 15px/1.6 Cairo,Tahoma,Arial,sans-serif}'
+'.sn-wrap *{box-sizing:border-box}'
+'.sn-bar{background:var(--g,#0a6444);padding:10px 14px;text-align:right}'
+'.sn-bar button{background:transparent;color:var(--gold,#f0e68c);border:1px solid rgba(255,255,255,.45);border-radius:10px;padding:5px 16px;font:inherit;font-size:17px;cursor:pointer}'
+'.sn-menu{display:none;background:var(--g2,#084d34);max-height:75vh;overflow:auto}'
+'.sn-menu.open{display:block}'
+'.sn-wrap a,.sn-wrap summary{display:block;color:#fff;text-decoration:none;padding:7px 14px;line-height:1.6;border-top:1px solid rgba(255,255,255,.1);cursor:pointer;background:none;margin:0;border-radius:0;font-weight:400}'
+'.sn-wrap summary{display:flex;align-items:center;justify-content:space-between;gap:8px;list-style:none}'
+'.sn-wrap summary::-webkit-details-marker{display:none}'
+'.sn-wrap summary::after{content:"▾";font-size:13px;color:var(--gold2,#fcd34d);transition:transform .2s}'
+'.sn-wrap details[open]>summary::after{transform:rotate(180deg)}'
+'.sn-wrap a:hover,.sn-wrap summary:hover,.sn-wrap details[open]>summary,.sn-wrap a.on{background:var(--g,#0a6444)}'
+'.sn-wrap a.on{box-shadow:inset 0 -3px 0 var(--gold,#f0e68c)}'
+'.sn-dd{background:rgba(0,0,0,.18);padding-right:14px;font-size:14px}'
+'@media (min-width:900px){'
+'.sn-bar{display:none}'
+'.sn-menu{display:flex;flex-wrap:wrap;justify-content:center;background:var(--g,#0a6444);max-height:none;overflow:visible}'
+'.sn-wrap a,.sn-wrap summary{border-top:0;padding:9px 16px}'
+'.sn-menu>details{position:relative}'
+'.sn-menu>details>summary{justify-content:flex-start}'
+'.sn-menu>details>.sn-dd{position:absolute;top:100%;right:0;min-width:240px;padding-right:0;background:var(--g2,#084d34);box-shadow:0 8px 18px rgba(0,0,0,.25);border-radius:0 0 8px 8px;z-index:1010}'
+'.sn-menu>details>.sn-dd a{border-top:1px solid rgba(255,255,255,.1)}}'
+'@media print{.sn-wrap{display:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function link(it){
 var a=document.createElement('a');a.href=it[1];a.textContent=it[0];
 var f=it[1].split('#')[0];
 if(f===here&&it[1].indexOf('#')<0)a.className='on';
 return a;}
var menu=document.createElement('div');menu.className='sn-menu';menu.id='sn-menu';
menu.setAttribute('role','navigation');menu.setAttribute('aria-label','القائمة الرئيسية');
items.forEach(function(it){
 if(typeof it[1]==='string'){menu.appendChild(link(it));return}
 var d=document.createElement('details'),s=document.createElement('summary'),dd=document.createElement('div');
 s.textContent=it[0];dd.className='sn-dd';
 it[1].forEach(function(c){dd.appendChild(link(c))});
 d.appendChild(s);d.appendChild(dd);menu.appendChild(d);});

var wrap=document.createElement('div');wrap.className='sn-wrap';
var bar=document.createElement('div');bar.className='sn-bar';
var btn=document.createElement('button');btn.type='button';btn.textContent='☰ القائمة';
btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','sn-menu');
btn.onclick=function(){btn.setAttribute('aria-expanded',menu.classList.toggle('open'))};
bar.appendChild(btn);wrap.appendChild(bar);wrap.appendChild(menu);
host.parentNode.replaceChild(wrap,host);

menu.addEventListener('toggle',function(e){var t=e.target;
 if(t.open&&t.parentNode===menu){[].forEach.call(menu.children,function(c){if(c!==t&&c.tagName==='DETAILS')c.open=false})}},true);
document.addEventListener('click',function(e){
 if(window.innerWidth>=900&&!menu.contains(e.target)){[].forEach.call(menu.querySelectorAll('details'),function(d){d.open=false})}});
})();
