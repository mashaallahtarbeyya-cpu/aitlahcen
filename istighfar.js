/* عدّاد الاستغفار - موقع الأستاذ الحسن أيت لحسن (نمط رسلان)
   يستبدل البطاقة القديمة تلقائياً إن وُجدت، وإلا يظهر مكان <div id="dhikr-slot"></div>،
   وإلا في نهاية الصفحة. للتصفير: غيّر SITE إلى اسم جديد. */
(function () {
  var SITE = "ostad-alhassan-v2";

  var css = `
  .dk2{max-width:340px;margin:10px auto;background:#fff;border:2px solid #1a5c3a;border-top:5px solid #1a5c3a;border-radius:14px;padding:8px 10px;text-align:center;font-family:Tahoma,Arial,sans-serif;direction:rtl;position:relative;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.12)}
  .dk2 .t{font-size:13px;font-weight:bold;color:#1a5c3a;padding-bottom:6px;border-bottom:2px dashed #cfe3d6}
  .dk2 .s{display:flex;gap:6px;margin:8px 0}
  .dk2 .b{flex:1;background:#e7f3ec;border-radius:8px;padding:4px 2px}
  .dk2 .b span{display:block;font-size:10px;color:#2a7a50}
  .dk2 .b b{font-size:15px;color:#1a5c3a}
  .dk2 .g{background:#fef3c7}
  .dk2 .g span,.dk2 .g b{color:#92400e}
  .dk2 button{width:100%;padding:8px;border:2px solid #e8a020;border-radius:999px;background:linear-gradient(#2a7a50,#1a5c3a);color:#fff;font:bold 15px Tahoma,Arial,sans-serif;cursor:pointer;transition:transform .1s}
  .dk2 button:active{transform:scale(.97)}
  .dk2 .l{font-size:11px;color:#2a7a50;margin-top:5px;min-height:14px}
  .dk2-pop{position:absolute;top:60%;transform:translateX(-50%);font-size:18px;font-weight:900;color:#1a5c3a;pointer-events:none;z-index:10;animation:dk2fly 1.2s ease-out forwards;white-space:nowrap}
  @keyframes dk2fly{0%{opacity:0;transform:translateX(-50%) translateY(10px) scale(.8)}20%{opacity:1;transform:translateX(-50%) translateY(0) scale(1.1)}100%{opacity:0;transform:translateX(-50%) translateY(-60px) scale(1)}}
  `;
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var box = document.createElement("div");
  box.className = "dk2";
  box.innerHTML =
    '<div class="t">🤲 موقع الأستاذ الحسن أيت لحسن</div>' +
    '<div class="s">' +
    '<div class="b"><span>👥 الزوار</span><b class="v">0</b></div>' +
    '<div class="b"><span>🕌 الاستغفارات</span><b class="tot">0</b></div>' +
    '<div class="b g"><span>✨ رصيدي</span><b class="my">0</b></div>' +
    "</div>" +
    "<button>أستغفر الله 🤲</button>" +
    '<div class="l">اضغط للبدء</div>';

  var old = document.getElementById("dhikr-bar");
  var slot = document.getElementById("dhikr-slot");
  if (old) old.replaceWith(box);
  else if (slot) slot.replaceWith(box);
  else document.body.appendChild(box);

  function $(s) { return box.querySelector(s); }
  function put(sel, val) { $(sel).textContent = val; }

  var myCount = parseInt(localStorage.getItem("dk2-my") || "0");
  put(".my", myCount);

  function hit(key, sel) {
    fetch("https://abacus.jasoncameron.dev/hit/" + SITE + "/" + key)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        put(sel, d.value);
        localStorage.setItem("dk2-g-" + key, d.value);
      })
      .catch(function () {
        var v = parseInt(localStorage.getItem("dk2-g-" + key) || "0") + 1;
        localStorage.setItem("dk2-g-" + key, v);
        put(sel, v);
      });
  }

  function get(key, sel) {
    fetch("https://abacus.jasoncameron.dev/info/" + SITE + "/" + key)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        put(sel, d.value === undefined || d.value === null ? 0 : d.value);
      })
      .catch(function () {
        put(sel, parseInt(localStorage.getItem("dk2-g-" + key) || "0"));
      });
  }

  /* يُحسب الزائر مرة واحدة في اليوم */
  var today = new Date().toDateString();
  if (localStorage.getItem("dk2-day") !== today) {
    localStorage.setItem("dk2-day", today);
    hit("visitors", ".v");
  } else {
    get("visitors", ".v");
  }
  get("istighfar", ".tot");

  $("button").addEventListener("click", function () {
    myCount++;
    localStorage.setItem("dk2-my", myCount);
    put(".my", myCount);
    put(".l", "أستغفر الله .. " + myCount);
    hit("istighfar", ".tot");
    var pop = document.createElement("div");
    pop.className = "dk2-pop";
    pop.style.left = 30 + Math.random() * 40 + "%";
    pop.textContent = "أستغفر الله ✨";
    box.appendChild(pop);
    setTimeout(function () { pop.remove(); }, 1200);
    if (navigator.vibrate) navigator.vibrate(15);
  });
})();
