# Changed — Bundle Modifications Report (Part 032 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `32 / 118` (**310** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/131.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/131.js#L165-L168)

```diff
-       };
-       var Vr = new xr,
-         Zr = function(rr) {
-           rr.src && 0 !== rr.src.length ? this.init(rr) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, Bx.k)() && (ox._unlockAudio = () => {
+       const xx = ox.ctx;
+       if (ox._audioUnlocked || !xx) return;
+       ox.autoUnlock = !1;
+       const Ex = xx.createBuffer(1, 1, 22050);
+       ox._scratchBuffer = Ex;
+       const Hx = new AbortController;
+       let Kx = "afterPaint";
+       const rx = () => {
+           var Kx;
+           if (ox._audioUnlocked) return;
+           null === (Kx = ox._autoResume) || void 0 === Kx || Kx.call(ox);
+           const rx = xx.createBufferSource();
+           rx.buffer = Ex, rx.connect(xx.destination), rx.start(0), xx.resume().catch((() => {})), rx.onended = () => {
+             rx.disconnect(0), ox._audioUnlocked = !0, Hx.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/131.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/131.js#L170-L266)

```diff
-       Zr.prototype = {
-         init: function(rr) {
-           var Wr = this;
-           return Vr.ctx || Er(), Wr._autoplay = rr.autoplay || !1, Wr._format = "string" !== typeof rr.format ? rr.format : [rr.format], Wr._html5 = rr.html5 || !1, Wr._muted = rr.mute || !1, Wr._loop = rr.loop || !1, Wr._pool = rr.pool || 5, Wr._preload = "boolean" !== typeof rr … [truncated]
-             method: rr.xhr && rr.xhr.method ? rr.xhr.method : "GET",
-             headers: rr.xhr && rr.xhr.headers ? rr.xhr.headers : null,
-             withCredentials: !(!rr.xhr || !rr.xhr.withCredentials) && rr.xhr.withCredentials
-           }, Wr._duration = 0, Wr._state = "unloaded", Wr._sounds = [], Wr._endTimers = {}, Wr._queue = [], Wr._playLock = !1, Wr._onend = rr.onend ? [{
-             Fn: rr.onend
-           }] : [], Wr._onfade = rr.onfade ? [{
-             Fn: rr.onfade
-           }] : [], Wr._onload = rr.onload ? [{
-             Fn: rr.onload
-           }] : [], Wr._onloaderror = rr.onloaderror ? [{
-             Fn: rr.onloaderror
-           }] : [], Wr._onplayerror = rr.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const vx of ["touchstart", "touchend"]) document.addEventListener(vx, fx, {
+         capture: !0,
+         signal: Hx.signal
+       });
+       for (const vx of Bx.b) document.addEventListener(vx, cx, {
+         capture: !0,
+         signal: Hx.signal
+       })
+     });
+     let dx = 0;
+     const Gx = null === (Kx = ox._autoSuspend) || void 0 === Kx ? void 0 : Kx.bind(rx.Howler);
+ 
+     function ux() {
+       bx();
+       const {
+         ctx: xx,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/131.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/131.js#L268-L891)

```diff
-           if (!(gr >= Er)) {
-             var Nr = dr._node;
-             if (or._webAudio) {
-               var Ur = function() {
-                 or._playLock = !1, Br(), or._refreshBuffer(dr);
-                 var rr = dr._muted || or._muted ? 0 : dr._volume;
-                 Nr.gain.setValueAtTime(rr, Vr.ctx.currentTime), dr._playStart = Vr.ctx.currentTime, "undefined" === typeof Nr.bufferSource.start ? dr._loop ? Nr.bufferSource.noteGrainOn(0, gr, 86400) : Nr.bufferSource.noteGrainOn(0, gr, Xr) : dr._loop ? Nr.bufferSource.start(0, g … [truncated]
-                   or._emit("play", dr._id), or._loadQueue()
-                 }), 0)
-               };
-               "running" === Vr.state && "interrupted" !== Vr.ctx.state ? Ur() : (or._playLock = !0, or.once("resume", Ur), or._clearTimer(dr._id))
-             } else {
-               var zr = function() {
-                 Nr.currentTime = gr, Nr.muted = dr._muted || or._muted || Vr._muted || Nr.muted, Nr.volume = dr._volume * Vr.volume(), Nr.playbackRate = dr._rate;
-                 try {
-                   var mr = Nr.play();
- ... (608 more removed lines; see GitHub link above)
+           xx.suspend().then(Kx, Kx)
+         },
+         wake: Rx
+       } : null
+     }
+ 
+     function ax() {
+       ox._suspendTimer && (clearTimeout(ox._suspendTimer), ox._suspendTimer = null)
+     }
+ 
+     function Rx() {
+       const xx = ox.ctx;
+       if (xx && "running" !== xx.state) {
+         if ("suspending" === ox.state) return ox._resumeAfterSuspend = !0, void xx.resume().catch((() => {}));
+         ax(), xx.resume().then(Ax, (() => {}))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/131.js#L190-L209) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/131.js#L893)

```diff
-     }()
+     }
+ 
+     function tx() {
+       "suspending" !== ox.state ? Ax() : ox._resumeAfterSuspend = !0
+     }
+ 
+     function Ax() {
+       var xx;
+       ox.state = "running";
+       for (const Ex of ox._howls) Ex._emit("resume");
+       null === (xx = ox._autoSuspend) || void 0 === xx || xx.call(ox)
+     }
+ 
+     function bx() {
+       var xx;
+       (ox.volume(), ox.ctx && ox.autoUnlock) && (null === (xx = ox._unlockAudio) || void 0 === xx || xx.call(ox))
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L39` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/132.js#L5-L9) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L39)

```diff
-   7083: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => Kr
-     });
-     var mr = or(1820),
-       xr = or(68),
-       Vr = or(1329),
-       Zr = or(1267),
-       dr = or(1259),
-       Rr = or(2527),
-       gr = or(1806),
-       Xr = or(1743),
-       nr = or(1255),
-       Sr = or(20),
-       Er = or(1733),
-       Br = or(1644),
- ... (20 more removed lines; see GitHub link above)
+   7242: (xx, Ex, Hx) => {
+     var Kx;
+     ! function() {
+       var rx = function() {
+         this.init()
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L41-L47` → after: `L11-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L11-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/132.js#L11-L737) · [Before (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/132.js#L41-L47)

```diff
- 
-     function Kr() {
-       const {
-         t: rr
-       } = (0, Vr.v)(), Wr = (0, gr.useNavigatePreserveSearch)(), or = (0, mr.n)(), {
-         isUserContextUpdating: Kr
-       } = (0, Zr.d)(), Lr = (0, Rr.f)("studio"), lr = (0, dr.h)(), Qr = (Fr = or.pathname).startsWith(Ur.t) ? null : Fr.startsWith(pr.docs) ? "docs" : Fr.startsWith(pr.leaderboard) ? "leaderboard" : "myGames";
+       rx.prototype = {
+         init: function() {
+           var xx = this || vx;
+           return xx._counter = 1e3, xx._html5AudioPool = [], xx.html5PoolSize = 10, xx._codecs = {}, xx._howls = [], xx._muted = !1, xx._volume = 1, xx._canPlayEvent = "canplaythrough", xx._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, x … [truncated]
+         },
+         volume: function(xx) {
+           var Ex = this || vx;
+           if (xx = parseFloat(xx), Ex.ctx || Px(), "undefined" !== typeof xx && xx >= 0 && xx <= 1) {
+             if (Ex._volume = xx, Ex._muted) return Ex;
+             Ex.usingWebAudio && Ex.masterGain.gain.setValueAtTime(xx, vx.ctx.currentTime);
+             for (var Hx = 0; Hx < Ex._howls.length; Hx++)
+               if (!Ex._howls[Hx]._webAudio)
+                 for (var Kx = Ex._howls[Hx]._getSoundIds(), rx = 0; rx < Kx.length; rx++) {
+                   var Bx = Ex._howls[Hx]._soundById(Kx[rx]);
+                   Bx && Bx._node && (Bx._node.volume = Bx._volume * xx)
+                 }
+ ... (711 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L49-L57` → after: `L739-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L739-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/132.js#L739-L887) · [Before (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/132.js#L49-L57)

```diff
-       const ar = function(rr) {
-         return rr.startsWith(Ur.t) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: pr.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(xx) {
+         var Ex = this;
+         if (!Ex.ctx || !Ex.ctx.listener) return Ex;
+         for (var Hx = Ex._howls.length - 1; Hx >= 0; Hx--) Ex._howls[Hx].stereo(xx);
+         return Ex
+       }, HowlerGlobal.prototype.pos = function(xx, Ex, Hx) {
+         var Kx = this;
+         return Kx.ctx && Kx.ctx.listener ? (Ex = "number" !== typeof Ex ? Kx._pos[1] : Ex, Hx = "number" !== typeof Hx ? Kx._pos[2] : Hx, "number" !== typeof xx ? Kx._pos : (Kx._pos = [xx, Ex, Hx], "undefined" !== typeof Kx.ctx.listener.positionX ? (Kx.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(xx, Ex, Hx, Kx, rx, vx) {
+         var Bx = this;
+         if (!Bx.ctx || !Bx.ctx.listener) return Bx;
+         var ox = Bx._orientation;
+         return Ex = "number" !== typeof Ex ? ox[1] : Ex, Hx = "number" !== typeof Hx ? ox[2] : Hx, Kx = "number" !== typeof Kx ? ox[3] : Kx, rx = "number" !== typeof rx ? ox[4] : rx, vx = "number" !== typeof vx ? ox[5] : vx, "number" !== typeof xx ? ox : (Bx._orientation = [xx, E … [truncated]
+       }, Howl.prototype.init = (xx = Howl.prototype.init, function(Ex) {
+         var Hx = this;
+         return Hx._orientation = Ex.orientation || [1, 0, 0], Hx._stereo = Ex.stereo || null, Hx._pos = Ex.pos || null, Hx._pannerAttr = {
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L59-L111` → after: `L889-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L889-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/132.js#L889-L893) · [Before (L59-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/132.js#L59-L111)

```diff
-       }(or.pathname);
-       return (0, xr.useEffect)((() => {
-         Sr.d.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
-       }), []), (0, zr.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [Lr && (0, zr.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, zr.jsx)(Nr.e, {})
-         }), (0, zr.jsxs)("div", {
-           className: "StudioLayoutRight",
-           children: [(0, zr.jsxs)("div", {
-             className: "StudioTop",
-             children: [(0, zr.jsx)(nr.b, {
- ... (37 more removed lines; see GitHub link above)
+       }(Sound.prototype.reset);
+       var Ex = function(xx, Ex) {
+         "spatial" === (Ex = Ex || "spatial") ? (xx._panner = Howler.ctx.createPanner(), xx._panner.coneInnerAngle = xx._pannerAttr.coneInnerAngle, xx._panner.coneOuterAngle = xx._pannerAttr.coneOuterAngle, xx._panner.coneOuterGain = xx._pannerAttr.coneOuterGain, xx._panner.distan … [truncated]
+       }
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4-L47` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/133.js#L4) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/133.js#L4-L47)

```diff
-   7106: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Sr
-     });
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(1644),
-       Zr = or(1743),
-       dr = or(4717),
-       Rr = or(773),
-       gr = or(4683),
-       Xr = or(5864),
-       nr = or(1425);
- 
-     function Sr(rr) {
-       let {
- ... (28 more removed lines; see GitHub link above)
+   7256: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L51-L72` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/133.js#L8-L40) · [Before (L51-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/133.js#L51-L72)

```diff
-     or(7099);
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(412),
-       dr = or(1224),
-       Rr = or(400),
-       gr = or(1329),
-       Xr = or(1267),
-       nr = or(1793),
-       Sr = or(7106),
-       Er = or(1733),
-       Br = or(7112),
-       Nr = or(1743),
-       Ur = or(1806),
-       zr = or(2707),
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(1857),
+       rx = Hx(76),
+       vx = Hx(1391),
+       Bx = Hx(1326),
+       ox = Hx(1319),
+       fx = Hx(2642),
+       cx = Hx(1845),
+       Tx = Hx(1781),
+       px = Hx(1317),
+       hx = Hx(25),
+       Px = Hx(1772),
+       Zx = Hx(1700),
+       jx = Hx(4914),
+       Yx = Hx(1870),
+       Sx = Hx(1482);
+     const dx = [{
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L77-L114` → after: `L45-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L45-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/133.js#L45-L96) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/133.js#L77-L114)

```diff
-       } = (0, gr.v)(), Wr = (0, Ur.useNavigatePreserveSearch)(), or = (0, Kr.o)(), xr = (0, mr.useMemo)((() => [...pr.d].sort(((Wr, mr) => {
-         var xr, Vr;
-         const Zr = (null !== (xr = (0, Kr.d)(mr, or)) && void 0 !== xr ? xr : 0) - (null !== (Vr = (0, Kr.d)(Wr, or)) && void 0 !== Vr ? Vr : 0);
-         return 0 !== Zr ? Zr : (0, lr.m)(Wr, rr).localeCompare((0, lr.m)(mr, rr))
-       }))), [or, rr]);
-       return (0, Qr.jsxs)(Qr.Fragment, {
-         children: [(0, Qr.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Qr.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: rr("studio:firstPartyGames")
-           })
-         }), (0, Qr.jsx)(Br.e, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, vx.J)(), Ex = (0, cx.useNavigatePreserveSearch)(), Hx = (0, Kx.r)(), {
+         isUserContextUpdating: ux
+       } = (0, Bx.c)(), ax = (0, fx.i)("studio"), Rx = (0, ox.k)(), tx = (Ax = Hx.pathname).startsWith(Yx.t) ? null : Ax.startsWith(Gx.docs) ? "docs" : Ax.startsWith(Gx.leaderboard) ? "leaderboard" : "myGames";
+       var Ax;
+       const bx = function(xx) {
+         return xx.startsWith(Yx.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: Gx.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(Hx.pathname);
+       return (0, rx.useEffect)((() => {
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L116-L117` → after: `L98-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L98-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/133.js#L98-L108) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/133.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, Sx.jsxs)("main", {
+             className: "StudioBottom",
+             children: [ux && (0, Sx.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, Sx.jsx)(Tx.d, {})
+             }), !ux && (0, Sx.jsx)("div", {
+               className: "StudioContent",
+               children: (0, Sx.jsx)(Kx.d, {})
+             })]
+           })]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L121-L304` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/133.js#L112) · [Before (L121-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/133.js#L121-L304)

```diff
- 
-     function ar() {
-       const {
-         t: rr
-       } = (0, gr.v)(), Wr = (0, Ur.useNavigatePreserveSearch)(), {
-         userContext: or,
-         isUserContextUpdating: xr
-       } = (0, Xr.d)(), {
-         isCreating: pr,
-         create: Kr
-       } = (0, zr.i)(), [ar, Cr] = (0, mr.useState)(null), [Ar, fr] = (0, mr.useState)(null), [wr, Or] = (0, mr.useState)(!1);
-       (0, mr.useEffect)((() => {
-         xr || (Or(!1), nr.e.getPublishedGamePreviews(or, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
- ... (168 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L4)

```diff
-   7106: (rr, Wr, or) => {
+   7273: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L6)

```diff
-       e: () => Sr
+       c: () => hx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L8)

```diff
-     var mr = or(1247),
+     var Kx = Hx(1311),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L10-L16)

```diff
-       Vr = or(1644),
-       Zr = or(1743),
-       dr = or(4717),
-       Rr = or(773),
-       gr = or(4683),
-       Xr = or(5864),
-       nr = or(1425);
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
+       fx = Hx(799),
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L24)

```diff
-         Sr = (0, dr.f)(mr),
+         hx = (0, ox.g)(Kx),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L31)

```diff
-           className: xr()("SchematicImage", Xr.h, {
+           className: rx()("SchematicImage", Tx.f, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L40)

```diff
-           children: (0, nr.jsx)(Vr.e, {
+           children: (0, px.jsx)(vx.c, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L47)

```diff
-   8746: (rr, Wr, or) => {
+   7260: (xx, Ex, Hx) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L51-L53)

```diff
-     or(7099);
-     var mr = or(68),
-       xr = or(1247),
+     Hx(7267);
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L55-L143` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L55-L72) · [Before (L55-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L55-L143)

```diff
-       Zr = or(412),
-       dr = or(1224),
-       Rr = or(400),
-       gr = or(1222),
-       Xr = or(1329),
-       nr = or(1793),
-       Sr = or(5890),
-       Er = or(1267),
-       Br = or(7106),
-       Nr = or(4494),
-       Ur = or(1733),
-       zr = or(6309),
-       Dr = or(7112),
-       pr = or(1743),
-       Kr = or(1806),
-       Lr = or(6303),
- ... (73 more removed lines; see GitHub link above)
+       Bx = Hx(452),
+       ox = Hx(1273),
+       fx = Hx(444),
+       cx = Hx(1391),
+       Tx = Hx(1326),
+       px = Hx(1834),
+       hx = Hx(7273),
+       Px = Hx(1772),
+       Zx = Hx(7280),
+       jx = Hx(1781),
+       Yx = Hx(1845),
+       Sx = Hx(2828),
+       dx = Hx(1700),
+       Gx = Hx(1268),
+       ux = Hx(4235),
+       ax = Hx(7288),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L149-L252` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L77-L82) · [Before (L149-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L149-L252)

```diff
-       } = (0, Xr.v)(), xr = (0, Kr.useNavigatePreserveSearch)(), {
-         userContext: Vr,
-         isUserContextUpdating: Fr
-       } = (0, Er.d)(), cr = (0, lr.o)(), [er, Ir] = (0, Lr.r)(), vr = (Mr = er.get(wr), Ar.some((rr => rr.scope === Mr)) ? Mr : kr);
-       var Mr;
-       const Jr = function(rr) {
-           return Zr.O.includes(rr) ? rr : null
-         }(er.get(Or)),
-         qr = (0, Lr.g)(er.get(Lr.e)),
-         [Hr, ur] = (0, mr.useState)(null),
-         [Tr, Yr] = (0, mr.useState)(!1);
- 
-       function sr(rr) {
-         Ir((Wr => {
-           (0, Lr.k)(Wr, wr, rr.scope === kr ? null : rr.scope), (0, Lr.k)(Wr, Or, rr.category), (0, Lr.o)(Wr, rr.page)
-         }))
- ... (88 more removed lines; see GitHub link above)
+       } = (0, cx.J)(), Ex = (0, Yx.useNavigatePreserveSearch)(), Hx = (0, ux.o)(), rx = (0, Kx.useMemo)((() => [...Gx.b].sort(((Ex, Kx) => {
+         var rx, vx;
+         const Bx = (null !== (rx = (0, ux.d)(Kx, Hx)) && void 0 !== rx ? rx : 0) - (null !== (vx = (0, ux.d)(Ex, Hx)) && void 0 !== vx ? vx : 0);
+         return 0 !== Bx ? Bx : (0, Rx.l)(Ex, xx).localeCompare((0, Rx.l)(Kx, xx))
+       }))), [Hx, xx]);
+       return (0, tx.jsxs)(tx.Fragment, {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L257-L267` → after: `L87-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L87-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L87-L115) · [Before (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L257-L267)

```diff
-             children: or("studio:leaderboard")
-           })
-         }), (0, Cr.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!Pr && (0, Cr.jsx)("div", {
-             children: or("studio:leaderboardBanner")
-           }), Pr && (0, Cr.jsx)("div", {
-             children: or("studio:leaderboardDormantBanner")
-           }), (0, Cr.jsx)("div", {
-             children: or("studio:leaderboardMetricsBanner", {
-               days: hr
+             children: xx("studio:firstPartyGames")
+           })
+         }), (0, tx.jsx)(Zx.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: xx("general:game")
+           }, {
+             key: "ccu",
+             header: xx("studio:metricCcu")
+           }],
+           rows: rx,
+           getRowKey: xx => xx,
+           renderRow: Kx => {
+             var rx;
+             return (0, tx.jsxs)("tr", {
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L311` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L179) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L311)

```diff
-           children: or("studio:failedToLoadLeaderboard")
+           children: xx("studio:failedToLoadGames")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L314-L352` → after: `L182-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L182-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L182-L204) · [Before (L314-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L314-L352)

```diff
-           children: or("studio:leaderboardEmpty")
-         }), !oW && !Tr && !mW && (0, Cr.jsx)("div", {
-           className: "StudioLeaderboardTableScroll AnimFadeIn",
-           children: (0, Cr.jsx)(Dr.e, {
-             className: "StudioTable",
-             columns: [{
-               key: "position",
-               header: "#"
-             }, {
-               key: "game",
-               header: or("general:game")
-             }, {
-               key: "owner",
-               header: or("general:owner")
-             }, ...null === Jr ? [{
-               key: "category",
- ... (23 more removed lines; see GitHub link above)
+           children: xx("studio:noGamesYet")
+         }), !qx && !Dx && !gx && (0, tx.jsx)(Zx.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: xx("general:game")
+           }, {
+             key: "status",
+             header: xx("general:status")
+           }, {
+             key: "ccu",
+             header: xx("studio:metricCcu")
+           }, {
+             key: "favourites",
+             header: xx("general:favourites")
+           }],
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L354` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L206-L207) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L354)

```diff
-                 xr(rr.url)
+                 var xx;
+                 xx = Hx.schematicId, Ex((0, Rx.p)((0, ox.e)(xx)))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L356-L360` → after: `L209-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L209-L213) · [Before (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L356-L360)

```diff
-               children: [(0, Cr.jsx)(br, {
-                 position: rr.position
-               }), (0, Cr.jsx)("td", {
-                 children: (0, Cr.jsx)(Qr.f, {
-                   thumbnail: rr.thumbnail,
+               children: [(0, tx.jsx)("td", {
+                 children: (0, tx.jsx)(ax.e, {
+                   thumbnail: (0, tx.jsx)(hx.c, {
+                     game: Hx
+                   }),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L379` → after: `L217-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L217-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L217-L227) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L379)

```diff
-                 children: null !== rr.favourites ? (0, Rr.D)(rr.favourites) : "-"
+                 children: (0, tx.jsx)("span", {
+                   className: vx()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === Kx,
+                     StudioGameListStatusChipTakenDown: "takenDown" === Kx
+                   }),
+                   children: (0, Rx.d)(xx, Kx)
+                 })
+               }), (0, tx.jsx)("td", {
+                 children: (0, fx.L)(Hx.ccu)
+               }), (0, tx.jsx)("td", {
+                 children: (0, fx.L)(Hx.favourites)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L394` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L231) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L394)

```diff
-         })]
+         }), Vx && (0, tx.jsx)(Ax, {})]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L398` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L235) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L398)

```diff
-   7117: (rr, Wr, or) => {
+   7288: (xx, Ex, Hx) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L400-L401` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L237-L238) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L400-L401)

```diff
-       d: () => Zr,
-       f: () => Vr
+       c: () => Bx,
+       e: () => vx
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L403-L404` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L240-L241) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L403-L404)

```diff
-     var mr = or(1839),
-       xr = or(1425);
+     var Kx = Hx(1870),
+       rx = Hx(1482);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L429` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L266) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L429)

```diff
-         src: (0, mr.l)(Wr),
+         src: (0, Kx.k)(Ex),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L434` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L271) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L434)

```diff
-   8621: (rr, Wr, or) => {
+   7280: (xx, Ex, Hx) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L436` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L273) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L436)

```diff
-       e: () => mr
+       b: () => ox
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L438-L449` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L275-L276) · [Before (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L438-L449)

```diff
-     const mr = {
-       1: or(8630),
-       2: or(8636),
-       3: or(8638)
-     }
-   },
-   7112: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => dr
-     });
-     var mr = or(68),
-       xr = or(1247),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L451` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L278) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L451)

```diff
-       Zr = or(1425);
+       Bx = Hx(1482);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L477-L486` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/134.js#L304) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/134.js#L477-L486)

```diff
-   7099: () => {},
-   8630: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   8636: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   8638: rr => {
-     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   7267: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L4)

```diff
-   40486: (rr, Wr, or) => {
+   7273: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L6-L97` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L6) · [Before (L6-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L6-L97)

```diff
-       c: () => Ur,
-       d: () => Dr,
-       h: () => Er,
-       j: () => Kr,
-       k: () => Sr,
-       n: () => pr,
-       r: () => zr
-     });
-     var mr = or(37380),
-       xr = or(3976),
-       Vr = or(3978),
-       Zr = or(11231),
-       dr = or(1725),
-       Rr = or(40055),
-       gr = or(68),
-       Xr = or(79),
- ... (76 more removed lines; see GitHub link above)
+       c: () => hx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L99` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L8) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L99)

```diff
-     var mr = or(1247),
+     var Kx = Hx(1311),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L101-L107` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L10-L16) · [Before (L101-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L101-L107)

```diff
-       Vr = or(1644),
-       Zr = or(1743),
-       dr = or(4717),
-       Rr = or(773),
-       gr = or(4683),
-       Xr = or(5864),
-       nr = or(1425);
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
+       fx = Hx(799),
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L115` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L24) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L115)

```diff
-         Sr = (0, dr.f)(mr),
+         hx = (0, ox.g)(Kx),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L122` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L31) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L122)

```diff
-           className: xr()("SchematicImage", Xr.h, {
+           className: rx()("SchematicImage", Tx.f, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L131` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L40) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L131)

```diff
-           children: (0, nr.jsx)(Vr.e, {
+           children: (0, px.jsx)(vx.c, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L138-L140` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L47-L49) · [Before (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L138-L140)

```diff
-   37407: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => nr
+   8907: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => yx
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L142` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L51-L53) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L142)

```diff
-     var mr = or(1247),
+     Hx(7267);
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L144-L159` → after: `L55-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L55-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L55-L95) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L144-L159)

```diff
-       Vr = or(1776),
-       Zr = or(1767),
-       dr = or(2463),
-       Rr = or(2286),
-       gr = or(1425);
- 
-     function Xr(rr) {
-       return Array.isArray(rr) ? rr.map((rr => "object" === typeof rr && "style" in rr && rr.style ? {
-         ...rr,
-         style: {
-           ...rr.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : rr)) : rr
-     }
+       Bx = Hx(452),
+       ox = Hx(1273),
+       fx = Hx(444),
+       cx = Hx(1268),
+       Tx = Hx(1391),
+       px = Hx(1834),
+       hx = Hx(6033),
+       Px = Hx(1326),
+       Zx = Hx(7273),
+       jx = Hx(4559),
+       Yx = Hx(1772),
+       Sx = Hx(6458),
+       dx = Hx(7280),
+       Gx = Hx(1781),
+       ux = Hx(1845),
+       ax = Hx(6455),
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L164-L169` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L99) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L164-L169)

```diff
-         title: mr,
-         buttonText: nr,
-         onClick: Sr,
-         analyticsClick: Er,
-         touchPressOn: Br,
-         compact: Nr = !1
+         position: Ex
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L171-L173` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L101-L105) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L171-L173)

```diff
-       return (0, gr.jsxs)("div", {
-         className: xr()("ShopHyperOffer", {
-           Compact: Nr
+       const Hx = Ax.b[Ex];
+       return (0, Qx.jsxs)("td", {
+         className: vx()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Hx,
+           [`StudioLeaderboardTopPosition${Ex}`]: void 0 !== Hx
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L175-L192` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L107-L111) · [Before (L175-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L175-L192)

```diff
-         "data-pad-focusable": !0,
-         ...(0, Vr.getAnalyticsClickAttributes)(Er),
-         ...Br ? (0, Zr.f)(Sr, Br) : {
-           onClick: Sr
-         },
-         children: [(0, gr.jsx)(dr.b, {
-           className: "ShopHyperOfferLogo"
-         }), (0, gr.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, gr.jsx)(Rr.d, {
-             text: null !== (Wr = Xr(mr)) && void 0 !== Wr ? Wr : ""
-           })
-         }), !Nr && void 0 !== nr && (0, gr.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, gr.jsx)(Rr.d, {
-             text: null !== (or = Xr(nr)) && void 0 !== or ? or : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Hx && (0, Qx.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Hx,
+           alt: ""
+         }), Ex]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L207-L211` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L117) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L207-L211)

```diff
-         columns: Wr,
-         rows: or,
-         getRowKey: xr,
-         renderRow: dr,
-         className: Rr
+         discoverability: Ex
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L213-L224` → after: `L119-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L119-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L119-L130) · [Before (L213-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L213-L224)

```diff
-       return (0, Zr.jsxs)("table", {
-         className: Vr()("Table", Rr),
-         children: [(0, Zr.jsx)("thead", {
-           children: (0, Zr.jsx)("tr", {
-             children: Wr.map((rr => (0, Zr.jsx)("th", {
-               children: rr.header
-             }, rr.key)))
-           })
-         }), (0, Zr.jsx)("tbody", {
-           children: or.map(((rr, Wr) => (0, Zr.jsx)(mr.Fragment, {
-             children: dr(rr, Wr)
-           }, xr(rr))))
+       const {
+         playsPerDay: Hx,
+         avgPlaytimeMinutes: rx,
+         retention: vx
+       } = null === Ex ? gx : (0, hx.l)(Ex);
+       return (0, Qx.jsxs)(Kx.Fragment, {
+         children: [(0, Qx.jsx)("td", {
+           children: null !== Hx ? (0, hx.e)(Hx) : "-"
+         }), (0, Qx.jsx)("td", {
+           children: null !== rx ? (0, hx.f)(rx) : "-"
+         }), (0, Qx.jsx)("td", {
+           children: null !== vx ? (0, hx.h)(vx) : "-"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L446-L450` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L137) · [Before (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L446-L450)

```diff
-         waiting: Wr,
-         waitingFor: or,
-         startsAt: xr,
-         lead: Vr,
-         children: Zr
+         discoverability: Ex
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L452-L473` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L139-L141) · [Before (L452-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L452-L473)

```diff
-       const [Rr, gr] = (0, mr.useState)(null), [Xr, Sr] = (0, mr.useState)(null), {
-         top: Er
-       } = (0, dr.G)(Rr, Xr);
-       return (0, nr.jsx)("div", {
-         ref: Sr,
-         className: "LobbyStatusContainer",
-         style: null === Er ? void 0 : {
-           top: Er
-         },
-         children: (0, nr.jsxs)("div", {
-           ref: gr,
-           className: "LobbyStatus",
-           children: [(0, nr.jsx)(Br, {
-             waiting: Wr,
-             waitingFor: or,
-             startsAt: xr,
- ... (6 more removed lines; see GitHub link above)
+       return (0, Qx.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.engagementScore) ? (0, fx.L)(Math.round(Ex.engagementScore)) : "-"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L477-L483` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L145-L146) · [Before (L477-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L477-L483)

```diff
-     function Br(rr) {
-       let {
-         waiting: Wr,
-         waitingFor: or,
-         startsAt: mr,
-         lead: xr
-       } = rr;
+     function yx() {
+       var xx, Ex;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L486` → after: `L149-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L149-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L149-L250) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L486)

```diff
-       } = (0, Xr.v)(), dr = (0, Rr.i)(Wr ? 0 : mr);
+       } = (0, Tx.J)(), rx = (0, ux.useNavigatePreserveSearch)(), {
+         userContext: vx,
+         isUserContextUpdating: Ax
+       } = (0, Px.c)(), gx = (0, Rx.o)(), [yx, Ux] = (0, ax.s)(), kx = (Mx = yx.get(Dx), nx.some((xx => xx.scope === Mx)) ? Mx : Xx);
+       var Mx;
+       const Jx = function(xx) {
+           return Bx.X.includes(xx) ? xx : null
+         }(yx.get(Fx)),
+         ex = (0, ax.i)(yx.get(ax.e)),
+         [mx, Lx] = (0, Kx.useState)(null),
+         [Ox, Wx] = (0, Kx.useState)(!1);
+ 
+       function ix(xx) {
+         Ux((Ex => {
+           (0, ax.m)(Ex, Dx, xx.scope === Xx ? null : xx.scope), (0, ax.m)(Ex, Fx, xx.category), (0, ax.o)(Ex, xx.page)
+         }))
+ ... (86 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L488-L495` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L252-L257) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L488-L495)

```diff
-         className: "LobbyCountdown",
-         children: [void 0 !== xr && (0, nr.jsx)("span", {
-           className: "LobbyCountdownLead",
-           children: xr
-         }), Wr && (0, nr.jsx)("span", {
-           className: "LobbyCountdownLabel",
-           children: void 0 === or ? Zr("clientGameLobby:waiting") : Zr(1 === or ? "clientGameLobby:waitingFor_one" : "clientGameLobby:waitingFor_many", {
-             count: or
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, Qx.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, Qx.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Hx("studio:leaderboard")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L497-L505` → after: `L259-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L259-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L259-L268) · [Before (L497-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L497-L505)

```diff
-         }), !Wr && (0, nr.jsxs)(nr.Fragment, {
-           children: [(0, nr.jsx)("span", {
-             className: "LobbyCountdownLabel",
-             children: Zr("clientGameLobby:startingIn")
-           }), (0, nr.jsx)("span", {
-             className: Vr()("LobbyCountdownTime", {
-               Soon: dr < Sr
-             }),
-             children: (0, Rr.d)(dr)
+         }), (0, Qx.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!Cx && (0, Qx.jsx)("div", {
+             children: Hx("studio:leaderboardBanner")
+           }), Cx && (0, Qx.jsx)("div", {
+             children: Hx("studio:leaderboardDormantBanner")
+           }), (0, Qx.jsx)("div", {
+             children: Hx("studio:leaderboardMetricsBanner", {
+               days: qx
+             })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L507-L535` → after: `L270-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L270-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L270-L381) · [Before (L507-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L507-L535)

```diff
-         })]
-       })
-     }
- 
-     function Nr(rr) {
-       let {
-         count: Wr,
-         cap: or,
-         mine: mr,
-         style: xr,
-         label: Zr,
-         className: dr,
-         title: Rr
-       } = rr;
-       const {
-         t: gr
- ... (13 more removed lines; see GitHub link above)
+         }), zx && (0, Qx.jsx)("div", {
+           className: "StudioLeaderboardScopes",
+           children: nx.map((xx => (0, Qx.jsx)(Yx.ab, {
+             active: kx === xx.scope,
+             onClick: () => {
+               ix({
+                 scope: xx.scope,
+                 category: Jx,
+                 page: 1
+               })
+             },
+             children: Hx(xx.title)
+           }, xx.scope)))
+         }), (0, Qx.jsxs)("div", {
+           className: "StudioLeaderboardCategories",
+           children: [(0, Qx.jsx)(Yx.ab, {
+ ... (96 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L543` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L408-L409) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L543)

```diff
-         onPad: Wr
+         thumbnail: Ex,
+         name: Hx
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L545-L552` → after: `L411-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L411-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L411-L419) · [Before (L545-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L545-L552)

```diff
-       const {
-         t: or
-       } = (0, Xr.v)(), {
-         isTouchScreen: mr
-       } = (0, gr.s)(["isTouchScreen"]);
-       return (0, nr.jsx)("span", {
-         className: "LobbyTeamHint",
-         children: or(mr ? "clientGameLobby:teamHintTouch" : Wr ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       return (0, rx.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, rx.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: Ex
+         }), (0, rx.jsx)("span", {
+           className: "StudioTableGameName",
+           children: Hx
+         })]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L558-L559` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L425) · [Before (L558-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L558-L559)

```diff
-         count: Wr,
-         max: or
+         game: Ex
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L561-L571` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L427-L430) · [Before (L561-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L561-L571)

```diff
-       const {
-         t: mr
-       } = (0, Xr.v)();
-       return (0, nr.jsxs)("span", {
-         className: "LobbyPlayers",
-         children: [(0, nr.jsx)(Zr.e, {
-           name: "user-group"
-         }), mr("clientGameLobby:players", {
-           count: Wr,
-           max: or
-         })]
+       return (0, rx.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, Kx.k)(Ex),
+         alt: ""
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L575` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L434) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L575)

```diff
-   63940: (rr, Wr, or) => {
+   8785: (xx, Ex, Hx) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L577-L578` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L436) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L577-L578)

```diff
-       d: () => Zr,
-       e: () => Rr
+       b: () => Kx
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L580-L654` → after: `L438-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L438-L441) · [Before (L580-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L580-L654)

```diff
-     var mr = or(63943),
-       xr = or(44183),
-       Vr = or(25);
-     const Zr = "clientGame:mapVote";
-     class dr {
-       constructor(rr, Wr) {
-         this.Un = rr, this.api = Wr, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = rr => {
-           this.unsent = !0, this.set({
-             hidden: !0,
-             pending: rr
-           }), this.flush()
-         }, this.addMap = (rr, Wr) => {
-           this.api.sendMessageToServer(mr.g, {
- ... (59 more removed lines; see GitHub link above)
+     const Kx = {
+       1: Hx(8790),
+       2: Hx(8796),
+       3: Hx(8798)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L657` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L444) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L657)

```diff
-   63993: (rr, Wr, or) => {
+   7280: (xx, Ex, Hx) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L659` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L446) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L659)

```diff
-       d: () => SW
+       b: () => ox
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L661-L662` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L448-L449) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L661-L662)

```diff
-     var mr = or(68),
-       xr = or(1247),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L664-L1319` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L451) · [Before (L664-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L664-L1319)

```diff
-       Zr = or(63943),
-       dr = or(40486),
-       Rr = or(1644),
-       gr = or(37407),
-       Xr = or(2402),
-       nr = or(2391),
-       Sr = or(7106),
-       Er = or(3880),
-       Br = or(2289),
-       Nr = or(6278),
-       Ur = or(4869),
-       zr = or(1725),
-       Dr = or(1432),
-       pr = or(1443),
-       Kr = or(20),
-       Lr = or(2376),
- ... (640 more removed lines; see GitHub link above)
+       Bx = Hx(1482);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1330-L1453` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L461-L467) · [Before (L1330-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L1330-L1453)

```diff
-       return (0, nr.jsx)("div", {
-         className: xr()("MatchBoardColumn", dr),
-         style: or,
-         children: (0, nr.jsx)(Rr.e, {
-           className: xr()("MatchBoardTable", {
-             Team: void 0 !== or
-           }),
-           columns: Wr,
-           rows: mr,
-           getRowKey: Vr,
-           renderRow: Zr
-         })
-       })
-     }
- 
-     function Br(rr) {
- ... (108 more removed lines; see GitHub link above)
+       return (0, Bx.jsxs)("table", {
+         className: vx()("Table", fx),
+         children: [(0, Bx.jsx)("thead", {
+           children: (0, Bx.jsx)("tr", {
+             children: Ex.map((xx => (0, Bx.jsx)("th", {
+               children: xx.header
+             }, xx.key)))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1455-L1532` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L469-L472) · [Before (L1455-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L1455-L1532)

```diff
-         }), (0, Zr.jsxs)("div", {
-           className: "MatchDeathWho",
-           children: [or && (0, Zr.jsx)("div", {
-             className: "MatchDeathEyebrow SmallTextBold",
-             children: or
-           }), (0, Zr.jsx)("div", {
-             className: "MatchDeathName FullyFancyText",
-             children: dr
-           }), Rr && (0, Zr.jsx)("div", {
-             className: "MatchDeathDetail SmallTextBold",
-             children: Rr
-           })]
-         }), (0, Zr.jsx)(xr.e, {
-           secondsLeft: gr.secondsLeft,
-           totalSeconds: gr.totalSeconds,
-           done: gr.alive || gr.secondsLeft <= 0
- ... (62 more removed lines; see GitHub link above)
+         }), (0, Bx.jsx)("tbody", {
+           children: Hx.map(((xx, Ex) => (0, Bx.jsx)(Kx.Fragment, {
+             children: ox(xx, Ex)
+           }, rx(xx))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1654-L1670` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L477-L479) · [Before (L1654-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L1654-L1670)

```diff
-   64018: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => xr
-     });
-     var mr = or(68);
- 
-     function xr(rr) {
-       const [Wr, or] = (0, mr.useReducer)((rr => rr + 1), 0);
-       (0, mr.useEffect)((() => {
-         const Wr = rr - performance.now();
-         if (0 === rr || Wr <= 0) return;
-         const mr = window.setTimeout(or, Math.ceil(Wr));
-         return () => {
-           window.clearTimeout(mr)
-         }
-       }), [rr, Wr])
- ... (1 more removed lines; see GitHub link above)
+   7267: () => {},
+   8790: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1672-L1708` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L481-L482) · [Before (L1672-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L1672-L1708)

```diff
-   40055: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => xr,
-       h: () => Vr
-     });
-     var mr = or(68);
-     class xr {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(rr) {
-         if (rr !== this.value) {
-           this.value = rr;
-           for (const rr of this.listeners) rr()
-         }
-       }
- ... (21 more removed lines; see GitHub link above)
+   8796: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L1710-L1726` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/135.js#L484-L485) · [Before (L1710-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/135.js#L1710-L1726)

```diff
-   63943: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => dr,
-       g: () => Vr,
-       k: () => Zr,
-       o: () => mr,
-       q: () => xr
-     });
-     const mr = "lobbyMapVote";
- 
-     function xr(rr, Wr) {
-       const or = rr.reduce(((rr, Wr) => rr + Wr[5]), 0);
-       return 0 === or ? 0 === rr.length ? 0 : Math.round(100 / rr.length) : Math.round(rr[Wr][5] / or * 100)
-     }
-     const Vr = "lobbyMapAdd",
-       Zr = "lobbyMapAddShown",
- ... (1 more removed lines; see GitHub link above)
+   8798: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L4)

```diff
-   7131: (rr, Wr, or) => {
+   40687: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L6)

```diff
-       e: () => nr,
+       d: () => Yx,
+       g: () => dx,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L8` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L8)

```diff
-       k: () => Sr
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L10-L17` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L14-L29) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L10-L17)

```diff
-     or(7133);
-     var mr = or(1329),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(1618),
-       dr = (or(68), or(6137)),
-       Rr = or(1644),
-       gr = or(1425);
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+       cx = Hx(76),
+       Tx = Hx(89),
+       px = Hx(1482);
+ 
+     function hx() {
+       var xx;
+       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
+       })
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L21-L26` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L34) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L21-L26)

```diff
-         children: Wr,
-         label: or,
-         className: xr,
-         circleInfoText: dr,
-         disabled: Xr,
-         onLabelClick: nr
+         show: Hx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L28-L50` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L36-L44) · [Before (L28-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L28-L50)

```diff
-       const {
-         t: Sr
-       } = (0, mr.v)(), Er = (0, gr.jsxs)("div", {
-         className: Vr()("Label", {
-           ClickableLabel: void 0 !== nr
-         }),
-         onClick: nr,
-         children: [Sr(or), dr && (0, gr.jsx)(Rr.e, {
-           name: "circle-info"
-         })]
-       });
-       return (0, gr.jsxs)("div", {
-         className: Vr()("LabeledInput", {
-           [xr]: xr,
-           DisabledLabelInput: Xr
-         }),
- ... (7 more removed lines; see GitHub link above)
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
+         showing: Hx,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fx || void 0 === fx ? void 0 : fx.content
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L56-L58` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L56) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L56-L58)

```diff
-         checked: Wr,
-         setChecked: or,
-         disabled: mr = !1
+         placement: Ex = "bottom"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L60-L73` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L58-L64) · [Before (L60-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L60-L73)

```diff
-       return (0, gr.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": mr || void 0,
-         onClick: rr => {
-           mr || or(!Wr)
-         },
-         children: (0, gr.jsx)(dr.e, {
-           checked: Wr,
-           onChange: rr => {
-             or(rr.target.checked)
-           },
-           disabled: mr
-         })
+       const Hx = (0, cx.useRef)(null);
+       return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
+         ref: Hx,
+         id: `clientGameHud-${Ex}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L79-L81` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L74-L75) · [Before (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L79-L81)

```diff
-         checked: Wr,
-         setChecked: or,
-         disabled: mr
+         children: Ex,
+         placement: Hx = "bottom"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L84-L88` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L85-L87) · [Before (L84-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L84-L88)

```diff
-         className: Vr()("SwitchContainer", {
-           SwitchContainerDisabled: mr
-         }),
-         onClick: () => {
-           mr || or(!Wr)
+         className: "ClientGameTopCentre",
+         style: null === xx ? void 0 : {
+           "--top-hud-floor": `${xx}px`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L90-L96` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L89-L90) · [Before (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L90-L96)

```diff
-         children: (0, gr.jsx)(dr.e, {
-           className: "SwitchCheckbox",
-           checked: Wr,
-           onChange: rr => {
-             or(rr.target.checked)
-           },
-           disabled: !!mr
+         children: (0, px.jsx)(Yx, {
+           placement: "topCentre"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L101` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L95) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L101)

```diff
-   7139: (rr, Wr, or) => {
+   7273: (xx, Ex, Hx) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L105` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L99) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L105)

```diff
-     var mr = or(1247),
+     var Kx = Hx(1311),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L107-L110` → after: `L101-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L101-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L101-L107) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L107-L110)

```diff
-       Vr = or(6364),
-       Zr = or(1329),
-       dr = or(1425);
-     const Rr = [...Vr.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
+       fx = Hx(799),
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L113-L136` → after: `L110-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L110-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L110-L134) · [Before (L113-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L113-L136)

```diff
-       const {
-         disabled: Wr,
-         hideWrapper: or
-       } = rr, {
-         t: mr
-       } = (0, Zr.v)(), gr = rr.advancedMode ? Rr.map((Wr => [Wr, rr.callbacks[Wr]])) : Vr.m.map((Wr => [Wr, rr.callbacks[Wr]])), nr = (0, dr.jsx)("div", {
-         className: xr()("PluginsGrid", {
-           SectionBody: !or
-         }),
-         children: gr.map((rr => {
-           let [or, mr] = rr;
-           return (0, dr.jsx)(Xr, {
-             plugin: or,
-             callbacks: mr,
-             disabled: Wr
-           }, or)
- ... (8 more removed lines; see GitHub link above)
+       let {
+         game: Ex
+       } = xx;
+       const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
+         Px = void 0 !== hx.blurhash;
+       return (0, px.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
+           loaderType: "Secondary"
+         }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
+           className: rx()("SchematicImage", Tx.f, {
+             SchematicImageFadeIn: hx.fadeIn && !Px
+           }),
+           style: (0, Tx.d)(hx),
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L142-L147` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L165-L170) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L142-L147)

```diff
-         plugin: Wr,
-         callbacks: {
-           isEnabled: or,
-           YF: mr
-         },
-         disabled: Vr
+         title: rx,
+         buttonText: hx,
+         onClick: Px,
+         analyticsClick: Zx,
+         touchPressOn: jx,
+         compact: Yx = !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L149-L155` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L172-L175) · [Before (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L149-L155)

```diff
-       const {
-         t: Rr
-       } = (0, Zr.v)(), gr = or();
-       return (0, dr.jsxs)("div", {
-         className: xr()("PluginCard", {
-           PluginCardEnabled: gr,
-           PluginCardDisabledForm: Vr
+       return (0, Tx.jsxs)(Kx.b, {
+         level: 2,
+         className: vx()("ShopHyperOffer", {
+           Compact: Yx
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L158-L160` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L178-L180) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L158-L160)

```diff
-         "aria-disabled": Vr || void 0,
-         onClick: () => {
-           Vr || mr(!gr)
+         ...(0, Bx.getAnalyticsClickAttributes)(Zx),
+         ...jx ? (0, ox.f)(Px, jx) : {
+           onClick: Px
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L162-L166` → after: `L182-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L182-L192) · [Before (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L162-L166)

```diff
-         children: [(0, dr.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, dr.jsx)("img", {
-             src: `/textures/games/classic/customGames/${Wr}.png`,
-             alt: Wr
+         children: [(0, Tx.jsx)(fx.e, {
+           className: "ShopHyperOfferLogo"
+         }), (0, Tx.jsx)("div", {
+           className: "ShopHyperOfferTitle",
+           children: (0, Tx.jsx)(cx.c, {
+             text: null !== (Ex = px(rx)) && void 0 !== Ex ? Ex : ""
+           })
+         }), !Yx && void 0 !== hx && (0, Tx.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, Tx.jsx)(cx.c, {
+             text: null !== (Hx = px(hx)) && void 0 !== Hx ? Hx : ""
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L202` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L198) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L202)

```diff
-   7164: (rr, Wr, or) => {
+   7280: (xx, Ex, Hx) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L206` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L202-L203) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L206)

```diff
-     var mr = or(1247),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L208-L210` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L205) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L208-L210)

```diff
-       Vr = or(1329),
-       Zr = or(1644),
-       dr = or(1425);
+       Bx = Hx(1482);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L214-L215` → after: `L209-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L209-L213) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L214-L215)

```diff
-         textKey: Wr,
-         allowed: or
+         columns: Ex,
+         rows: Hx,
+         getRowKey: rx,
+         renderRow: ox,
+         className: fx
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L217-L225` → after: `L215-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L215-L226) · [Before (L217-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L217-L225)

```diff
-       const {
-         t: mr
-       } = (0, Vr.v)();
-       return (0, dr.jsxs)("li", {
-         className: xr()("PolicyListItem", or ? "Allowed" : "NotAllowed"),
-         children: [(0, dr.jsx)(Zr.e, {
-           name: or ? "check" : "x"
-         }), (0, dr.jsx)("span", {
-           children: mr(Wr)
+       return (0, Bx.jsxs)("table", {
+         className: vx()("Table", fx),
+         children: [(0, Bx.jsx)("thead", {
+           children: (0, Bx.jsx)("tr", {
+             children: Ex.map((xx => (0, Bx.jsx)("th", {
+               children: xx.header
+             }, xx.key)))
+           })
+         }), (0, Bx.jsx)("tbody", {
+           children: Hx.map(((xx, Ex) => (0, Bx.jsx)(Kx.Fragment, {
+             children: ox(xx, Ex)
+           }, rx(xx))))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L231-L244` → after: `L244-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L244-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L244-L304) · [Before (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L231-L244)

```diff
-       let {
-         allowed: Wr,
-         notAllowed: or
-       } = rr;
-       return (0, dr.jsxs)("ul", {
-         className: "PolicyList",
-         children: [Wr.map((rr => (0, dr.jsx)(Rr, {
-           textKey: rr,
-           allowed: !0
-         }, rr))), or.map((rr => (0, dr.jsx)(Rr, {
-           textKey: rr,
-           allowed: !1
-         }, rr)))]
-       })
+       return ox(xx, cx)
+     }
+ 
+     function Bx(xx) {
+       return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
+     }
+ 
+     function ox(xx, Ex) {
+       const [, Hx] = (0, Kx.useState)(null);
+       return (0, Kx.useEffect)((() => {
+         if (0 === xx) return;
+         const Kx = window.setInterval((() => {
+           const Kx = Ex(xx);
+           Hx((Ex => (null === Ex || void 0 === Ex ? void 0 : Ex.endsAt) === xx && Ex.value === Kx ? Ex : {
+             endsAt: xx,
+             value: Kx
+ ... (45 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L247` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L307) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L247)

```diff
-   7155: (rr, Wr, or) => {
+   40505: (xx, Ex, Hx) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L250` → after: `L310-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L310-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L310-L315) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L250)

```diff
-       d: () => Lr
+       e: () => vx,
+       h: () => hx,
+       k: () => ox,
+       l: () => fx,
+       o: () => Px,
+       r: () => cx
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L252-L264` → after: `L317-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L317-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L317-L340) · [Before (L252-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L252-L264)

```diff
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(79),
-       dr = or(3684),
-       Rr = or(1329),
-       gr = or(7131),
-       Xr = or(1644),
-       nr = or(1613),
-       Sr = or(1733),
-       Er = or(6318),
-       Br = or(7164),
-       Nr = or(1425);
+     var Kx = Hx(30),
+       rx = Hx(1646);
+     const vx = "clientGameKillfeedChanged";
+     let Bx = null;
+ 
+     function ox() {
+       return (0, rx.e)() ? null : Bx
+     }
+ 
+     function fx() {
+       Kx.l.ap(vx)
+     }
+ 
+     function cx(xx) {
+       return Bx = xx, fx(), () => {
+         Bx === xx && (Bx = null, fx())
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L267-L269` → after: `L343-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L343-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L343-L375) · [Before (L267-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L267-L269)

```diff
-       return (0, Zr.createPortal)((0, Nr.jsx)(nr.c, {
-         ...rr
-       }), document.body)
+       return px = xx, Kx.l.ap(Tx), () => {
+         px === xx && (px = null, Kx.l.ap(Tx))
+       }
+     }
+   },
+   64202: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       g: () => Bx
+     });
+     var Kx = Hx(30),
+       rx = Hx(1724);
+     class vx {
+       constructor(xx, Ex) {
+         this.sliceEvent = xx, this.slices = Ex, this.seq = 0
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L271-L272` → after: `L377-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L377-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L377-L385) · [Before (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L271-L272)

```diff
-     const zr = dr.D.map((rr => `worldBuilder:publishingPolicy_${rr}`)),
-       Dr = Object.keys(dr.E).map((rr => `worldBuilder:publishingPolicy_${rr}`));
+   },
+   64231: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(40687),
+       Bx = Hx(1482);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L276` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L389-L391) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L276)

```diff
-         onScrolledToEnd: Wr
+         place: Ex,
+         hidden: Hx = !1,
+         children: Kx
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L278-L287` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L393-L395) · [Before (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L278-L287)

```diff
-       const or = (0, mr.useRef)(null),
-         {
-           after: xr
-         } = (0, Er.g)(or, "y");
-       return (0, mr.useEffect)((() => {
-         xr || null === Wr || void 0 === Wr || Wr()
-       }), [xr, Wr]), (0, Nr.jsx)("div", {
-         ref: or,
-         className: Vr()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: xr
+       return "OverHotbar" !== Ex ? (0, Bx.jsx)("div", {
+         className: rx()("ClientGameCentreSlot", Ex, {
+           Hidden: Hx
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L289-L293` → after: `L397-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L397-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L397-L404) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L289-L293)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, Nr.jsx)(Br.b, {
-           allowed: zr,
-           notAllowed: Dr
+         children: Kx
+       }) : (0, Bx.jsx)(vx.g, {
+         children: (0, Bx.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, Bx.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: Kx
+           })
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L300` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L419-L420) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L300)

```diff
-         onAnswer: Wr
+         status: Ex,
+         cards: Hx
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L302-L368` → after: `L422-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L422-L424) · [Before (L302-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L302-L368)

```diff
-       const [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(!1), dr = (0, mr.useCallback)((() => {
-         Zr(!0)
-       }), []);
-       return (0, Nr.jsx)(Ur, {
-         close: () => {
-           Wr(!1)
-         },
-         disableExitButton: !0,
-         body: (0, Nr.jsxs)(nr.j, {
-           className: "PublishingPolicyPopup",
-           title: "worldBuilder:publishingPolicy",
-           padStartsOn: "content",
-           confirm: {
-             text: "worldBuilder:publishAsGame",
-             disabled: !or,
-             onClick: () => {
- ... (51 more removed lines; see GitHub link above)
+       const Bx = (0, Kx.m)("localPlayerAlive");
+       return (0, rx.j)() ? null : (0, vx.jsxs)(vx.Fragment, {
+         children: [Ex, Bx && Hx]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L372` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L428) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L372)

```diff
-   7127: (rr, Wr, or) => {
+   64216: (xx, Ex, Hx) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L375-L377` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L432-L433) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L375-L377)

```diff
-       c: () => XW,
-       f: () => gW,
-       j: () => SW
+       l: () => Zx,
+       p: () => Sx
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L379-L388` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L435-L436) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L379-L388)

```diff
-     var mr = or(68),
-       xr = or(1604),
-       Vr = or(1733),
-       Zr = or(2016),
-       dr = or(1329),
-       Rr = or(1743),
-       gr = or(1618),
-       Xr = or(1644),
-       nr = or(400),
-       Sr = or(1247),
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L390-L396` → after: `L438-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L438-L445) · [Before (L390-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L390-L396)

```diff
-       Br = or(412),
-       Nr = or(6364),
-       Ur = or(727),
-       zr = or(7131),
-       Dr = or(5452),
-       pr = or(7139),
-       Kr = or(1425);
+       Bx = Hx(1700),
+       ox = Hx(1475),
+       fx = Hx(37679),
+       cx = Hx(40722),
+       Tx = Hx(25),
+       px = Hx(1391),
+       hx = Hx(1482);
+     const Px = 10;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L400-L402` → after: `L449-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L449-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L449-L452) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L400-L402)

```diff
-         icon: Wr,
-         title: or,
-         disabled: mr,
+         waiting: Ex,
+         waitingFor: Hx,
+         startsAt: rx,
+         lead: vx,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L405-L425` → after: `L455-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L455-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L455-L476) · [Before (L405-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L405-L425)

```diff
-       return (0, Kr.jsxs)("div", {
-         className: Er()("ManageCard", {
-           ManageCardDisabled: mr
-         }),
-         children: [(0, Kr.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, Kr.jsx)("div", {
-             className: "ManageCardIcon",
-             children: (0, Kr.jsx)(Xr.e, {
-               name: Wr
-             })
-           }), (0, Kr.jsx)("div", {
-             children: (0, Kr.jsx)("h2", {
-               className: "ManageCardTitle",
-               children: or
-             })
- ... (5 more removed lines; see GitHub link above)
+       const [cx, Tx] = (0, Kx.useState)(null), [px, Px] = (0, Kx.useState)(null), {
+         top: Zx
+       } = (0, fx.B)(cx, px);
+       return (0, hx.jsx)("div", {
+         ref: Px,
+         className: "LobbyStatusContainer",
+         style: null === Zx ? void 0 : {
+           top: Zx
+         },
+         children: (0, hx.jsxs)("div", {
+           ref: Tx,
+           className: "LobbyStatus",
+           children: [(0, hx.jsx)(jx, {
+             waiting: Ex,
+             waitingFor: Hx,
+             startsAt: rx,
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L478) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L427)

```diff
-         })]
+         })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L433-L435` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L484-L487) · [Before (L433-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L433-L435)

```diff
-         label: Wr,
-         caption: or,
-         children: mr
+         waiting: Ex,
+         waitingFor: Hx,
+         startsAt: Kx,
+         lead: rx
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L437-L443` → after: `L489-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L489-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L489-L497) · [Before (L437-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L437-L443)

```diff
-       return (0, Kr.jsxs)("div", {
-         className: "ManageStackedField",
-         children: [(0, Kr.jsx)("div", {
-           className: "ManageStackedFieldLabel",
-           children: Wr
-         }), mr, or && (0, Kr.jsx)("div", {
-           className: "ManageStackedFieldCaption",
+       const {
+         t: Bx
+       } = (0, px.J)(), fx = (0, cx.i)(Ex ? 0 : Kx);
+       return (0, hx.jsxs)(ox.b, {
+         level: 3,
+         surface: "hud",
+         className: "LobbyCountdown",
+         children: [void 0 !== rx && (0, hx.jsx)("span", {
+           className: "LobbyCountdownLead",
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L452-L454` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L525-L526) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L452-L454)

```diff
-         caption: or,
-         disabled: mr,
-         children: xr
+         className: ox,
+         title: fx
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L456-L458` → after: `L528-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L528-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L528-L534) · [Before (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L456-L458)

```diff
-       return (0, Kr.jsxs)("div", {
-         className: Er()("ManageField", {
-           ManageFieldDisabled: mr
+       const {
+         t: cx
+       } = (0, px.J)();
+       return (0, hx.jsxs)("span", {
+         className: vx()("LobbyPad", ox, {
+           Mine: Kx,
+           Full: Ex >= Hx
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L460-L471` → after: `L536-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L536-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L536-L543) · [Before (L460-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L460-L471)

```diff
-         children: [(0, Kr.jsxs)("div", {
-           className: "ManageFieldText",
-           children: [(0, Kr.jsx)("div", {
-             className: "ManageFieldLabel",
-             children: Wr
-           }), (0, Kr.jsx)("div", {
-             className: "ManageFieldCaption",
-             children: or
-           })]
-         }), (0, Kr.jsx)("div", {
-           className: "ManageFieldControl",
-           children: xr
+         style: rx,
+         title: fx,
+         children: [Bx, (0, hx.jsx)("span", {
+           className: "LobbyPadCount",
+           children: cx("clientGameLobby:teamCount", {
+             count: Ex,
+             cap: Hx
+           })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L479-L482` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L550) · [Before (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L479-L482)

```diff
-         schematicData: mr,
-         updateSchematicData: xr,
-         publishFormEnabled: Vr,
-         formEnabled: Zr
+         onPad: Ex
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L486-L653` → after: `L554-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L554-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L554-L577) · [Before (L486-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L486-L653)

```diff
-       } = (0, dr.v)(), gr = !Vr, Xr = {
-         tpRequests: {
-           isEnabled: () => !mr.disableTpRequests,
-           YF: rr => xr("disableTpRequests", !rr)
-         },
-         spawnProtection: {
-           isEnabled: () => !mr.disableSpawnProtection,
-           YF: rr => xr("disableSpawnProtection", !rr)
-         },
-         spawnReset: {
-           isEnabled: () => !!mr.enableSpawnReset,
-           YF: rr => xr("enableSpawnReset", rr)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!mr.enableSmpMarketplace,
-           YF: rr => xr("enableSmpMarketplace", rr)
- ... (152 more removed lines; see GitHub link above)
+       } = (0, px.J)(), {
+         isTouchScreen: Kx
+       } = (0, Tx.j)(["isTouchScreen"]);
+       return (0, hx.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: Hx(Kx ? "clientGameLobby:teamHintTouch" : Ex ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       })
+     }
+ 
+     function dx(xx) {
+       let {
+         count: Ex,
+         max: Hx
+       } = xx;
+       const {
+         t: Kx
+ ... (8 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L657-L680` → after: `L581-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L581-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L581-L631) · [Before (L657-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L657-L680)

```diff
-     var ar = or(7147),
-       Cr = or(1878),
-       Ar = or(1793),
-       fr = or(2635),
-       wr = or(1267),
-       Or = or(7106),
-       kr = or(7172),
-       hr = or(1737),
-       cr = or(7167),
-       br = or(7164);
-     const Gr = 50,
-       tr = .3;
-     async function er(rr) {
-       const Wr = await
-       function(rr) {
-         return new Promise(((Wr, or) => {
- ... (8 more removed lines; see GitHub link above)
+   },
+   64180: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Bx,
+       g: () => fx
+     });
+     var Kx = Hx(64186),
+       rx = Hx(44395),
+       vx = Hx(30);
+     const Bx = "clientGame:mapVote";
+     class ox {
+       constructor(xx, Ex) {
+         this.ap = xx, this.api = Ex, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = xx => {
+ ... (35 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L705-L706` → after: `L663-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L663-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L663-L700) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L705-L706)

```diff
-     class Ir extends Error {}
-     class vr extends Error {}
+   },
+   64218: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => PE
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(64186),
+       ox = Hx(40687),
+       fx = Hx(1700),
+       cx = Hx(37489),
+       Tx = Hx(2511),
+       px = Hx(2504),
+       hx = Hx(7273),
+       Px = Hx(1475),
+ ... (22 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L710-L715` → after: `L704-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L704-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L704-L725) · [Before (L710-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L710-L715)

```diff
-       let {
-         schematicId: or,
-         hasReadUploadPolicy: xr,
-         onPolicyValidationError: Rr,
-         onThumbnailReady: gr
-       } = rr;
+       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wx;
+       return null !== (Ex = (0, nx.b)(Hx, xx)) && void 0 !== Ex ? Ex : null
+     }
+     var Fx = Hx(44395),
+       Xx = Hx(2087),
+       qx = Hx(4416);
+     var gx = Hx(3992),
+       Vx = Hx(2437),
+       Ix = Hx(1595),
+       lx = Hx(1452),
+       yx = Hx(4353),
+       Ux = Hx(1482);
+     const kx = 1e4,
+       Mx = 6e4;
+     let Jx = null;
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L718-L724` → after: `L728-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L728-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L728-L760) · [Before (L718-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L718-L724)

```diff
-       } = (0, dr.v)(), [Br, Nr] = (0, mr.useState)(null), [Ur, zr] = (0, mr.useState)(""), [Dr, pr] = (0, mr.useState)(""), [Lr, lr] = (0, mr.useState)(!0), [Qr, Fr] = (0, mr.useState)(!1), ar = (0, mr.useRef)(!1), [Cr, Ar] = (0, mr.useState)(null), [fr, wr] = (0, mr.useState)(!1 … [truncated]
-         getRootProps: br,
-         getInputProps: Gr,
-         isDragActive: tr
-       } = (0, kr.e)({
-         accept: {
-           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+       } = (0, tx.J)(), [ox, fx] = (0, Kx.useState)(!1), [cx, Tx] = (0, Kx.useState)(!1), px = rx && "open" === (null === xx || void 0 === xx ? void 0 : xx[0]) ? xx[1] : null, hx = rx && "pending" === (null === xx || void 0 === xx ? void 0 : xx[0]);
+       (0, Kx.useEffect)((() => {
+         if (!rx) return;
+         Ex.showAddMap(!0);
+         const xx = setInterval((() => {
+           Ex.showAddMap(!0)
+         }), kx);
+         return () => {
+           clearInterval(xx), Ex.showAddMap(!1)
+         }
+       }), [rx, Ex]), (0, Kx.useEffect)((() => {
+         if (!cx) return;
+         const xx = setTimeout((() => {
+           Tx(!1)
+         }), Fx.c);
+         return () => {
+ ... (17 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L726-L739` → after: `L762-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L762-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L762-L765) · [Before (L726-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L726-L739)

```diff
-         multiple: !1,
-         onDrop: async rr => {
-           if (0 === rr.length) return;
-           const Wr = rr[0],
-             or = ++cr.current;
-           Ar(null), wr(!1), Nr(null), zr(Wr.name);
-           try {
-             const rr = await er(Wr);
-             if (or !== cr.current) return;
-             Nr(rr), wr(rr.heavilyCompressed)
-           } catch (mr) {
-             if (or !== cr.current) return;
-             Ar(Sr(mr instanceof Ir ? "thumbnail:portraitImagesNotAllowed" : mr instanceof vr ? "thumbnail:couldNotCompressImage" : "thumbnail:failedToUploadImage"))
-           }
+         pressBack: () => {
+           (0, Xx.i)({
+             id: "map_vote.add_map_back"
+           }), fx(!1)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L741-L742` → after: `L767-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L767-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L767-L805) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L741-L742)

```diff
-         useFsAccessApi: !1
-       }), Mr = Ur.length <= 30 ? Ur : `${Ur.slice(0,27)}...`, Jr = null !== (Wr = null === Br || void 0 === Br ? void 0 : Br.base64Jpg) && void 0 !== Wr ? Wr : null, qr = Dr.trim(), Hr = qr.length >= nr.i && qr.length <= nr.e, ur = Or && !Br && !Cr, Tr = Or && !Hr;
+         buy: xx => {
+           const [Kx, rx, ox] = xx;
+           (0, Xx.i)({
+             id: "map_vote.add_map_pick",
+             value: Kx
+           });
+           const cx = function() {
+             var xx, Ex;
+             const Hx = null !== (xx = null === (Ex = yx.premiumCurrencyWalletStore.getState().data) || void 0 === Ex ? void 0 : Ex.balance) && void 0 !== xx ? xx : null,
+               Kx = ex();
+             if (null === Hx || null === Kx) return null;
+             return Hx < Kx ? "short" : "decline"
+           }();
+           (async function(xx, Ex, Hx) {
+             const Kx = Dx(xx);
+             return null === Kx ? null : await (0, qx.j)(Ex, Hx, Kx.price, `inGameItem:${xx}`) ? Kx.price : null
+ ... (23 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L744-L834` → after: `L807-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L807-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L807-L812) · [Before (L744-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L744-L834)

```diff
-         className: "ThumbnailUploadContainer",
-         children: [(0, Kr.jsxs)("div", {
-           ...br({
-             className: Er()("ThumbnailUploadDropzone", {
-               ActiveDrag: tr,
-               ValidationError: ur
-             })
-           }),
-           children: [(0, Kr.jsx)("input", {
-             ...Gr()
-           }), !tr && Jr ? (0, Kr.jsxs)(Kr.Fragment, {
-             children: [(0, Kr.jsxs)("div", {
-               className: "ThumbnailAspectPreviews",
-               children: [(0, Kr.jsxs)("div", {
-                 className: "ThumbnailAspectPreview",
-                 children: [(0, Kr.jsx)("div", {
- ... (75 more removed lines; see GitHub link above)
+         className: "MapAddConfirmCard",
+         children: [(0, Ux.jsx)("img", {
+           alt: "",
+           src: Hx
+         }), (0, Ux.jsx)("div", {
+           className: "MapAddConfirmName",
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L836-L851` → after: `L814-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L814-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L814-L816) · [Before (L836-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L836-L851)

```diff
-         }), (0, Kr.jsx)(Vr.n, {
-           disabled: Qr,
-           className: "ThumbnailUploadButton",
-           onClick: async () => {
-             if (hr(!0), !ar.current && Br && Hr && xr) {
-               ar.current = !0, Fr(!0), Ar(null);
-               try {
-                 await gr(Br.base64Jpg, qr, Lr ? or : null)
-               } catch (rr) {
-                 Ar(rr.errorMessageForUser ? Sr(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Sr("thumbnail:failedToUploadImage"))
-               } finally {
-                 ar.current = !1, Fr(!1)
-               }
-             } else xr || Rr()
-           },
-           children: Sr(Qr ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
+         }), (0, Ux.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: Kx("mapPick:confirmText")
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L859-L862` → after: `L823-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L823-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L823-L835) · [Before (L859-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L859-L862)

```diff
-         schematicId: Wr,
-         ownedThumbnailCount: or,
-         onClose: xr,
-         onThumbnailReady: Vr
+         price: Ex
+       } = xx;
+       return (0, Ux.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, Ux.jsx)(gx.f, {}), Ex]
+       })
+     }
+ 
+     function Wx(xx) {
+       let {
+         adding: Ex,
+         price: Hx,
+         onOpen: Kx
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L866-L958` → after: `L839-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L839-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L839-L848) · [Before (L866-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L866-L958)

```diff
-       } = (0, dr.v)(), {
-         userContext: gr
-       } = (0, wr.d)(), [Sr, Br] = (0, mr.useState)(!1), [Nr, Ur] = (0, mr.useState)(!1), [zr, Dr] = (0, mr.useState)(!1), pr = (0, mr.useRef)(), {
-         loading: Lr,
-         eligibility: lr
-       } = (0, cr.d)(), Qr = (0, cr.h)();
-       (0, mr.useEffect)((() => () => {
-         clearTimeout(pr.current)
-       }), []);
-       const Fr = [];
-       gr.isLoggedIn() || Fr.push(Zr("thumbnail:mustBeLoggedInToUpload")), or >= nr.I && Fr.push(Zr("thumbnail:thumbnailLimitReachedPleaseDelete", {
-         max: nr.I
-       }));
-       const ar = null === lr || void 0 === lr ? void 0 : lr.thumbnailUploadWait;
-       if (ar && Fr.push(Qr("accountAge" === ar.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", ar.until)), !Sr && Fr.length > 0) return (0, Kr.jsxs)("div", {
-         className: "ThumbnailUploaderInner",
- ... (77 more removed lines; see GitHub link above)
+       } = (0, tx.J)();
+       return (0, Ux.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: Ex,
+         ...(0, Ax.f)(Kx, "pointerup"),
+         children: [(0, Ux.jsx)(fx.c, {
+           name: "plus"
+         }), rx(Ex ? "mapPick:adding" : "mapPick:addMapShort"), !Ex && (0, Ux.jsx)(Ox, {
+           price: Hx
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L965-L967` → after: `L855-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L855-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L855-L858) · [Before (L965-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L965-L967)

```diff
-         imageUrl: Wr,
-         thumbnailName: or,
-         onClose: mr
+         maps: Ex,
+         imageDir: Hx,
+         onPick: Kx,
+         onBack: rx
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L971` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L862) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L971)

```diff
-       } = (0, dr.v)();
+       } = (0, tx.J)();
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L973-L985` → after: `L864-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L864-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L864-L876) · [Before (L973-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L973-L985)

```diff
-         className: "ThumbnailDeleteConfirm",
-         children: [(0, Kr.jsx)("div", {
-           className: "ThumbnailDeleteConfirmTitle",
-           children: xr("thumbnail:deleteThumbnail")
-         }), (0, Kr.jsxs)("div", {
-           className: "ThumbnailDeleteConfirmImageContainer",
-           children: [null !== Wr && (0, Kr.jsx)("img", {
-             className: "ThumbnailDeleteConfirmImage",
-             src: Wr,
-             alt: or
-           }), (0, Kr.jsx)("div", {
-             className: "ThumbnailGridItemLabel",
-             children: or
+         className: "MapAddPicker",
+         children: [(0, Ux.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, Ux.jsx)("span", {
+             className: "MapVoteTitle",
+             children: vx("mapPick:pickTitle")
+           }), (0, Ux.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Ax.f)(rx, "pointerup"),
+             children: [(0, Ux.jsx)(fx.c, {
+               name: "arrow-left"
+             }), vx("mapPick:back")]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L988-L1002` → after: `L879-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L879-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L879-L889) · [Before (L988-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L988-L1002)

```diff
-           className: "ThumbnailDeleteConfirmSubtitle",
-           children: xr("thumbnail:deleteThumbnailConfirmation")
-         }), (0, Kr.jsxs)("div", {
-           className: "ThumbnailDeleteConfirmButtons",
-           children: [(0, Kr.jsxs)(Vr.T, {
-             className: "ThumbnailDeleteConfirmButton",
-             onClick: () => mr(!0),
-             children: [(0, Kr.jsx)(Xr.e, {
-               name: "trash-can"
-             }), " ", xr("general:delete")]
-           }), (0, Kr.jsx)(Vr.g, {
-             className: "ThumbnailDeleteConfirmButton",
-             onClick: () => mr(!1),
-             children: xr("general:cancel")
-           })]
+           className: "MapAddPickerMaps",
+           children: Ex.map((xx => {
+             const [Ex, rx, vx] = xx;
+             return (0, Ux.jsx)(zx, {
+               name: rx,
+               src: `/textures/games/${Hx}/${vx}`,
+               onPick: () => {
+                 Kx(xx)
+               }
+             }, Ex)
+           }))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1048-L1050` → after: `L896-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L896-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L896-L898) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1048-L1050)

```diff
-         rejectedThumbnails: Wr,
-         isAcknowledging: or,
-         onAcknowledge: mr
+         name: Ex,
+         src: Hx,
+         onPick: rx
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1052-L1066` → after: `L900-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L900-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L900-L919) · [Before (L1052-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1052-L1066)

```diff
-       const {
-         t: xr
-       } = (0, dr.v)();
-       return (0, Kr.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, Kr.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: xr("thumbnail:rejectedByModerators")
-         }), Wr.map((rr => (0, Kr.jsx)(yr, {
-           rejected: rr
-         }, rr.thumbnail.id))), (0, Kr.jsx)(Vr.n, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: mr,
-           disabled: or,
-           children: or ? (0, Kr.jsx)(Rr.d, {}) : xr("thumbnail:gotIt")
+       const [vx, Bx] = (0, Kx.useState)(!1);
+       return (0, Ux.jsxs)(Px.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Ax.f)(rx, "pointerup"),
+         children: [(0, Ux.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !vx && (0, Ux.jsx)("img", {
+             alt: "",
+             src: Hx,
+             onError: () => {
+               Bx(!0)
+             }
+ ... (4 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1074-L1077` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L927) · [Before (L1074-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1074-L1077)

```diff
-         rejected: {
-           thumbnail: or,
-           rejection: mr
-         }
+         addedBy: Hx
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1081-L1117` → after: `L931-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L931-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L931-L940) · [Before (L1081-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1081-L1117)

```diff
-       } = (0, dr.v)(), Vr = null !== (Wr = (0, ur.d)(Yr, mr.policyId)) && void 0 !== Wr ? Wr : Yr["custom-game-bad-thumbnail"], Zr = new Date(mr.at).toLocaleDateString();
-       return (0, Kr.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, Kr.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== or.preview && (0, Kr.jsx)("img", {
-             src: or.preview,
-             alt: or.name
-           }), null === or.preview && (0, Kr.jsx)(Xr.e, {
-             name: "image-slash"
-           })]
-         }), (0, Kr.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
-           children: [(0, Kr.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: or.name
- ... (21 more removed lines; see GitHub link above)
+       } = (0, tx.J)(), rx = null === (Ex = (0, Rx.m)("players").byId[Hx]) || void 0 === Ex ? void 0 : Ex.name, vx = rx ? Kx("mapPick:addedBy", {
+         player: (0, lx.f)(rx, Vx.gameBridge.latest("hiddenPlayerNames"))
+       }) : Kx("mapPick:addedTag");
+       return (0, Ux.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, Ux.jsx)(fx.c, {
+           name: "plus"
+         }), (0, Ux.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: vx
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1121-L1125` → after: `L944-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L944-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L944-L957) · [Before (L1121-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1121-L1125)

```diff
-     var ir = or(1343);
- 
-     function Pr(rr) {
-       return null !== rr.preview ? rr.preview : rr.approved ? `${ir.clientSideServerUrls.s3Url}/${(0,Cr.g)(rr.id)}` : null
-     }
+     var Cx = Hx(4149),
+       sx = Hx(2580),
+       xE = Hx(5866),
+       EE = Hx(1319),
+       HE = Hx(30);
+     const KE = 4,
+       rE = 1e3,
+       vE = [".LobbyStatus"],
+       BE = [...vE, ".ChatIconWrapper", ".ChatInputWrapper"],
+       oE = [...BE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       fE = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
+       cE = [...fE, ".HotBarContainer.Touch .TouchInventoryKey"];
+     const TE = "mapVoteStrip",
+       pE = 8;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1127-L1132` → after: `L959-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L959-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L959-L961) · [Before (L1127-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1127-L1132)

```diff
-     function jr(rr) {
-       return null !== rr.pendingKey ? {
-         pendingKey: rr.pendingKey
-       } : {
-         thumbnailId: rr.id
-       }
+     function hE() {
+       const xx = (0, Gx.n)();
+       return 1 === xx.length && xx[0] === TE && ((0, Gx.o)(TE), !0)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1136` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L965) · [Before (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1136)

```diff
-       var Wr, or;
+       var Ex, Hx, rx, hx, Zx;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1138-L1141` → after: `L967-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L967-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L967-L973) · [Before (L1138-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1138-L1141)

```diff
-         schematicData: Zr,
-         updateSchematicData: gr,
-         publishFormEnabled: nr,
-         onClose: Sr
+         maps: Gx,
+         myVoteWeight: Rx,
+         votes: nx,
+         imageDir: wx,
+         mutationLabel: Dx,
+         className: Fx,
+         mapAdd: qx
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1145-L1174` → after: `L977-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L977-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L977-L1063) · [Before (L1145-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1145-L1174)

```diff
-       } = (0, dr.v)(), {
-         userContext: Nr,
-         isUserContextUpdating: Ur
-       } = (0, wr.d)(), zr = (0, fr.d)(), [Dr, pr] = (0, mr.useState)([]), [Lr, lr] = (0, mr.useState)([]), [Qr, Fr] = (0, mr.useState)(!0), [ar, Cr] = (0, mr.useState)(!1), [kr, hr] = (0, mr.useState)(null !== (Wr = Zr.customThumbnailId) && void 0 !== Wr ? Wr : null), [cr, br] =  … [truncated]
- 
-       function Jr(rr, Wr) {
-         vr.current && (clearTimeout(vr.current), vr.current = null), br(rr), null !== rr && Wr && (vr.current = setTimeout((() => {
-           br(null), vr.current = null
-         }), 5e3))
-       }(0, mr.useEffect)((() => () => {
-         clearTimeout(Ir.current), clearTimeout(vr.current)
-       }), []);
-       const ur = (0, mr.useCallback)((() => {
-         Fr(!0), Ar.e.getOwnedThumbnails(Nr).then((rr => {
-           const Wr = [],
-             or = [];
- ... (14 more removed lines; see GitHub link above)
+       } = (0, tx.J)(), Vx = Rx > 1, lx = (0, Tx.f)(), yx = !Vx && lx, [kx, Lx] = (0, Kx.useState)(null), Ox = (0, dx.j)(bx.c, nx.getView()), {
+         isTouchScreen: zx,
+         openInGameMenuName: Nx,
+         openEverythingMenuName: pE,
+         loadingOverlayVisible: PE
+       } = (0, ax.j)(["isTouchScreen", "openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), jE = function(xx, Ex) {
+         const [Hx, rx] = (0, Kx.useState)(null);
+         return (0, Kx.useLayoutEffect)((() => {
+           if (!xx) return;
+           const Hx = () => {
+             const Hx = xx.getBoundingClientRect(),
+               Kx = xx => [...document.querySelectorAll(xx.join(","))].flatMap((xx => {
+                 const Ex = xx.getBoundingClientRect(),
+                   Kx = (Ex.left + Ex.right) / 2,
+                   rx = (0, sx.c)(xx) && !xx.closest(".HudPreviewStage");
+                 return Ex.width > 0 && Ex.height > 0 && Kx > Hx.left && Kx < Hx.right && rx ? [Ex] : []
+ ... (71 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1176-L1222` → after: `L1065-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1065-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1065-L1091) · [Before (L1176-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1176-L1222)

```diff
-       async function Tr(rr, Wr, or) {
-         return Ar.e.uploadSchematicThumbnail(Nr, rr, Wr, or).then((() => {
-           Jr({
-             text: Br("thumbnail:uploadedAwaitingModeration"),
-             type: "success"
-           }, !0), ur()
-         }))
-       }
- 
-       function Yr() {
-         tr.current = Date.now(), Ir.current = null;
-         const rr = er.current;
-         er.current = null, Jr({
-           text: Br("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), Ar.e.setSchematicThumbnail(Nr, Zr.schematicId, rr).then((() => {
- ... (31 more removed lines; see GitHub link above)
+       const bE = null !== (Ex = null !== (Hx = Ox.pending) && void 0 !== Hx ? Hx : null === (rx = Gx.find((xx => xx[6]))) || void 0 === rx ? void 0 : rx[0]) && void 0 !== Ex ? Ex : null,
+         QE = null !== (hx = null === (Zx = Gx.find((xx => xx[0] === bE))) || void 0 === Zx ? void 0 : Zx[1]) && void 0 !== hx ? hx : null;
+       return PE ? null : Ox.hidden ? (0, Ux.jsx)(ox.g, {
+         children: (0, Ux.jsxs)(Px.b, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, Ax.f)((() => {
+             nx.setHidden(!1)
+           }), "pointerup"),
+           children: [(0, Ux.jsx)("span", {
+             className: "MapVoteChipLabel",
+             children: gx("clientGameLobby:mapVote")
+ ... (11 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1224-L1350` → after: `L1093-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1093-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1093-L1122) · [Before (L1224-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1224-L1350)

```diff
-         }), (0, Kr.jsxs)("div", {
-           className: "SectionBody",
-           children: [Lr.length > 0 && (0, Kr.jsx)(sr, {
-             rejectedThumbnails: Lr,
-             isAcknowledging: ar,
-             onAcknowledge: async function() {
-               Cr(!0);
-               const rr = await Promise.allSettled(Lr.map((rr => {
-                 let {
-                   thumbnail: Wr
-                 } = rr;
-                 return Ar.e.deleteSchematicThumbnail(Nr, jr(Wr))
-               })));
-               if (!zr.current) return;
-               Cr(!1);
-               const Wr = rr.filter((rr => "rejected" === rr.status));
- ... (111 more removed lines; see GitHub link above)
+         })
+       }) : (0, Ux.jsx)("div", {
+         className: vx()("MapVoteOverlay", {
+           Touch: zx
+         }),
+         style: null === jE ? void 0 : {
+           top: jE.top,
+           height: jE.bottom - jE.top
+         },
+         children: (0, Ux.jsxs)(Px.b, {
+           level: 3,
+           surface: "hud",
+           ref: Lx,
+           className: vx()("MapVoteStrip", Fx, {
+             Touch: zx
+           }),
+ ... (14 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1352-L1356` → after: `L1124-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1124-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1124-L1141) · [Before (L1352-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1352-L1356)

```diff
-               children: [(0, Kr.jsx)(Xr.e, {
-                 name: "plus"
-               }), (0, Kr.jsx)("div", {
-                 className: "ThumbnailGridItemLabel",
-                 children: Br("thumbnail:uploadThumbnail")
+               touchPressOn: "pointerup",
+               onClick: () => {
+                 (0, px.c)()
+               }
+             }), GE && (0, Ux.jsx)(Wx, {
+               adding: SE.adding,
+               price: dE,
+               onOpen: () => {
+                 SE.adding || SE.pressAdd()
+               }
+             }), (0, Ux.jsxs)("button", {
+               type: "button",
+               className: "MapVoteHide",
+               ...(0, Ax.f)((() => {
+                 nx.setHidden(!0)
+               }), "pointerup"),
+ ... (2 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1360` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1171) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1360)

```diff
-         })]
+         })
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1370-L1373` → after: `L1177-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1177-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1177-L1184) · [Before (L1370-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1370-L1373)

```diff
-         schematicData: Wr,
-         setTexturePack: or,
-         initializeTexturePack: xr,
-         publishFormEnabled: Vr
+         map: Ex,
+         chance: Hx,
+         mine: rx,
+         onVote: Bx,
+         showHeads: ox,
+         imageDir: cx,
+         mutationLabel: Tx,
+         addShown: px
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1377-L1396` → after: `L1188-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1188-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1188-L1229) · [Before (L1377-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1377-L1396)

```diff
-       } = (0, dr.v)(), [Rr, gr] = (0, mr.useState)(null), [Xr, nr] = (0, mr.useState)(null), [Sr, Br] = (0, mr.useState)(!1), Nr = (0, fr.d)(), Ur = Vr && !Sr, zr = Wr.customTexturePackKey;
- 
-       function Dr(rr) {
-         var Wr;
-         gr(rr.metaData.id), nr(null !== (Wr = rr.metaData.fromFolderName) && void 0 !== Wr ? Wr : null), (rr.metaData.id !== WW.p.CUSTOM || rr.metaData.fromFolderName) && or(rr)
-       }
-       return (0, mr.useEffect)((() => {
-         zr && (Br(!0), (0, oW.c)(zr).then((rr => {
-           var Wr;
-           Nr.current && (rr ? (gr(rr.metaData.id), nr(null !== (Wr = rr.metaData.fromFolderName) && void 0 !== Wr ? Wr : null), xr(rr)) : console.error(`No texture pack at ${zr}`))
-         })).catch((rr => {
-           console.error("Error fetching texture pack: ", rr)
-         })).finally((() => {
-           Br(!1)
-         })))
-       }), [zr, xr, Nr]), (0, Kr.jsxs)("div", {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, tx.J)(), [jx, Yx, Sx, , dx, , , Gx, ux, ax] = Ex, [Rx, bx] = (0, Kx.useState)(!1);
+       return (0, Ux.jsxs)(Px.b, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: vx()("MapVoteCard", {
+           Mine: rx
+         }),
+         "aria-pressed": rx,
+         ...(0, Ax.f)((() => {
+           rx || Bx(jx)
+         }), "pointerup"),
+         children: [(0, Ux.jsxs)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== ux && (0, Ux.jsx)(hx.c, {
+ ... (26 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1398-L1409` → after: `L1231-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1231-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1231-L1255) · [Before (L1398-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1398-L1409)

```diff
-           className: "TexturePackList",
-           children: [(0, Kr.jsx)("div", {
-             className: Er()("TexturePack", {
-               Selected: null === Rr && !Sr,
-               Disabled: !Ur
-             }),
-             onClick: () => {
-               Ur && (gr(null), or(null), nr(null))
-             },
-             children: (0, Kr.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
+           className: "MapVoteCardInfo",
+           children: [(0, Ux.jsx)("span", {
+             className: "MapVoteCardName",
+             children: Yx
+           }), (0, Ux.jsxs)("span", {
+             className: "MapVoteCardVotes",
+             children: [Gx.length, (0, Ux.jsx)(fx.c, {
+               name: "user"
+             })]
+           })]
+         }), (0, Ux.jsx)("div", {
+           className: "MapVoteCardBar",
+           children: (0, Ux.jsx)("i", {
+             style: {
+               width: `${Hx}%`
+             }
+ ... (9 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1411-L1422` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1257) · [Before (L1411-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1411-L1422)

```diff
-           }), Object.values(WW.p).map((rr => (0, Kr.jsx)(mW.d, {
-             id: rr,
-             isSelected: rr === Rr,
-             setSelected: Dr,
-             disabled: !Ur
-           }, rr)))]
-         }), Rr === WW.p.CUSTOM && (0, Kr.jsx)(xW.b, {
-           folderName: Xr,
-           onTexturePackUpdated: Dr,
-           disabled: !Ur,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
+           })]
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1431-L1433` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1264) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1431-L1433)

```diff
-         gameCategory: or,
-         setGameCategory: mr,
-         disabled: xr
+         voters: Ex
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1435-L1536` → after: `L1266-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1266-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1266-L1275) · [Before (L1435-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1435-L1536)

```diff
-       const Zr = null !== (Wr = (0, Br.$)(or)) && void 0 !== Wr ? Wr : "other";
-       return (0, Kr.jsxs)("div", {
-         className: "GameCategoryPicker",
-         children: [(0, Kr.jsx)(zr.h, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: xr,
-           children: (0, Kr.jsx)(Dr.e, {
-             options: Br.T.map((rr => ({
-               value: rr,
-               label: Br.S[rr]
-             }))),
-             value: Zr,
-             onChange: rr => {
-               rr.value !== Zr && mr(Br.N[rr.value][0])
-             }
- ... (86 more removed lines; see GitHub link above)
+       const Hx = (0, Rx.m)("players");
+       return (0, Ux.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: Ex.slice(0, pE).map((xx => {
+           var Ex;
+           const Kx = null === (Ex = Hx.byId[xx]) || void 0 === Ex ? void 0 : Ex.cosmetics;
+           return Kx && (0, Ux.jsx)(Zx.b, {
+             cosmetics: Kx
+           }, xx)
+         }))
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1542` → after: `L1298-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1298-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1298-L1304) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1542)

```diff
-         editor: Wr
+         titleId: Ex,
+         title: Hx,
+         meta: Kx,
+         leading: cx,
+         className: px,
+         children: Px,
+         footer: Zx
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1544-L1578` → after: `L1306-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1306-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1306-L1340) · [Before (L1544-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1544-L1578)

```diff
-       const {
-         t: or
-       } = (0, dr.v)(), {
-         schematicData: mr,
-         formEnabled: xr,
-         hasUnsavedChanges: Zr,
-         publishSuspendedUntil: nr
-       } = Wr, Sr = (0, cr.l)(), Er = !0 === mr.gamePublished ? nr : null, Br = xr && Zr && null === Er;
-       return (0, Kr.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== Er && (0, Kr.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: Sr(Er)
-         }), xr && Zr && null === Er && (0, Kr.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, Kr.jsx)("span", {
- ... (19 more removed lines; see GitHub link above)
+       return (0, hx.jsx)(fx.b, {
+         close: Tx.r,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, hx.jsxs)(Bx.b, {
+           as: "section",
+           level: 3,
+           surface: "page",
+           className: rx()("MatchBoard", px),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": Ex,
+           children: [(0, hx.jsxs)("header", {
+             className: "MatchBoardHeader",
+             children: [cx, (0, hx.jsxs)("h2", {
+               id: Ex,
+ ... (19 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1584-L1588` → after: `L1346-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1346-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1346-L1352) · [Before (L1584-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1584-L1588)

```diff
-         schematic: Wr,
-         onSchematicUpdate: or,
-         onClose: xr,
-         inSourceWorld: Zr,
-         presetGameCategory: Rr
+         columns: Ex,
+         teamStyle: Hx,
+         rows: Kx,
+         getRowKey: vx,
+         renderRow: ox,
+         className: fx,
+         card: Tx = !1
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1590-L1600` → after: `L1354-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1354-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1354-L1361) · [Before (L1590-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1590-L1600)

```diff
-       const {
-         t: gr
-       } = (0, dr.v)();
- 
-       function Xr() {
-         null === xr || void 0 === xr || xr()
-       }
-       const nr = (0, ZW.b)(Wr, {
-         onNavigateAway: Xr,
-         inSourceWorld: Zr,
-         presetGameCategory: Rr
+       const px = (0, hx.jsx)(cx.b, {
+         className: rx()("MatchBoardTable", {
+           Team: void 0 !== Hx
+         }),
+         columns: Ex,
+         rows: Kx,
+         getRowKey: vx,
+         renderRow: ox
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1602-L1624` → after: `L1363-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1363-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1363-L1372) · [Before (L1602-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1602-L1624)

```diff
-       return (0, mr.useEffect)((() => {
-         null === or || void 0 === or || or(nr.schematicData)
-       }), [nr.schematicData, or]), (0, Kr.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
-         children: [(0, Kr.jsxs)("div", {
-           className: "SchematicPageBody",
-           children: [(0, Kr.jsx)(Vr.b, {
-             onClick: Xr,
-             children: gr("worldBuilder:back")
-           }), (0, Kr.jsx)(Lr, {
-             icon: "rocket-launch",
-             title: gr("worldBuilder:actionsSection"),
-             disabled: !nr.formEnabled,
-             children: (0, Kr.jsx)(ar.c, {
-               editor: nr
-             })
- ... (7 more removed lines; see GitHub link above)
+       return Tx ? (0, hx.jsx)(Bx.b, {
+         level: 2,
+         surface: "content",
+         className: rx()("MatchBoardColumn", fx),
+         style: Hx,
+         children: px
+       }) : (0, hx.jsx)("div", {
+         className: rx()("MatchBoardColumn", fx),
+         style: Hx,
+         children: px
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1630-L1634` → after: `L1378-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1378-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1378-L1385) · [Before (L1630-L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1630-L1634)

```diff
-         schematic: Wr,
-         onSchematicUpdate: or,
-         onClose: mr,
-         inSourceWorld: Vr,
-         presetGameCategory: Zr
+         playerId: Ex,
+         name: Hx,
+         mine: Kx,
+         dead: vx,
+         values: Bx,
+         lead: ox,
+         note: fx,
+         style: cx
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1636-L1642` → after: `L1387-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1387-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1387-L1390) · [Before (L1636-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1636-L1642)

```diff
-       xr.NotificationProvider.showCustomPopup({
-         body: rr => (0, Kr.jsx)(nW, {
-           schematic: Wr,
-           onSchematicUpdate: or,
-           onClose: rr,
-           inSourceWorld: Vr,
-           presetGameCategory: Zr
+       return (0, hx.jsxs)("tr", {
+         className: rx()({
+           Mine: Kx,
+           Dead: vx
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1644-L1646` → after: `L1392-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1392-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1392-L1408) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1644-L1646)

```diff
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: mr,
-         unlockPointerKey: "schematicPagePopup"
+         style: cx,
+         children: [(0, hx.jsx)("td", {
+           children: (0, hx.jsxs)("span", {
+             className: "MatchBoardName",
+             children: [ox, (0, hx.jsx)(px.c, {
+               playerId: Ex
+             }), (0, hx.jsx)("span", {
+               className: "MatchBoardNameText",
+               children: Hx
+             }), fx && (0, hx.jsx)("small", {
+               className: "MatchBoardNote",
+               children: fx
+             })]
+           })
+         }), Bx.map(((xx, Ex) => (0, hx.jsx)("td", {
+           children: xx
+ ... (1 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1650` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1412) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1650)

```diff
-   7147: (rr, Wr, or) => {
+   64258: (xx, Ex, Hx) => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1652` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1414) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1652)

```diff
-       c: () => Er
+       b: () => cx
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1654` → after: `L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1416) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1654)

```diff
-     var mr = or(1247),
+     var Kx = Hx(1311),
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1656-L1663` → after: `L1418-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1418-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1418-L1421) · [Before (L1656-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1656-L1663)

```diff
-       Vr = or(1329),
-       Zr = or(1644),
-       dr = or(1733),
-       Rr = or(1618),
-       gr = or(1743),
-       Xr = or(7155),
-       nr = or(7167),
-       Sr = or(1425);
+       vx = Hx(1700),
+       Bx = Hx(1482);
+     const ox = 19,
+       fx = 2 * Math.PI * ox;
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1667-L1669` → after: `L1425-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1425-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1425-L1428) · [Before (L1667-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1667-L1669)

```diff
-         editor: Wr,
-         className: or,
-         publishRefusal: mr = null
+         secondsLeft: Ex,
+         totalSeconds: Hx,
+         done: Kx,
+         className: cx
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1671-L1678` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1430) · [Before (L1671-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1671-L1678)

```diff
-       const {
-         t: Er
-       } = (0, Vr.v)(), {
-         schematicData: Br,
-         formEnabled: Nr,
-         publishFormEnabled: Ur,
-         publishSuspendedUntil: zr
-       } = Wr, Dr = !Nr || !Ur, pr = (0, nr.l)();
+       const Tx = Hx > 0 ? Math.min(1, Ex / Hx) : 0;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1680-L1721` → after: `L1432-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1432-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1432-L1446) · [Before (L1680-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1680-L1721)

```diff
-         className: xr()("PublishButtonContainer", or),
-         children: [Wr.canEditSourceWorld && (0, Sr.jsxs)(dr.e, {
-           onClick: Wr.editSourceWorld,
-           disabled: !Nr,
-           children: [(0, Sr.jsx)(Zr.e, {
-             name: "edit"
-           }), " ", Er("worldBuilder:editSourceWorld")]
-         }), !Br.gamePublished && (0, Sr.jsx)(Rr.e, {
-           tooltipInner: (0, Sr.jsx)("div", {
-             className: "PublishButtonTooltip",
-             children: null !== mr && void 0 !== mr ? mr : Er("worldBuilder:publishAsGameDescription")
-           }),
-           children: (0, Sr.jsxs)(dr.n, {
-             onClick: () => Wr.saveSchematic(!0),
-             disabled: Dr || null !== mr || null !== zr,
-             children: [(0, Sr.jsx)(Zr.e, {
- ... (26 more removed lines; see GitHub link above)
+         className: rx()("MatchCountdownRing", cx),
+         children: [(0, Bx.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, Bx.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: ox
+           }), (0, Bx.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: ox,
+             strokeDasharray: fx,
+             strokeDashoffset: fx * (1 - (Kx ? 0 : Tx))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1723-L1729` → after: `L1448-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1448-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1448-L1452) · [Before (L1723-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1723-L1729)

```diff
-         }), !Nr && (0, Sr.jsx)(gr.d, {
-           loaderType: "Secondary"
-         }), !Br.gamePublished && null !== zr && (0, Sr.jsx)("div", {
-           className: "PublishSuspendedNotice",
-           children: pr(zr)
-         }), Wr.askingPublishingPolicy && (0, Sr.jsx)(Xr.c, {
-           onAnswer: Wr.answerPublishingPolicy
+         }), (0, Bx.jsxs)("b", {
+           className: "FullyFancyText",
+           children: [Kx && (0, Bx.jsx)(vx.c, {
+             name: "check"
+           }), !Kx && Ex]
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1734` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1457) · [Before (L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1734)

```diff
-   7106: (rr, Wr, or) => {
+   64251: (xx, Ex, Hx) => {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1736` → after: `L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1459) · [Before (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1736)

```diff
-       e: () => Sr
+       b: () => fx
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1738-L1746` → after: `L1461-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1461-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1461-L1465) · [Before (L1738-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1738-L1746)

```diff
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(1644),
-       Zr = or(1743),
-       dr = or(4717),
-       Rr = or(773),
-       gr = or(4683),
-       Xr = or(5864),
-       nr = or(1425);
+     var Kx = Hx(1700),
+       rx = Hx(1475),
+       vx = Hx(64258),
+       Bx = Hx(64200),
+       ox = Hx(1482);
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1750` → after: `L1469-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1469-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1469-L1473) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1750)

```diff
-         game: Wr
+         killerId: Ex,
+         eyebrow: Hx,
+         title: fx,
+         detail: cx,
+         state: Tx
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1752-L1766` → after: `L1475-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1475-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1475-L1482) · [Before (L1752-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1752-L1766)

```diff
-       const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         mr = (0, gr.g)(Wr, or),
-         Sr = (0, dr.f)(mr),
-         Er = void 0 !== Sr.blurhash;
-       return (0, nr.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Sr.isLoading && !Er && (0, nr.jsx)(Zr.d, {
-           loaderType: "Secondary"
-         }), !Sr.failed && (null !== Sr.src || Er) && (0, nr.jsx)("div", {
-           className: xr()("SchematicImage", Xr.h, {
-             SchematicImageFadeIn: Sr.fadeIn && !Er
-           }),
-           style: (0, Xr.d)(Sr),
-           children: (0, nr.jsx)(Xr.b, {
-             image: Sr
+       return (0, ox.jsxs)(rx.b, {
+         level: 2,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== Ex && (0, ox.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, ox.jsx)(Bx.c, {
+             playerId: Ex
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1768-L1771` → after: `L1484-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1484-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1484-L1487) · [Before (L1768-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1768-L1771)

```diff
-         }), Sr.failed && (0, nr.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, nr.jsx)(Vr.e, {
-             name: "face-dizzy"
+         }), null === Ex && (0, ox.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, ox.jsx)(Kx.c, {
+             name: "skull"
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1777` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1509) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1777)

```diff
-   7195: (rr, Wr, or) => {
+   64200: (xx, Ex, Hx) => {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1780-L1805` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1512) · [Before (L1780-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1780-L1805)

```diff
-       d: () => Vr
-     });
-     var mr = or(1343),
-       xr = or(1793);
-     async function Vr(rr, Wr) {
-       try {
-         return await xr.e.getGame(rr, Wr, !0)
-       } catch (or) {
-         if ((0, xr.g)(or)) throw or;
-         return console.error("Failed to get game, asking again", or), await xr.e.getGame(rr, Wr, !0)
-       }
-     }
-     async function Zr(rr) {
-       const Wr = await fetch(`${mr.clientSideServerUrls.s3Url}/${rr}`, {
-         headers: {
-           Accept: "application/json"
- ... (10 more removed lines; see GitHub link above)
+       f: () => Yx,
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1809-L1812` → after: `L1518-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1518-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1518-L1525) · [Before (L1809-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1809-L1812)

```diff
-     var mr = or(68),
-       xr = or(1793),
-       Vr = or(1329),
-       Zr = or(1267);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(2487),
+       ox = Hx(3978),
+       fx = Hx(1475),
+       cx = Hx(1452),
+       Tx = Hx(1482);
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1815-L1853` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1528-L1529) · [Before (L1815-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1815-L1853)

```diff
-       let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: Wr
-       } = (0, Zr.d)(), [or, Vr] = (0, mr.useState)((() => ({
-         loading: rr && Wr.isLoggedIn(),
-         eligibility: null
-       })));
-       if ((0, mr.useEffect)((() => {
-           if (!rr || !Wr.isLoggedIn()) return void Vr({
-             loading: !1,
-             eligibility: null
-           });
-           let or = !1;
-           return xr.e.getCreatorEligibility(Wr).then((rr => {
-             or || Vr({
-               loading: !1,
- ... (23 more removed lines; see GitHub link above)
+       const xx = (0, Bx.m)("hiddenPlayerNames");
+       return (0, Kx.useCallback)((Ex => "" === Ex ? "" : (0, cx.f)(Ex, xx)), [xx])
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1856-L1865` → after: `L1532-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1532-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1532-L1539) · [Before (L1856-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1856-L1865)

```diff
-     function Rr() {
-       const {
-         t: rr,
-         selectedLanguage: Wr
-       } = (0, Vr.v)();
-       return (or, mr) => rr(or, {
-         date: (0, Vr.d)(Wr.code, or, mr, {
-           dateStyle: "medium",
-           timeStyle: "short"
-         })
+     function hx(xx) {
+       var Ex;
+       let {
+         playerId: Hx
+       } = xx;
+       const Kx = null === (Ex = (0, Bx.m)("players").byId[Hx]) || void 0 === Ex ? void 0 : Ex.cosmetics;
+       return (0, Tx.jsx)(ox.b, {
+         cosmetics: null !== Kx && void 0 !== Kx ? Kx : {}
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1870-L1883` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1544) · [Before (L1870-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1870-L1883)

```diff
-       const {
-         t: rr,
-         selectedLanguage: Wr
-       } = (0, Vr.v)();
-       return or => {
-         const mr = "worldBuilder:publishSuspended";
-         return rr(mr, {
-           date: (0, Vr.d)(Wr.code, mr, or, {
-             dateStyle: "medium",
-             timeStyle: "short",
-             timeZone: "UTC"
-           })
-         })
-       }
+       return (0, Bx.l)("players", (xx => xx.localId))
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1957-L2033` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1547-L1548) · [Before (L1957-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L1957-L2033)

```diff
-       function Jr() {
-         return (0, Rr.u)((0, Vr.s)(ar.schematicId), ar)
-       }
- 
-       function qr(rr, Wr) {
-         fr("Loading");
-         const or = Dr(ar, rr),
-           mr = wr !== br.current ? wr : void 0;
-         nr.e.updateSchematic(Qr, or, mr, Wr).then((Wr => {
-           let {
-             customTexturePackKey: mr
-           } = Wr;
-           fr("Success"), vr("customTexturePackKey", mr), cr.current = or, br.current = void 0, Or(void 0), !rr || ar.gamePublished || pr || Br.i.showGamePublished(ar.name, Jr()), setTimeout((() => {
-             vr("gamePublished", rr), fr("Enter")
-           }), 1e3)
-         })).catch((rr => {
- ... (61 more removed lines; see GitHub link above)
+     function Zx() {
+       return (0, Bx.l)("connectedGame", (xx => xx.replay))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2056-L2060` → after: `L1553-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1553-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1553-L1557) · [Before (L2056-L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2056-L2060)

```diff
-         folderName: Wr,
-         onTexturePackUpdated: xr,
-         disabled: Ur = !1,
-         maxFileSizeMb: zr,
-         packOwner: Dr
+         icon: Ex,
+         value: Hx,
+         label: Kx,
+         gold: rx = !1,
+         surface: Bx
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2062-L2136` → after: `L1559-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1559-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1559-L1565) · [Before (L2062-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2062-L2136)

```diff
-       const {
-         t: pr
-       } = (0, Rr.v)(), [Kr, Lr] = (0, mr.useState)(!1), [lr, Qr] = (0, mr.useState)(null), [Fr, ar] = (0, mr.useState)(null), Cr = (0, mr.useRef)(null);
-       async function Ar(rr) {
-         Lr(!0);
-         try {
-           const Wr = await (0, gr.p)(rr);
-           if ("customGame" === Dr && (0, Xr.j)(Wr)) return void Qr(pr(Xr.b));
-           if (void 0 !== zr) {
-             const rr = JSON.stringify(Wr).length / 1048576;
-             if (rr > zr) return void Qr(pr("customTexturePack:packTooBig", {
-               size: rr.toFixed(1),
-               max: zr
-             }))
-           }
-           Qr(null), ar(null), xr(Wr), Cr.current = Wr,
- ... (59 more removed lines; see GitHub link above)
+       return (0, Tx.jsxs)(fx.b, {
+         level: 2,
+         surface: Bx,
+         className: "MatchStat",
+         children: [(0, Tx.jsxs)("b", {
+           className: vx()("FullyFancyText", {
+             Gold: rx
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2138-L2171` → after: `L1567-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1567-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1567-L1570) · [Before (L2138-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2138-L2171)

```diff
-           children: [(0, Nr.jsx)("input", {
-             ...wr({
-               webkitdirectory: "true"
-             })
-           }), Kr && (0, Nr.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Nr.jsx)(dr.d, {})
-           }), !Kr && !Or && Wr && (0, Nr.jsxs)(Nr.Fragment, {
-             children: [(0, Nr.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, Nr.jsx)(nr.e, {
-                 name: "folder-image"
-               })
-             }), (0, Nr.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: Wr
- ... (18 more removed lines; see GitHub link above)
+           children: [Ex, Hx]
+         }), (0, Tx.jsx)("span", {
+           className: "SmallTextBold",
+           children: Kx
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2194-L2196` → after: `L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1577) · [Before (L2194-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2194-L2196)

```diff
-         disabled: Wr,
-         openFolderPicker: or,
-         onFiles: Zr
+         children: Ex
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2198-L2223` → after: `L1579-L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1579-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1579-L1581) · [Before (L2198-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2198-L2223)

```diff
-       const {
-         t: Xr
-       } = (0, Vr.v)(), nr = (0, mr.useRef)(null);
-       return (0, Rr.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Rr.jsx)("input", {
-           ref: nr,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(rr) {
-             const Wr = Array.from(rr.target.files);
-             rr.target.value = "", Zr(Wr)
-           }
-         }), gr() && (0, Rr.jsx)(xr.e, {
- ... (10 more removed lines; see GitHub link above)
+       return (0, Tx.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: Ex
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2227` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1585) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2227)

```diff
-   7198: (rr, Wr, or) => {
+   64247: (xx, Ex, Hx) => {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2229-L2230` → after: `L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1587) · [Before (L2229-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2229-L2230)

```diff
-       b: () => Br,
-       d: () => Nr
+       c: () => vx
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2232-L2294` → after: `L1589-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1589-L1590) · [Before (L2232-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2232-L2294)

```diff
-     var mr = or(5513),
-       xr = or(2670),
-       Vr = or(68),
-       Zr = or(1247),
-       dr = or.n(Zr),
-       Rr = or(1743),
-       gr = or(5505),
-       Xr = or(1604),
-       nr = or(7204),
-       Sr = or(7224),
-       Er = or(1425);
- 
-     function Br() {
-       var rr;
-       const [, Wr] = (0, Vr.useReducer)((rr => rr + 1), 0);
- 
- ... (47 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(4058);
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2297-L2337` → after: `L1593-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1593-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1593-L1599) · [Before (L2297-L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2297-L2337)

```diff
-       let {
-         id: Wr,
-         isSelected: or,
-         setSelected: Zr,
-         disabled: gr = !1
-       } = rr;
-       const [Xr, nr] = (0, Vr.useState)(!0), [Sr, Br] = (0, Vr.useState)(""), [Nr, Ur] = (0, Vr.useState)(""), [zr, Dr] = (0, Vr.useState)(""), pr = (0, Vr.useRef)({});
-       return (0, Vr.useEffect)((() => {
-         (0, mr.m)(Wr).then((rr => {
-           var Wr;
-           rr && (pr.current = rr, nr(!1), Br(pr.current.metaData.name), Ur(pr.current.metaData.author), Dr(null !== (Wr = pr.current.metaData.previewImage) && void 0 !== Wr ? Wr : ""))
-         })).catch((rr => {
-           console.warn(`Failed to fetch texture pack ${Wr}`, rr)
-         }))
-       }), [Wr]), (0, Er.jsxs)("div", {
-         "data-pad-focusable": !0,
- ... (25 more removed lines; see GitHub link above)
+       (0, Kx.useEffect)((() => {
+         if (!xx) return;
+         const Ex = (0, rx.H)(rx.D);
+         return () => {
+           Ex(), (0, rx.n)()
+         }
+       }), [xx])
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2340` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1602) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2340)

```diff
-   7210: (rr, Wr, or) => {
+   64243: (xx, Ex, Hx) => {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2342-L2344` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1604-L1605) · [Before (L2342-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2342-L2344)

```diff
-       d: () => dr,
-       g: () => Zr,
-       i: () => Vr
+       c: () => vx,
+       f: () => Bx
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2346-L2347` → after: `L1607-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1607-L1608) · [Before (L2346-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2346-L2347)

```diff
-     var mr = or(5205);
-     const xr = [rr => rr.strict ? "strict" : "nonStrict", rr => rr.program];
+     var Kx = Hx(76);
+     const rx = 3e3;
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2350-L2383` → after: `L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1611) · [Before (L2350-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2350-L2383)

```diff
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const mr = {};
-       for (const xr in or) mr[xr] = `\0${xr}\0`;
-       return rr(Wr, mr).replace(/\0(\w+)\0/g, ((rr, Wr) => or[Wr]))
-     }
- 
-     function Zr(rr) {
-       return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
-     }
- 
-     function dr(rr) {
-       const Wr = new Map(rr.map((rr => [Rr(rr).join("."), rr])));
-       if (0 === Wr.size) return [];
-       const or = Xr([...Wr.values()]);
-       return 0 === or[0].length ? [] : or
-     }
- ... (18 more removed lines; see GitHub link above)
+       return xx >= Ex - rx
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2387-L2393` → after: `L1615-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1615-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1615-L1623) · [Before (L2387-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2387-L2393)

```diff
-       const or = new Map;
-       for (const xr of rr) {
-         var mr;
-         const rr = Wr(xr);
-         or.set(rr, [...null !== (mr = or.get(rr)) && void 0 !== mr ? mr : [], xr])
-       }
-       return [...or.values()]
+       var Hx;
+       const rx = (0, Kx.useRef)(performance.now()),
+         Bx = (0, Kx.useRef)(Ex);
+       !Ex && Bx.current && (rx.current = performance.now()), Bx.current = Ex;
+       const ox = (0, Kx.useRef)(null);
+       return xx && vx(xx.at, rx.current) && (ox.current = {
+         diedAt: rx.current,
+         wire: xx.wire
+       }), (null === (Hx = ox.current) || void 0 === Hx ? void 0 : Hx.diedAt) === rx.current ? ox.current.wire : null
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2396-L2399` → after: `L1626-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1626-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1626-L1635) · [Before (L2396-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2396-L2399)

```diff
-   7232: (rr, Wr, or) => {
-     function mr(rr, Wr) {
-       return Zr(rr, Wr)
-     }
+   64224: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx
+     });
+     var Kx = Hx(64226);
+     const rx = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2402-L2416` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1638) · [Before (L2402-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2402-L2416)

```diff
-       return Zr(Vr(rr), Vr(Wr))
-     }
- 
-     function Vr(rr) {
-       var Wr, or, mr, xr, Vr;
-       return {
-         textureOverrides: null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {},
-         modelOverrides: null !== (or = rr.modelOverrides) && void 0 !== or ? or : {},
-         skyBoxes: null !== (mr = rr.skyBoxes) && void 0 !== mr ? mr : {},
-         customCss: null !== (xr = rr.customCss) && void 0 !== xr ? xr : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (Vr = rr.animations) && void 0 !== Vr ? Vr : {}
-       }
+       (0, Kx.d)(null === Ex ? null : xx, Ex, rx)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2419-L2425` → after: `L1650-L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1650-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1650-L1689) · [Before (L2419-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2419-L2425)

```diff
-     function Zr(rr, Wr) {
-       if (rr === Wr) return !0;
-       if ("object" !== typeof rr || "object" !== typeof Wr || null === rr || null === Wr || Array.isArray(rr) !== Array.isArray(Wr)) return !1;
-       const or = rr,
-         mr = Wr,
-         xr = Object.keys(or);
-       return xr.length === Object.keys(mr).length && xr.every((rr => Object.prototype.hasOwnProperty.call(mr, rr) && Zr(or[rr], mr[rr])))
+     function ox(xx, Ex, Hx, ox) {
+       const fx = (0, Kx.useRef)(ox);
+       fx.current = ox, (0, Kx.useLayoutEffect)((() => {
+         if (!xx) return;
+         const {
+           offsetVar: Ex,
+           gapRem: Kx,
+           find: ox,
+           watch: cx
+         } = Hx, Tx = xx => {
+           const Hx = null === xx ? "" : `${xx}px`;
+           document.body.style.getPropertyValue(Ex) !== Hx && (document.body.style.setProperty(Ex, Hx), vx.l.ap(rx.f))
+         }, px = new ResizeObserver((() => {
+           Px()
+         }));
+         px.observe(xx);
+ ... (24 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2432` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1692) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2432)

```diff
-   7224: (rr, Wr, or) => {
+   64236: (xx, Ex, Hx) => {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2434-L2435` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1694) · [Before (L2434-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2434-L2435)

```diff
-       b: () => Zr,
-       e: () => dr
+       b: () => rx
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2437-L2439` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1696) · [Before (L2437-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2437-L2439)

```diff
-     var mr = or(2670),
-       xr = or(7232);
-     let Vr = null;
+     var Kx = Hx(76);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2442-L2443` → after: `L1699-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1699-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1699-L1737) · [Before (L2442-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2442-L2443)

```diff
-       Vr = {
-         pack: rr.metaData.id === mr.d ? null : rr
+       const [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0);
+       (0, Kx.useEffect)((() => {
+         const Ex = xx - performance.now();
+         if (0 === xx || Ex <= 0) return;
+         const Kx = window.setTimeout(Hx, Math.ceil(Ex));
+         return () => {
+           window.clearTimeout(Kx)
+         }
+       }), [xx, Ex])
+     }
+   },
+   40256: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx,
+       i: () => vx
+     });
+ ... (23 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2448` → after: `L1742-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1742-L1745) · [Before (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2448)

```diff
-       return !(null === Vr || !(0, xr.c)(Vr.pack, rr)) && (Vr = null, !0)
+       const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
+       return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
+         Hx(xx.get())
+       })))), [xx]), Ex
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2451` → after: `L1748-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L1748-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/136.js#L1748-L1765) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/136.js#L2451)

```diff
-   7133: () => {}
+   64186: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox,
+       e: () => vx,
+       i: () => Bx,
+       m: () => Kx,
+       n: () => rx
+     });
+     const Kx = "lobbyMapVote";
+ 
+     function rx(xx, Ex) {
+       const Hx = xx.reduce(((xx, Ex) => xx + Ex[5]), 0);
+       return 0 === Hx ? 0 === xx.length ? 0 : Math.round(100 / xx.length) : Math.round(xx[Ex][5] / Hx * 100)
+     }
+     const vx = "lobbyMapAdd",
+       Bx = "lobbyMapAddShown",
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (159 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 260];
+ export const ids = [137];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L6)

```diff
-   37205: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       EverythingMenu: () => GE
+   7306: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => hx,
+       f: () => px,
+       h: () => Px
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L8-L10` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L10-L12) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L10)

```diff
-     var mr = or(68),
-       xr = or(79),
-       Vr = or(1247),
+     var Kx = Hx(1475),
+       rx = (Hx(7314), Hx(1391)),
+       vx = Hx(1311),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L12-L21` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L14-L17) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L12-L21)

```diff
-       dr = or(1644),
-       Rr = or(1329),
-       gr = or(2517),
-       Xr = or(1733),
-       nr = or(1259),
-       Sr = or(1425);
- 
-     function Er(rr) {
-       return !!rr.iconElement || !!rr.faIcon
-     }
+       ox = Hx(1670),
+       fx = (Hx(76), Hx(6256)),
+       cx = Hx(1700),
+       Tx = Hx(1482);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L25-L28` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L21-L22) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L25-L28)

```diff
-         items: Wr,
-         link: or,
-         onClick: mr,
-         selectedItemId: xr,
+         children: Ex,
+         label: Hx,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L30` → after: `L24-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L24-L26) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L30)

```diff
-         padStartsOnTab: Br = !0
+         circleInfoText: fx,
+         disabled: px,
+         onLabelClick: hx
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L34-L100` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L30-L38) · [Before (L34-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L34-L100)

```diff
-       } = (0, Rr.v)(), Ur = (0, nr.h)(), zr = [];
-       for (const Zr of Wr) {
-         var Dr;
-         const rr = zr[zr.length - 1];
-         var pr;
-         if (rr && rr.title === (null !== (Dr = Zr.section) && void 0 !== Dr ? Dr : null)) rr.items.push(Zr);
-         else zr.push({
-           title: null !== (pr = Zr.section) && void 0 !== pr ? pr : null,
-           items: [Zr]
-         })
-       }
-       const Kr = Ur && Wr.every(Er);
-       return (0, Sr.jsxs)("div", {
-         className: Zr()("MenuSideBarBody", Vr),
-         "data-pad-tabs": "2",
-         children: [zr.map(((rr, Wr) => {
- ... (51 more removed lines; see GitHub link above)
+       } = (0, rx.J)(), Zx = (0, Tx.jsxs)(Kx.b, {
+         level: 2,
+         surface: "panel",
+         className: Bx()("Label", {
+           ClickableLabel: void 0 !== hx
+         }),
+         onClick: hx,
+         children: [Px(Hx), fx && (0, Tx.jsx)(cx.c, {
+           name: "circle-info"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L108-L110` → after: `L58-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L58-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L58-L60) · [Before (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L108-L110)

```diff
-         columnRef: Wr,
-         shown: or = !0,
-         ...xr
+         checked: Ex,
+         setChecked: Hx,
+         disabled: rx = !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L112-L143` → after: `L62-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L62-L77) · [Before (L112-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L112-L143)

```diff
-       const Vr = (0, mr.useRef)(null),
-         {
-           before: Rr,
-           after: gr
-         } = (0, Nr.g)(Vr, "y");
-       return (0, mr.useLayoutEffect)((() => {
-         const rr = Vr.current,
-           Wr = rr.querySelector(".ActiveMenuSideBarBodyTab");
-         if (!Wr || 0 === rr.clientHeight) return;
-         const or = parseFloat(getComputedStyle(rr).scrollPaddingTop) || 0,
-           mr = rr.getBoundingClientRect(),
-           xr = Wr.getBoundingClientRect();
-         xr.top < mr.top + or ? rr.scrollTop -= mr.top + or - xr.top : xr.bottom > mr.bottom - or && (rr.scrollTop += xr.bottom - (mr.bottom - or))
-       }), [xr.selectedItemId, or]), (0, Sr.jsxs)("div", {
-         ref: Wr,
-         className: "MenuSideBar MenuSidebarScrollColumn",
- ... (16 more removed lines; see GitHub link above)
+       return (0, Tx.jsx)(Kx.b, {
+         level: 2,
+         surface: "panel",
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": rx || void 0,
+         onClick: xx => {
+           rx || Hx(!Ex)
+         },
+         children: (0, Tx.jsx)(fx.d, {
+           checked: Ex,
+           onChange: xx => {
+             Hx(xx.target.checked)
+           },
+           disabled: rx
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L163` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L83-L85) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L163)

```diff
-         setApplySettingsCallback: Wr
+         checked: Ex,
+         setChecked: Hx,
+         disabled: Kx
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L165-L199` → after: `L87-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L87-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L87-L95) · [Before (L165-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L165-L199)

```diff
-       const {
-         clientEscMenuOptions: or
-       } = (0, wr.s)(["clientEscMenuOptions"]), [xr, Vr] = (0, mr.useState)(!1), [Zr, dr] = (0, mr.useState)(!1), [Rr, gr] = (0, mr.useState)(6400), [nr, Er] = (0, mr.useState)(3600), [Br, Nr] = (0, mr.useState)(!1), [Ur, zr] = (0, mr.useState)(!1);
- 
-       function Dr(rr) {
-         const Wr = "screenshot" === rr ? dr : Vr;
-         Wr(!0);
-         const or = Br ? "normals" : Ur ? "depth" : null;
-         Or.devTools.downloadScene(rr, {
-           width: Rr,
-           height: nr,
-           colouring: or
-         }).catch((rr => {
-           console.error("Couldn't download the scene", rr)
-         })).finally((() => {
-           Wr(!1)
- ... (19 more removed lines; see GitHub link above)
+       return (0, Tx.jsx)("div", {
+         className: Bx()("SwitchContainer", {
+           SwitchContainerDisabled: Kx
+         }),
+         onClick: () => {
+           Kx || Hx(!Ex)
+         },
+         children: (0, Tx.jsx)(fx.d, {
+           checked: Ex,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L201-L225` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L97) · [Before (L201-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L201-L225)

```diff
-             Or.devTools.setAmbientLightIntensity(rr).then((() => {
-               wr.d.setClientEscMenuOptions({
-                 ambientLightIntensity: rr
-               })
-             })).catch((rr => {
-               console.error("Couldn't set the ambient light", rr)
-             }))
-           },
-           circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
-         }), Or.devTools.supports("weaponRaycasts") && (0, Sr.jsx)(fr.b, {
-           label: "Show Weapon Raycasts",
-           checked: or.showWeaponRaycasts,
-           onClick: rr => {
-             wr.d.setClientEscMenuOptions({
-               showWeaponRaycasts: rr
-             })
- ... (9 more removed lines; see GitHub link above)
+             Hx(xx.target.checked)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L227-L292` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L99-L100) · [Before (L227-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L227-L292)

```diff
-           circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
-         }), Or.devTools.supports("sceneDownload") && (0, Sr.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, Sr.jsxs)("div", {
-             className: "SettingBox WarningBorder",
-             children: [(0, Sr.jsx)(fr.b, {
-               label: "Apply normal-based coloring",
-               checked: Br,
-               onClick: rr => {
-                 Nr(rr), rr && zr(!1)
-               },
-               circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
-             }), (0, Sr.jsx)(fr.b, {
-               label: "Apply depth-based coloring",
-               checked: Ur,
-               onClick: rr => {
- ... (50 more removed lines; see GitHub link above)
+           disabled: !!Kx
+         })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L295-L318` → after: `L103-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L103-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L103-L114) · [Before (L295-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L295-L318)

```diff
-     var hr = or(5170),
-       cr = or(773),
-       br = or(1270),
-       Gr = or(6460),
-       tr = or(37225),
-       er = or(4449),
-       Ir = or(4471),
-       vr = or(1806),
-       Mr = or(1398),
-       Jr = or(721),
-       qr = or(2475),
-       Hr = or(2592),
-       ur = or(1793),
-       Tr = or(423),
-       Yr = or(675),
-       sr = or(3855),
- ... (8 more removed lines; see GitHub link above)
+   },
+   7323: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Tx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(6524),
+       Bx = Hx(1391),
+       ox = Hx(1475),
+       fx = Hx(1482);
+     const cx = [...vx.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L326-L342` → after: `L122-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L122-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L122-L142) · [Before (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L326-L342)

```diff
-       } = (0, Rr.v)(), mr = (0, mW.l)(Wr, "store:retiredRankRefundText"), xr = Wr.premiumCurrency.toLocaleString();
-       return (0, Sr.jsx)(Sr.Fragment, {
-         children: or("store:retiredRankRefundText", {
-           time: mr,
-           amount: xr,
-           superFriendLimit: (0, Pr.b)([Yr.v.rank]),
-           friendLimit: (0, Pr.b)([])
-         })
-       })
-     }
- 
-     function VW(rr, Wr) {
-       WW.NotificationProvider.showAlertPopup({
-         title: rr,
-         textOpts: Wr,
-         confirmText: "general:ok",
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Bx.J)(), rx = (xx.advancedMode ? cx.map((Ex => [Ex, xx.callbacks[Ex]])) : vx.l.map((Ex => [Ex, xx.callbacks[Ex]]))).map((xx => {
+         let [Hx, Kx] = xx;
+         return (0, fx.jsx)(px, {
+           plugin: Hx,
+           callbacks: Kx,
+           disabled: Ex
+         }, Hx)
+       }));
+       return Hx ? (0, fx.jsx)("div", {
+         className: "PluginsGrid",
+         children: rx
+       }) : (0, fx.jsxs)("div", {
+         className: "BloxdForm",
+         children: [(0, fx.jsx)("div", {
+           className: "SectionTitle",
+           children: Kx("worldBuilder:pluginsSection")
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L353` → after: `L148-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L148-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L148-L153) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L353)

```diff
-         className: Wr
+         plugin: Ex,
+         callbacks: {
+           isEnabled: Hx,
+           JQ: Kx
+         },
+         disabled: vx
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L357-L363` → after: `L157-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L157-L165) · [Before (L357-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L357-L363)

```diff
-       } = (0, Rr.v)(), [xr, Vr] = (0, mr.useState)(!1);
-       return (0, Sr.jsx)(Xr.g, {
-         className: Wr,
-         loading: xr,
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
+       } = (0, Bx.J)(), Tx = Hx();
+       return (0, fx.jsxs)(ox.b, {
+         level: 2,
+         className: rx()("PluginCard", {
+           PluginCardEnabled: Tx,
+           PluginCardDisabledForm: vx
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": vx || void 0,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L365-L392` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L167) · [Before (L365-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L365-L392)

```diff
-           Vr(!0), async function() {
-             let rr;
-             try {
-               rr = await (0, rW.g)()
-             } catch (Wr) {
-               return void ZW("loading the preview", Wr, "store:rankCheckFailed")
-             }
-             if (!0 === await WW.NotificationProvider.showPromptPopup({
-                 title: "store:retiredRankRefundTitle",
-                 subtitle: (0, Sr.jsx)(xW, {
-                   preview: rr
-                 }),
-                 confirmText: "store:retiredRankRefundConfirm",
-                 cancelText: "general:cancel",
-                 unlockPointerKey: "retiredRankRefundConfirm"
-               }).getResult()) try {
- ... (12 more removed lines; see GitHub link above)
+           vx || Kx(!Tx)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L394` → after: `L169-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L169-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L169-L187) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L394)

```diff
-         children: or("store:retiredRankRefund")
+         children: [(0, fx.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, fx.jsx)("img", {
+             src: `/textures/games/classic/customGames/${Ex}.png`,
+             alt: Ex
+           })
+         }), (0, fx.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, fx.jsx)("div", {
+             className: "PluginCardTitle",
+             children: cx(hx[Ex])
+           }), (0, fx.jsx)("div", {
+             className: "PluginCardDescription",
+             children: cx(Px[Ex])
+           })]
+         }), (0, fx.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L423-L430` → after: `L191-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L191-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L191-L217) · [Before (L423-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L423-L430)

```diff
-       appStore: "App Store",
-       googlePlay: "Google Play",
-       discord: "Discord"
-     };
- 
-     function LW(rr, Wr) {
-       return null !== Wr && void 0 !== Wr ? Wr : UW.n[rr]
-     }
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       Px = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L432` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L219) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L432)

```diff
-     function lW(rr, Wr) {
+     function fx(xx) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L434-L435` → after: `L221-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L221-L222) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L434-L435)

```diff
-         store: or,
-         managementUrl: mr
+         textKey: Ex,
+         allowed: Hx
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L437-L483` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L224-L234) · [Before (L437-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L437-L483)

```diff
-       if (!(0, UW.i)(or)) return null;
-       return {
-         store: or,
-         url: or === Wr || !(0, zW.b)(Wr) ? LW(or, mr) : null
-       }
-     }
-     async function QW() {
-       try {
-         return function(rr) {
-           const Wr = new Map;
-           for (const {
-               store: or,
-               status: mr,
-               autoRenewStatus: xr,
-               managementUrl: Vr
-             }
- ... (31 more removed lines; see GitHub link above)
+       const {
+         t: Kx
+       } = (0, vx.J)();
+       return (0, ox.jsxs)("li", {
+         className: rx()("PolicyListItem", Hx ? "Allowed" : "NotAllowed"),
+         children: [(0, ox.jsx)(Bx.c, {
+           name: Hx ? "check" : "x"
+         }), (0, ox.jsx)("span", {
+           children: Kx(Ex)
+         })]
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L492-L494` → after: `L237-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L237-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L237-L250) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L492-L494)

```diff
-     function bW() {
-       (0, CW.h)({
-         titleKey: "payments:logInToManageSubscription"
+     function cx(xx) {
+       let {
+         allowed: Ex,
+         notAllowed: Hx
+       } = xx;
+       return (0, ox.jsxs)("ul", {
+         className: "PolicyList",
+         children: [Ex.map((xx => (0, ox.jsx)(fx, {
+           textKey: xx,
+           allowed: !0
+         }, xx))), Hx.map((xx => (0, ox.jsx)(fx, {
+           textKey: xx,
+           allowed: !1
+         }, xx)))]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L497-L506` → after: `L253-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L253-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L253-L276) · [Before (L497-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L497-L506)

```diff
-     async function GW() {
-       try {
-         var rr;
-         const {
-           offering: Wr
-         } = await (0, pW.getBillingClient)().getOfferings((0, sr.q)(Yr.f.id).placementId);
-         return null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.packages.find(hW.isPricedPackage)) && void 0 !== rr ? rr : null
-       } catch (Wr) {
-         return console.warn("Billing: loading the rank plan's price failed:", Wr), null
-       }
+   },
+   7335: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ux,
+       g: () => ax
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(89),
+       ox = Hx(3728),
+       fx = Hx(1391),
+       cx = Hx(7306),
+       Tx = Hx(1700),
+       px = Hx(1667),
+       hx = Hx(1772),
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L510-L613` → after: `L282-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L282-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L282-L301) · [Before (L510-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L510-L613)

```diff
-       const {
-         userContext: Wr
-       } = (0, Dr.d)(), {
-         superRankInfo: or
-       } = Wr, xr = (0, NW.usePurchasesAllowed)(), Vr = (0, Tr.Ic)(or), Zr = rr && xr && (Vr || Wr.ranksMayChange), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(!1), [Er, Br] = (0, mr.useState)(null);
-       (0, mr.useEffect)((() => {
-         if (!Zr) return;
-         let rr = !1;
-         const or = () => {
-           Promise.all([(0, pW.getBillingClient)().getSubscriptions(), GW()]).then((or => {
-             let [mr, xr] = or;
-             rr || (Rr({
-               for: Wr,
-               answer: mr,
-               pkg: xr
-             }), Xr(!1))
- ... (88 more removed lines; see GitHub link above)
+       let {
+         onScrolledToEnd: Ex
+       } = xx;
+       const Hx = (0, Kx.useRef)(null),
+         {
+           after: rx
+         } = (0, Px.h)(Hx, "y");
+       return (0, Kx.useEffect)((() => {
+         rx || null === Ex || void 0 === Ex || Ex()
+       }), [rx, Ex]), (0, jx.jsx)("div", {
+         ref: Hx,
+         className: vx()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: rx
+         }),
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L620-L621` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L307) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L620-L621)

```diff
-         showing: or,
-         className: mr
+         onAnswer: Ex
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L623-L683` → after: `L309-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L309-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L309-L323) · [Before (L623-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L623-L683)

```diff
-       const {
-         t: xr,
-         selectedLanguage: Vr
-       } = (0, Rr.v)(), {
-         subscription: gr,
-         loadFailed: nr,
-         busy: Er,
-         errorKey: Br,
-         change: Nr,
-         openManagePage: Ur
-       } = tW(or);
-       if (nr) return (0, Sr.jsx)("div", {
-         className: Zr()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", mr),
-         children: xr("store:subscriptionLoadFailed")
-       });
-       if (null === gr) return null;
- ... (45 more removed lines; see GitHub link above)
+       const [Hx, rx] = (0, Kx.useState)(!1), [vx, Bx] = (0, Kx.useState)(!1), ox = (0, Kx.useCallback)((() => {
+         Bx(!0)
+       }), []);
+       return (0, jx.jsx)(Yx, {
+         close: () => {
+           Ex(!1)
+         },
+         disableExitButton: !0,
+         body: (0, jx.jsxs)(px.l, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+             text: "worldBuilder:publishAsGame",
+             disabled: !Hx,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L685-L689` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L325-L329) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L685-L689)

```diff
-               Nr("resume")
-             },
-             children: xr("store:resumeSubscription")
-           }), pr.cancel && (0, Sr.jsx)(Xr.T, {
-             loading: Er,
+               Ex(!0)
+             }
+           },
+           cancel: {
+             text: "general:cancel",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L691-L712` → after: `L331-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L331-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L331-L341) · [Before (L691-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L691-L712)

```diff
-               Nr("cancel", (() => async function(rr, Wr, or) {
-                 const mr = Date.now() >= rr.info.currentPeriodEnd;
-                 return !0 === await WW.NotificationProvider.showPromptPopup({
-                   title: "store:cancelSubscriptionTitle",
-                   subtitle: mr ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
-                   textOpts: {
-                     title: {
-                       rank: Wr
-                     },
-                     subtitle: {
-                       rank: Wr,
-                       date: or
-                     }
-                   },
-                   confirmText: "store:cancelSubscription",
-                   confirmTooltip: "",
- ... (6 more removed lines; see GitHub link above)
+               Ex(!1)
+             }
+           },
+           children: [(0, jx.jsx)(Gx, {
+             onScrolledToEnd: ox
+           }), (0, jx.jsx)(cx.f, {
+             className: "PublishingPolicyAgree",
+             label: vx ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
+             disabled: !vx,
+             onLabelClick: () => {
+               rx(!Hx)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L714` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L343-L347) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L714)

```diff
-             children: xr("store:cancelSubscription")
+             children: (0, jx.jsx)(cx.b, {
+               checked: Hx,
+               setChecked: rx,
+               disabled: !vx
+             })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L716-L719` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L349) · [Before (L716-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L716-L719)

```diff
-         }), null !== Br && (0, Sr.jsx)("div", {
-           className: "RankSubscriptionManageError SmallTextBold",
-           children: xr(Br)
-         })]
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L766-L773` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L353) · [Before (L766-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L766-L773)

```diff
-     function YW(rr) {
-       let {
-         subscribable: Wr,
-         days: or,
-         price: xr,
-         buying: Vr,
-         onBuyDays: Zr
-       } = rr;
+     function ax() {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L776` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L356) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L776)

```diff
-       } = (0, Rr.v)(), [gr, nr] = (0, mr.useState)(NW.subscriptionsSold), Er = Wr && gr;
+       } = (0, fx.J)(), [Ex, Hx] = (0, Kx.useState)(!1);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L778-L782` → after: `L358-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L358-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L358-L373) · [Before (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L778-L782)

```diff
-         children: [Wr && (0, Sr.jsx)("div", {
-           className: "AccountSettingsSuperRankSubscribe",
-           children: (0, Sr.jsx)(TW.b, {
-             onOfferedChange: nr,
-             source: "accountSettings"
+         children: [(0, jx.jsxs)(hx.ab, {
+           className: "PublishingPolicyLink",
+           onClick: () => {
+             Hx(!0)
+           },
+           children: [(0, jx.jsx)(Tx.c, {
+             name: "shield-halved"
+           }), " ", xx("worldBuilder:publishingPolicy")]
+         }), Ex && (0, jx.jsx)(Yx, {
+           close: () => {
+             Hx(!1)
+           },
+           body: (0, jx.jsx)(px.l, {
+             className: "PublishingPolicyPopup",
+             title: "worldBuilder:publishingPolicy",
+             children: (0, jx.jsx)(Gx, {})
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L800-L803` → after: `L378-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L378-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L378-L404) · [Before (L800-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L800-L803)

```diff
-     var sW = or(37228),
-       yW = or(1776),
-       iW = or(5093),
-       PW = or(3888);
+   },
+   7298: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       g: () => ZE,
+       b: () => PE,
+       c: () => hE,
+       j: () => jE
+     });
+     var Kx = Hx(76),
+       rx = Hx(1662),
+       vx = Hx(1772),
+       Bx = Hx(2105),
+       ox = Hx(1391),
+       fx = Hx(1781),
+       cx = Hx(1670),
+       Tx = Hx(1700),
+ ... (11 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L807` → after: `L408-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L408-L411) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L807)

```diff
-         showing: Wr
+         icon: Ex,
+         title: Hx,
+         disabled: Kx,
+         children: rx
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L809-L838` → after: `L413-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L413-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L413-L436) · [Before (L809-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L809-L838)

```diff
-       const {
-         t: or
-       } = (0, Rr.v)(), {
-         data: mr,
-         failed: xr
-       } = (0, qW.h)(iW.f, Wr);
-       return 0 === (null === mr || void 0 === mr ? void 0 : mr.length) || null === mr && !xr ? null : (0, Sr.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
-         children: [(0, Sr.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: or("paymentHistory:title")
-         }), null === mr && xr && (0, Sr.jsx)("div", {
-           className: "AccountSettingsPaymentHistoryError",
-           children: or("paymentHistory:loadFailed")
-         }), null !== mr && (0, Sr.jsx)("ul", {
-           className: "PaymentHistoryList",
- ... (14 more removed lines; see GitHub link above)
+       return (0, ax.jsxs)(ux.b, {
+         level: 3,
+         surface: "control",
+         className: Px()("ManageCard", {
+           ManageCardDisabled: Kx
+         }),
+         children: [(0, ax.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, ax.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, ax.jsx)(Tx.c, {
+               name: Ex
+             })
+           }), (0, ax.jsx)("div", {
+             children: (0, ax.jsx)("h2", {
+               className: "ManageCardTitle",
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L865-L866` → after: `L443-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L443-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L443-L445) · [Before (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L865-L866)

```diff
-         warning: Wr,
-         subscriptions: or
+         label: Ex,
+         caption: Hx,
+         children: Kx
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L868-L894` → after: `L447-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L447-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L447-L454) · [Before (L868-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L868-L894)

```diff
-       const {
-         t: mr
-       } = (0, Rr.v)();
-       return null !== or && 0 === or.length ? (0, Sr.jsx)(Sr.Fragment, {
-         children: mr(Wr)
-       }) : (0, Sr.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [mr(Wr), null === or && (0, Sr.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: mr("auth:deleteAccountSubscriptionsLoadFailed")
-         }), null !== or && (0, Sr.jsxs)(Sr.Fragment, {
-           children: [(0, Sr.jsx)("div", {
-             className: "DeleteAccountSubtitleNote",
-             children: mr("auth:deleteAccountStoreSubscriptions")
-           }), (0, Sr.jsx)(Vo.c, {
-             className: "DeleteAccountSubtitleLinks",
- ... (11 more removed lines; see GitHub link above)
+       return (0, ax.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, ax.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: Ex
+         }), Kx, Hx && (0, ax.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: Hx
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L901` → after: `L461-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L461-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L461-L464) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L901)

```diff
-         deletion: Wr
+         label: Ex,
+         caption: Hx,
+         disabled: Kx,
+         children: rx
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L910-L914` → after: `L467-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L467-L478) · [Before (L910-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L910-L914)

```diff
-         className: "DeleteAccountSubtitle",
-         children: [or(Wr.message, {
-           date: xr(Wr.erasesAt),
-           until: xr(Wr.keptUntil),
-           reviewDate: xr(Wr.reviewAt)
+         className: Px()("ManageField", {
+           ManageFieldDisabled: Kx
+         }),
+         children: [(0, ax.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, ax.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: Ex
+           }), (0, ax.jsx)("div", {
+             className: "ManageFieldCaption",
+             children: Hx
+           })]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L916-L917` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L480-L481) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L916-L917)

```diff
-           className: "DeleteAccountSubtitleNote",
-           children: or("auth:accountDeletionFooter")
+           className: "ManageFieldControl",
+           children: rx
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L925` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L489-L492) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L925)

```diff
-         showing: Wr
+         schematicData: Kx,
+         updateSchematicData: rx,
+         publishFormEnabled: vx,
+         formEnabled: Bx
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L932-L1015` → after: `L496-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L496-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L496-L680) · [Before (L932-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L932-L1015)

```diff
-       } = (0, Rr.v)(), [Zr, dr] = (0, mr.useState)(!1), [gr, nr] = (0, mr.useState)(null), [Er, Br] = (0, mr.useState)(null), Nr = (0, mr.useRef)(Wr);
-       (0, mr.useEffect)((() => (Nr.current = Wr, () => {
-         Nr.current = !1
-       })), [Wr]);
-       const Ur = xr || Zr,
-         zr = Zr || xr && (null === Er || void 0 === Er ? void 0 : Er.account) === or.whamm;
-       return (0, Sr.jsxs)("div", {
-         className: "AccountSettingsDeleteAccountButtonContainer",
-         children: [(0, Sr.jsxs)(Xr.T, {
-           onClick: async function() {
-             if (!Zr) {
-               dr(!0);
-               try {
-                 const rr = await async function() {
-                   const [rr, Wr] = await Promise.all([QW(), Eo(or)]);
-                   if (!Nr.current) return Wo.b.ok();
- ... (68 more removed lines; see GitHub link above)
+       } = (0, ox.J)(), cx = !vx, Tx = {
+         tpRequests: {
+           isEnabled: () => !Kx.disableTpRequests,
+           JQ: xx => rx("disableTpRequests", !xx)
+         },
+         spawnProtection: {
+           isEnabled: () => !Kx.disableSpawnProtection,
+           JQ: xx => rx("disableSpawnProtection", !xx)
+         },
+         spawnReset: {
+           isEnabled: () => !!Kx.enableSpawnReset,
+           JQ: xx => rx("enableSpawnReset", xx)
+         },
+         smpMarketplace: {
+           isEnabled: () => !!Kx.enableSmpMarketplace,
+           JQ: xx => rx("enableSmpMarketplace", xx)
+ ... (169 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1017-L1025` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L682-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L682-L714) · [Before (L1017-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1017-L1025)

```diff
-       try {
-         const {
-           accountCreatedAt: Wr
-         } = await (0, DW.k)(ur.e.getPlayerProfile(rr, {
-           lowerCaseName: rr.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== Wr && Date.now() - Wr >= 7 * Tr.i
-       } catch (Wr) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Wr), !0
+       const Ex = await
+       function(xx) {
+         return new Promise(((Ex, Hx) => {
+           const Kx = new FileReader;
+           Kx.onload = () => Ex(Kx.result), Kx.onerror = Hx, Kx.readAsDataURL(xx)
+         }))
+       }(xx), Hx = await
+       function(xx) {
+         return new Promise(((Ex, Hx) => {
+           const Kx = new Image;
+           Kx.onload = () => Ex(Kx), Kx.onerror = () => Hx(new Error("Failed to load image")), Kx.src = xx
+         }))
+       }(Ex);
+       if (Hx.naturalHeight > Hx.naturalWidth) throw new Jx;
+       const Kx = 1024 * Ux,
+         {
+ ... (17 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1028-L1030` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L717-L718) · [Before (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1028-L1030)

```diff
-     var Bo = or(4912),
-       No = or(5933),
-       Uo = or(5928);
+     class Jx extends Error {}
+     class ex extends Error {}
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1034` → after: `L723-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L723-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L723-L726) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1034)

```diff
-         showing: Wr
+         schematicId: Hx,
+         hasReadUploadPolicy: rx,
+         onPolicyValidationError: fx,
+         onThumbnailReady: cx
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1038-L1041` → after: `L730-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L730-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L730-L754) · [Before (L1038-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1038-L1041)

```diff
-       } = (0, Rr.v)(), {
-         data: mr,
-         failed: xr
-       } = (0, qW.h)(Bo.b, Wr), Vr = null === mr ? null : (0, Bo.d)(mr);
+       } = (0, ox.J)(), [Zx, jx] = (0, Kx.useState)(null), [Yx, Sx] = (0, Kx.useState)(""), [dx, Gx] = (0, Kx.useState)(""), [ux, Rx] = (0, Kx.useState)(!0), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useRef)(!1), [Qx, nx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(!1 … [truncated]
+         getRootProps: Ix,
+         getInputProps: lx,
+         isDragActive: yx
+       } = (0, qx.d)({
+         accept: {
+           "image/*": [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"]
+         },
+         multiple: !1,
+         onDrop: async xx => {
+           if (0 === xx.length) return;
+           const Ex = xx[0],
+             Hx = ++Vx.current;
+           nx(null), Dx(!1), jx(null), Sx(Ex.name);
+           try {
+             const xx = await Mx(Ex);
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1043-L1076` → after: `L756-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L756-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L756-L778) · [Before (L1043-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1043-L1076)

```diff
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, Sr.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: or("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === Vr && !xr && (0, Sr.jsx)(Ar.d, {}), null === Vr && xr && (0, Sr.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
-           children: [or("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Sr.jsx)(Xr.e, {
-             className: "SmallTextLight",
-             onClick: () => {
-               Bo.b.refresh()
-             },
-             children: or("general:tryAgain")
-           })]
-         }), 0 === (null === Vr || void 0 === Vr ? void 0 : Vr.length) && (0, Sr.jsx)("div", {
-           className: "BlockedAndIgnoredPlayersEmpty",
-           children: or("settingsMenu:noBlockedOrIgnoredPlayers")
- ... (18 more removed lines; see GitHub link above)
+         className: "ThumbnailUploadContainer",
+         children: [(0, ax.jsxs)("div", {
+           ...Ix({
+             className: Px()("ThumbnailUploadDropzone", {
+               ActiveDrag: yx,
+               ValidationError: Ox
+             })
+           }),
+           children: [(0, ax.jsx)("input", {
+             ...lx()
+           }), !yx && kx ? (0, ax.jsxs)(ax.Fragment, {
+             children: [(0, ax.jsxs)("div", {
+               className: "ThumbnailAspectPreviews",
+               children: [(0, ax.jsxs)("div", {
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, ax.jsx)("div", {
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1078-L1079` → after: `L780-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L780-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L780-L792) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1078-L1079)

```diff
-                 },
-                 children: or(Uo.i[xr].text)
+                 })]
+               }), (0, ax.jsxs)("div", {
+                 className: "ThumbnailAspectPreview",
+                 children: [(0, ax.jsx)("div", {
+                   className: "ThumbnailAspectLabel",
+                   children: "16:9"
+                 }), (0, ax.jsx)("div", {
+                   className: "ThumbnailAspectFrame Wide",
+                   children: (0, ax.jsx)("img", {
+                     src: kx,
+                     alt: "16:9 preview"
+                   })
+                 })]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1081-L1082` → after: `L794-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L794-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L794-L862) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1081-L1082)

```diff
-             }, Wr)
-           }))
+             }), (0, ax.jsxs)("div", {
+               children: [(0, ax.jsx)("div", {
+                 className: "ThumbnailUploadInstructions Active",
+                 children: Ux
+               }), (0, ax.jsx)("div", {
+                 className: "ThumbnailUploadInstructions Preview",
+                 children: hx("thumbnail:preview")
+               })]
+             })]
+           }) : (0, ax.jsxs)(ax.Fragment, {
+             children: [(0, ax.jsx)("div", {
+               className: "ThumbnailUploadIcon",
+               children: (0, ax.jsx)(Tx.c, {
+                 name: "image"
+               })
+             }), (0, ax.jsx)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1086-L1087` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L866-L868) · [Before (L1086-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1086-L1087)

```diff
-     const Do = (0, mr.memo)((function(rr) {
-       var Wr, or;
+     const Lx = 2e3;
+ 
+     function Ox(xx) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1089-L1090` → after: `L870-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L870-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L870-L873) · [Before (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1089-L1090)

```diff
-         showing: xr,
-         inGame: Vr
+         schematicId: Ex,
+         ownedThumbnailCount: Hx,
+         onClose: rx,
+         onThumbnailReady: vx
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1093-L1191` → after: `L876-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L876-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L876-L922) · [Before (L1093-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1093-L1191)

```diff
-         t: gr,
-         selectedLanguage: nr
-       } = (0, Rr.v)(), {
-         hideSocialLocationFrom: Er
-       } = (0, wr.s)(["hideSocialLocationFrom"]), Br = (0, NW.usePurchasesAllowed)(), Nr = (0, ro.i)();
-       (0, BW.i)();
-       const Ur = (0, zr.d)(),
-         {
-           userContext: pr,
-           isUserContextUpdating: Kr
-         } = (0, Dr.d)(),
-         [Lr, Qr] = (0, mr.useState)(null !== (Wr = pr.getPlayerName()) && void 0 !== Wr ? Wr : ""),
-         [Fr, ar] = (0, mr.useState)(null),
-         Or = (0, Tr.rc)((0, Rr.l)(nr.code, "general:timeLeft"), pr.superRankInfo),
-         kr = null === (or = HW(xr)) || void 0 === or ? void 0 : or.text,
-         jr = Date.now(),
- ... (83 more removed lines; see GitHub link above)
+         t: Bx
+       } = (0, ox.J)(), {
+         userContext: cx
+       } = (0, Fx.c)(), [hx, Zx] = (0, Kx.useState)(!1), [jx, Yx] = (0, Kx.useState)(!1), [Sx, dx] = (0, Kx.useState)(!1), Gx = (0, Kx.useRef)(), {
+         loading: ux,
+         eligibility: Rx
+       } = (0, Ix.c)(), tx = (0, Ix.e)();
+       (0, Kx.useEffect)((() => () => {
+         clearTimeout(Gx.current)
+       }), []);
+       const Ax = [];
+       cx.isLoggedIn() || Ax.push(Bx("thumbnail:mustBeLoggedInToUpload")), Hx >= px.N && Ax.push(Bx("thumbnail:thumbnailLimitReachedPleaseDelete", {
+         max: px.N
+       }));
+       const bx = null === Rx || void 0 === Rx ? void 0 : Rx.thumbnailUploadWait;
+       if (bx && Ax.push(tx("accountAge" === bx.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", bx.until)), !hx && Ax.length > 0) return (0, ax.jsxs)(ax.Fragment, {
+ ... (31 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1193-L1195` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L924-L925) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1193-L1195)

```diff
-           ref: fW,
-           className: Zr()("AccountSettingsLockable", {
-             AccountSettingsLocked: Vr
+           className: Px()("ThumbnailUploaderInner", {
+             ThumbnailUploaderSuccess: hx
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1197-L1199` → after: `L927-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L927-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L927-L928) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1197-L1199)

```diff
-           "data-pad-ignore": Vr || void 0,
-           children: [(0, Sr.jsxs)("div", {
-             className: "SettingBox SetAccountNameDiv SmallTextLight",
+           children: [hx && (0, ax.jsxs)("div", {
+             className: "ThumbnailUploadSuccessOverlay",
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1201-L1296` → after: `L930-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L930-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L930-L936) · [Before (L1201-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1201-L1296)

```diff
-               className: "AccountSettingsLabel AccountSettingsNameLabel",
-               children: [gr("homePage:discordNamePopupTitle"), (0, Sr.jsxs)(vr.LinkPreserveSearch, {
-                 className: "AccountSettingsViewProfile",
-                 to: (0, Jr.f)({
-                   name: pr.getPlayerName()
-                 }),
-                 onClick: () => {
-                   wr.d.set({
-                     openEverythingMenuName: null
-                   })
-                 },
-                 children: [(0, Sr.jsx)(dr.e, {
-                   name: "arrow-up-right-from-square"
-                 }), " ", gr("profileCard:viewProfile")]
-               })]
-             }), (0, Sr.jsxs)("div", {
- ... (80 more removed lines; see GitHub link above)
+               className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
+               children: [(0, ax.jsx)(Tx.c, {
+                 name: "check"
+               }), (0, ax.jsx)(Vx.e, {})]
+             }), (0, ax.jsx)("div", {
+               className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
+               children: Bx("thumbnail:thumbnailUploaded")
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1299-L1316` → after: `L939-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L939-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L939-L951) · [Before (L1299-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1299-L1316)

```diff
-             className: "SettingBox",
-             children: [(0, Sr.jsx)("div", {
-               className: "AccountSettingsLabel",
-               children: gr(hW ? "auth:loginOrSwitchAccount" : "auth:login")
-             }), (0, Sr.jsx)(Hr.d, {
-               showProgressUpdateMessage: !0,
-               screenLocksInGame: !0,
-               withLostAccountLink: !0
-             }), lr.featureFlags.useLogin && (null !== pr.loggedInInfo || pr.isLoggedIn()) && (0, Sr.jsxs)(Sr.Fragment, {
-               children: [(0, Sr.jsx)("div", {
-                 className: "AccountSettingsLoginDivider"
-               }), (0, Sr.jsxs)(Xr.T, {
-                 onClick: () => {
-                   (0, Gr.e)(pr.whamm)
-                 },
-                 analyticsClick: {
- ... (2 more removed lines; see GitHub link above)
+             className: "ThumbnailUploaderBody",
+             children: [(0, ax.jsxs)("div", {
+               className: "ThumbnailUploaderLeft",
+               children: [(0, ax.jsx)("h3", {
+                 className: "SchematicPopupSubtitle",
+                 children: Bx("thumbnail:chooseImage", {
+                   maxSizeKb: Ux
+                 })
+               }), (0, ax.jsx)(mx, {
+                 schematicId: Ex,
+                 hasReadUploadPolicy: jx,
+                 onPolicyValidationError: () => {
+                   dx(!0)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1318-L1321` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L953-L955) · [Before (L1318-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1318-L1321)

```diff
-                 className: "AccountSettingsSignedInButton",
-                 children: [(0, Sr.jsx)(dr.e, {
-                   name: "right-from-bracket"
-                 }), gr("auth:signOut")]
+                 onThumbnailReady: async (xx, Ex, Hx) => {
+                   await vx(xx, Ex, Hx), Zx(!0), Gx.current = setTimeout(rx, Lx)
+                 }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1346-L1407` → after: `L958-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L958-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L958-L977) · [Before (L1346-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1346-L1407)

```diff
-               className: "AccountSettingsSuperRankProlongContainer",
-               children: [(0, Sr.jsxs)(Xr.n, {
-                 className: "AccountSettingsSuperRankProlong",
-                 onClick: () => {
-                   (0, MW.n)({
-                     mode: "self",
-                     source: "accountSettings",
-                     openItem: "superRank"
-                   })
-                 },
-                 children: [(0, Sr.jsx)(sr.k, {}), gr(null !== zW ? "store:upgradeToHyperRank" : mW.getKey)]
-               }), null !== zW && (0, Sr.jsx)(dW, {
-                 className: "AccountSettingsSuperRankProlong"
-               }), gW]
-             }), (0, Sr.jsx)(ro.e, {
-               ...Nr
- ... (46 more removed lines; see GitHub link above)
+               className: "ThumbnailUploadPolicy",
+               children: [(0, ax.jsx)("h3", {
+                 className: "ThumbnailUploadPolicyTitle",
+                 children: Bx("thumbnail:uploadPolicy")
+               }), (0, ax.jsx)(lx.c, {
+                 allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
+                 notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
+               }), (0, ax.jsxs)("label", {
+                 className: Px()("ThumbnailUploadCheckbox Policy", {
+                   ValidationError: Sx && !jx
+                 }),
+                 children: [(0, ax.jsx)(gx.d, {
+                   checked: jx,
+                   onChange: xx => {
+                     Yx(xx.target.checked)
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1428` → after: `L985-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L985-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L985-L990) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1428)

```diff
-     function Ao() {
+     function Wx(xx) {
+       let {
+         imageUrl: Ex,
+         thumbnailName: Hx,
+         onClose: Kx
+       } = xx;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1431-L1583` → after: `L993-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L993-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L993-L1007) · [Before (L1431-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1431-L1583)

```diff
-       } = (0, Rr.v)();
-       return (0, Fo.j)("localPlayerAlive") ? (0, Sr.jsx)(ao.b, {
-         icon: "camera-alt",
-         title: rr("screenshotMode:title"),
-         sub: rr("screenshotMode:entrySub"),
-         onClick: Co.h
-       }) : null
-     }
-     var fo = or(37280);
-     const wo = (0, mr.memo)((function(rr) {
-         let {
-           inGame: Wr
-         } = rr;
-         const {
-           t: or,
-           selectedLanguage: mr
- ... (137 more removed lines; see GitHub link above)
+       } = (0, ox.J)();
+       return (0, ax.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, ax.jsx)(yx.e, {
+           children: rx("thumbnail:deleteThumbnail")
+         }), (0, ax.jsxs)(ux.b, {
+           level: 3,
+           className: "ThumbnailDeleteConfirmImageContainer",
+           children: [null !== Ex && (0, ax.jsx)("img", {
+             className: "ThumbnailDeleteConfirmImage",
+             src: Ex,
+             alt: Hx
+           }), (0, ax.jsx)("div", {
+             className: "ThumbnailGridItemLabel",
+             children: Hx
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1585-L1608` → after: `L1009-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1009-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1009-L1019) · [Before (L1585-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1585-L1608)

```diff
-         })
-       })),
-       Oo = (0, mr.memo)((function() {
-         const {
-           t: rr
-         } = (0, Rr.v)(), {
-           soundVolume: Wr,
-           musicVolume: or,
-           clientEscMenuOptions: mr
-         } = (0, wr.s)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
-         return (0, Sr.jsxs)("div", {
-           className: "SettingsMenuRightInner",
-           children: [(0, Sr.jsx)(fr.i, {
-             name: rr("settingsMenu:musicVolume"),
-             min: 0,
-             max: 1,
- ... (8 more removed lines; see GitHub link above)
+         }), (0, ax.jsx)("div", {
+           className: "ThumbnailDeleteConfirmSubtitle",
+           children: rx("thumbnail:deleteThumbnailConfirmation")
+         }), (0, ax.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmButtons",
+           children: [(0, ax.jsxs)(vx.W, {
+             className: "ThumbnailDeleteConfirmButton",
+             onClick: () => Kx(!0),
+             children: [(0, ax.jsx)(Tx.c, {
+               name: "trash-can"
+             }), " ", rx("general:delete")]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1610-L1629` → after: `L1021-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1021-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1021-L1023) · [Before (L1610-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1610-L1629)

```diff
-             name: rr("settingsMenu:soundEffectsVolume"),
-             min: 0,
-             max: 1,
-             step: .01,
-             initValue: Wr,
-             onChange: rr => {
-               wr.d.set({
-                 soundVolume: Math.round(100 * rr) / 100
-               })
-             },
-             format: rr => rr.toFixed(2)
-           }), (0, Sr.jsx)(fr.b, {
-             label: rr("settingsMenu:showSoundDirections"),
-             checked: mr.showSoundDirections,
-             onClick: rr => {
-               wr.d.setClientEscMenuOptions({
- ... (4 more removed lines; see GitHub link above)
+             className: "ThumbnailDeleteConfirmButton",
+             onClick: () => Kx(!1),
+             children: rx("general:cancel")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1631-L1642` → after: `L1025-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1025-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1025-L1066) · [Before (L1631-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1631-L1642)

```diff
-         })
-       }));
-     var ko = or(1048),
-       ho = or(1725),
-       co = or(2821),
-       bo = or(2804),
-       Go = or(2635);
-     const to = {
-       app: "notificationSettings:pushTargetsApp",
-       browser: "notificationSettings:pushTargetsBrowser",
-       msnPlay: "notificationSettings:pushTargetsMsnPlay"
-     };
+         })]
+       })
+     }
+     var ix = Hx(142);
+     const zx = ["thumbnail:policyFollowGuidelines"],
+       Nx = {
+         "custom-game-bad-thumbnail": {
+           policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
+           example: null,
+           fix: "thumbnail:rejectionBadThumbnailFix"
+         },
+         "thumbnail-random-irrelevant-content": {
+           policyRows: ["thumbnail:policyMustReflectGame"],
+           example: "thumbnail:rejectionIrrelevantExample",
+           fix: "thumbnail:rejectionIrrelevantFix"
+         },
+ ... (26 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1644` → after: `L1068-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1068-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1068-L1073) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1644)

```diff
-     function eo() {
+     function Cx(xx) {
+       let {
+         rejectedThumbnails: Ex,
+         isAcknowledging: Hx,
+         onAcknowledge: Kx
+       } = xx;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1647-L1665` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1076) · [Before (L1647-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1647-L1665)

```diff
-       } = (0, Rr.v)(), Wr = (0, Go.d)(), {
-         mobilePushNotificationsCanAsk: or
-       } = (0, wr.s)(["mobilePushNotificationsCanAsk"]), [xr, Vr] = (0, mr.useState)(null), [Zr, dr] = (0, mr.useState)(!1), [gr, nr] = (0, mr.useState)(null), [Er, Br] = (0, mr.useState)(!1), Nr = (0, mr.useCallback)((() => {
-         (0, co.d)().then((rr => {
-           Wr.current && (Vr(rr), dr(!1))
-         })).catch((rr => {
-           console.error("Failed to load push notification targets:", rr), Wr.current && dr(!0)
-         }))
-       }), [Wr]), Ur = (0, mr.useCallback)((() => {
-         (0, bo.g)().then((rr => {
-           Wr.current && nr((() => rr))
-         }))
-       }), [Wr]);
-       (0, mr.useEffect)((() => {
-         Nr()
-       }), [Nr]), (0, mr.useEffect)((() => {
- ... (3 more removed lines; see GitHub link above)
+       } = (0, ox.J)();
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1667` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1078) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1667)

```diff
-         className: "SettingBox PushNotificationSettings",
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1669-L1697` → after: `L1080-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1080-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1080-L1088) · [Before (L1669-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1669-L1697)

```diff
-           className: "SliderText",
-           children: rr("notificationSettings:pushNotifications")
-         }), null === xr && Zr && (0, Sr.jsx)("div", {
-           className: "PushNotificationSettingsText",
-           children: rr("notificationSettings:pushTargetsLoadFailed")
-         }), null !== xr && 0 === zr.length && (0, Sr.jsx)("div", {
-           className: "PushNotificationSettingsText",
-           children: rr("notificationSettings:pushTargetsNone")
-         }), zr.length > 0 && (0, Sr.jsx)("ul", {
-           className: "PushNotificationSettingsTargets",
-           children: zr.map((Wr => {
-             var or;
-             return (0, Sr.jsx)("li", {
-               children: rr(to[Wr], {
-                 count: null !== (or = null === xr || void 0 === xr ? void 0 : xr[Wr]) && void 0 !== or ? or : 0
-               })
- ... (13 more removed lines; see GitHub link above)
+           className: "ThumbnailRejectionNoticeTitle",
+           children: rx("thumbnail:rejectedByModerators")
+         }), Ex.map((xx => (0, ax.jsx)(sx, {
+           rejected: xx
+         }, xx.thumbnail.id))), (0, ax.jsx)(vx.m, {
+           className: "ThumbnailRejectionNoticeButton",
+           onClick: Kx,
+           disabled: Hx,
+           children: Hx ? (0, ax.jsx)(fx.d, {}) : rx("thumbnail:gotIt")
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1710-L1719` → after: `L1094-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1094-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1094-L1098) · [Before (L1710-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1710-L1719)

```diff
-       return async function(rr) {
-         if (rr.remindersOn || (0, wr.h)(wr.d.get("gameState"))) return null;
-         const Wr = await qo();
-         if (null !== Jo.g.getItem(Wr)) return null;
-         const [or, mr] = await Promise.all([(0, bo.g)().catch((rr => (console.error("Couldn't tell whether this device can take push notifications:", rr), null))), uo()]);
-         if (null === or && !mr) return null;
-         if (null !== or && ((0, vo.d)() || (0, bo.j)())) return null;
-         return {
-           askedKey: Wr,
-           requester: or
+       var Ex;
+       let {
+         rejected: {
+           thumbnail: Hx,
+           rejection: Kx
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1721` → after: `L1100-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1100-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1100-L1141) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1721)

```diff
-       }(rr).catch((rr => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", rr), null)))
+       } = xx;
+       const {
+         t: rx
+       } = (0, ox.J)(), vx = null !== (Ex = (0, ix.b)(Nx, Kx.policyId)) && void 0 !== Ex ? Ex : Nx["custom-game-bad-thumbnail"], Bx = new Date(Kx.at).toLocaleDateString();
+       return (0, ax.jsxs)("div", {
+         className: "RejectedThumbnail",
+         children: [(0, ax.jsxs)("div", {
+           className: "RejectedThumbnailImage",
+           children: [null !== Hx.preview && (0, ax.jsx)("img", {
+             src: Hx.preview,
+             alt: Hx.name
+           }), null === Hx.preview && (0, ax.jsx)(Tx.c, {
+             name: "image-slash"
+           })]
+         }), (0, ax.jsxs)("div", {
+           className: "RejectedThumbnailDetails",
+ ... (26 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1724-L1725` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1145-L1146) · [Before (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1724-L1725)

```diff
-     function uo() {
-       return (0, co.d)().then((rr => rr.app + rr.browser + rr.msnPlay > 0), (rr => (console.error("Couldn't tell where push notifications reach this account:", rr), !0)))
+     function EE(xx) {
+       return null !== xx.preview ? xx.preview : xx.approved ? `${xE.clientSideServerUrls.s3Url}/${(0,nx.i)(xx.id)}` : null
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1727-L1735` → after: `L1148-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1148-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1148-L1154) · [Before (L1727-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1727-L1735)

```diff
-     async function To(rr) {
-       const Wr = (0, Io.w)({
-           remindersOn: !0
-         }),
-         or = null === rr ? Promise.resolve() : rr(),
-         [mr, xr] = await Promise.allSettled([Wr, or]);
-       "rejected" === mr.status && console.error("Failed to turn on Lucky Skin Block reminders:", mr.reason), "rejected" === xr.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", xr.reason), "rejected" !== mr.status && "rejected" !== xr … [truncated]
-         translationKey: "dailyDrop:remindFailed"
-       })
+ 
+     function HE(xx) {
+       return null !== xx.pendingKey ? {
+         pendingKey: xx.pendingKey
+       } : {
+         thumbnailId: xx.id
+       }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1764-L1765` → after: `L1160-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1160-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1160-L1163) · [Before (L1764-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1764-L1765)

```diff
-         setting: Wr,
-         value: or
+         schematicData: Bx,
+         updateSchematicData: cx,
+         publishFormEnabled: px,
+         onClose: hx
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1769-L1853` → after: `L1167-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1167-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1167-L1170) · [Before (L1769-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1769-L1853)

```diff
-       } = (0, Rr.v)(), Vr = (0, Go.d)(), [dr, gr] = (0, mr.useState)(null), [Xr, nr] = (0, mr.useState)(!1), [Er, Br] = (0, mr.useState)(null);
-       return (0, mr.useEffect)((() => {
-         "remindersOn" === Wr && (0, bo.g)().then((rr => {
-           Vr.current && Br((() => rr))
-         }), (rr => {
-           console.error("Couldn't tell whether this device can take push notifications:", rr)
-         }))
-       }), [Wr, Vr]), (0, Sr.jsx)(fr.b, {
-         className: Zr()({
-           DailyDropSettingFailed: Xr
-         }),
-         label: xr(so[Wr].label),
-         checked: null !== dr && void 0 !== dr ? dr : or,
-         note: Xr ? xr("dailyDrop:settingFailed") : void 0,
-         onClick: rr => {
-           null === dr && (gr(rr), nr(!1), rr && null !== Er && Er().catch((rr => {
- ... (69 more removed lines; see GitHub link above)
+       } = (0, ox.J)(), {
+         userContext: jx,
+         isUserContextUpdating: Yx
+       } = (0, Fx.c)(), Sx = (0, Dx.b)(), [dx, Gx] = (0, Kx.useState)([]), [Rx, tx] = (0, Kx.useState)([]), [Ax, bx] = (0, Kx.useState)(!0), [Qx, nx] = (0, Kx.useState)(!1), [qx, gx] = (0, Kx.useState)(null !== (Ex = Bx.customThumbnailId) && void 0 !== Ex ? Ex : null), [Vx, Ix] =  … [truncated]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1855-L1888` → after: `L1172-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1172-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1172-L1195) · [Before (L1855-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1855-L1888)

```diff
-     function gm() {
-       const {
-         t: rr
-       } = (0, Rr.v)(), {
-         clientEscMenuOptions: Wr
-       } = (0, wr.s)(["clientEscMenuOptions"]), or = (0, Rm.i)(Zm.q), xr = (0, mr.useRef)({
-         landscape: !1,
-         portrait: !1
-       });
-       xr.current.landscape ||= (0, dm.c)(), xr.current.portrait ||= (0, dm.d)();
-       const Vr = function(rr, Wr, or) {
-         return rr ? Wr ? ["portrait", "landscape"] : ["portrait"] : or ? ["landscape", "portrait"] : ["landscape"]
-       }(or, xr.current.landscape, xr.current.portrait);
-       return (0, Sr.jsx)(Sr.Fragment, {
-         children: Vr.map((or => {
-           const mr = function(rr) {
- ... (18 more removed lines; see GitHub link above)
+       function ex(xx, Ex) {
+         Mx.current && (clearTimeout(Mx.current), Mx.current = null), Ix(xx), null !== xx && Ex && (Mx.current = setTimeout((() => {
+           Ix(null), Mx.current = null
+         }), 5e3))
+       }(0, Kx.useEffect)((() => () => {
+         clearTimeout(kx.current), clearTimeout(Mx.current)
+       }), []);
+       const mx = (0, Kx.useCallback)((() => {
+         bx(!0), wx.d.getOwnedThumbnails(jx).then((xx => {
+           const Ex = [],
+             Hx = [];
+           for (const Kx of xx.thumbnails) Kx.rejection ? Ex.push({
+             thumbnail: Kx,
+             rejection: Kx.rejection
+           }) : Hx.push(Kx);
+           Ex.sort(((xx, Ex) => Ex.rejection.at - xx.rejection.at)), Hx.sort(((xx, Ex) => {
+ ... (8 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1890-L1903` → after: `L1197-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1197-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1197-L1205) · [Before (L1890-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1890-L1903)

```diff
-       })
-     }
-     var Xm = or(37282);
-     var nm = or(2280),
-       Sm = or(6241),
-       Em = or(6144);
-     const Bm = new Map([
-       ["chunkHorizAddDist", "horizontal"],
-       ["chunkVertAddDist", "vertical"]
-     ]);
- 
-     function Nm(rr) {
-       return Bm.has(rr) ? Qr.gameBridge.lookup("qL", null) : null
-     }
+       }), [jx]);
+       async function Lx(xx, Ex, Hx) {
+         return wx.d.uploadSchematicThumbnail(jx, xx, Ex, Hx).then((() => {
+           ex({
+             text: Zx("thumbnail:uploadedAwaitingModeration"),
+             type: "success"
+           }, !0), mx()
+         }))
+       }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1905-L1909` → after: `L1207-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1207-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1207-L1224) · [Before (L1905-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1905-L1909)

```diff
-     function Um(rr) {
-       if (!(0, xm.E)(wr.d.get("clientEscMenuOptions")[rr])) return wr.d.get("clientEscMenuOptions")[rr];
-       const Wr = Nm(rr);
-       return null !== Wr ? Wr[Bm.get(rr)] : Jo.g.getItem(rr)
-     }
+       function ix() {
+         yx.current = Date.now(), kx.current = null;
+         const xx = Ux.current;
+         Ux.current = null, ex({
+           text: Zx("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), wx.d.setSchematicThumbnail(jx, Bx.schematicId, xx).then((() => {
+           Sx.current && (ex({
+             text: Zx("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), lx.current = xx, cx("customThumbnailId", xx), cx("customThumbnailBlurhash", void 0), cx("customThumbnailVariants", void 0))
+         })).catch((xx => {
+           Sx.current && (ex({
+             text: xx.errorMessageForUser ? Zx(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Zx("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), gx(lx.current))
+ ... (2 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1911-L1912` → after: `L1226-L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1226-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1226-L1388) · [Before (L1911-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1911-L1912)

```diff
-     function zm(rr, Wr, or) {
-       return null !== or && rr >= Wr && or > rr
+       function zx(xx) {
+         gx(xx), Ux.current = xx;
+         const Ex = Date.now() - yx.current;
+         Ex >= 1e3 ? ix() : (ex({
+           text: Zx("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), kx.current || (kx.current = setTimeout((() => {
+           ix()
+         }), 1e3 - Ex)))
+       }
+       return (0, Kx.useEffect)((() => {
+         !1 === Yx && mx()
+       }), [Yx, mx]), (0, ax.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, ax.jsxs)("div", {
+           className: "SectionTitle",
+ ... (147 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1916-L1932` → after: `L1396-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1396-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1396-L1404) · [Before (L1916-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1916-L1932)

```diff
-       let Wr, or = null;
-       const mr = {
-         own(mr) {
-           const xr = function(rr, Wr) {
-             if ((0, xm.E)(Jo.g.getItem(rr))) return null;
-             const or = "vertical" === Bm.get(rr) ? 1 : 0;
-             return (0, nm.h)((0, Sm.f)()[or], Wr[or], (0, Po.c)(Wr)[or])
-           }(rr, mr);
-           return void 0 !== Wr && xr === Wr || (or = xr), or
-         },
-         toSave(rr, or, xr) {
-           const Vr = mr.own(xr);
-           return Wr = zm(rr, or, Vr) ? Vr : rr, Wr
-         }
-       };
-       return mr
- ... (1 more removed lines; see GitHub link above)
+       let {
+         schematicData: Ex,
+         setTexturePack: Hx,
+         initializeTexturePack: rx,
+         publishFormEnabled: vx
+       } = xx;
+       const {
+         t: Bx
+       } = (0, ox.J)(), [fx, cx] = (0, Kx.useState)(null), [Tx, px] = (0, Kx.useState)(null), [hx, Zx] = (0, Kx.useState)(!1), jx = (0, Dx.b)(), Yx = vx && !hx, Sx = Ex.customTexturePackKey;
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1934-L1937` → after: `L1406-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1406-L1408) · [Before (L1934-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1934-L1937)

```diff
-     function pm(rr, Wr, or) {
-       return mr => {
-         const xr = Wr.own(or);
-         return zm(mr, rr, xr) ? `\u2066${`${xr}\xa0\u2192\xa0${mr}`}\u2069` : String(mr)
+       function dx(xx) {
+         var Ex;
+         cx(xx.metaData.id), px(null !== (Ex = xx.metaData.fromFolderName) && void 0 !== Ex ? Ex : null), (xx.metaData.id !== rE.l.CUSTOM || xx.metaData.fromFolderName) && Hx(xx)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1941-L1951` → after: `L1456-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1456-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1456-L1497) · [Before (L1941-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1941-L1951)

```diff
-     function Km(rr, Wr) {
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wr;
-       if ("useTouchControls" === rr) return void(0, Em.e)(Wr);
-       rr in wr.d.get("clientEscMenuOptions") && wr.d.setClientEscMenuOptions({
-         [rr]: Wr
-       });
-       const mr = Nm(rr);
-       null !== mr && Qr.gameBridge.send("setChunkAddDistance", {
-         ...mr,
-         [Bm.get(rr)]: Wr
-       }), Jo.g.setItem(rr, or)
+     function TE(xx) {
+       var Ex;
+       let {
+         gameCategory: Hx,
+         setGameCategory: Kx,
+         disabled: rx
+       } = xx;
+       const Bx = null !== (Ex = (0, Zx.ib)(Hx)) && void 0 !== Ex ? Ex : "other";
+       return (0, ax.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, ax.jsx)(Sx.f, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: rx,
+           children: (0, ax.jsx)(dx.d, {
+             options: Zx._.map((xx => ({
+ ... (26 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1953-L1954` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1499) · [Before (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1953-L1954)

```diff
-     var Lm = or(6249),
-       lm = or(37293);
+     var pE = Hx(7335);
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1956-L1957` → after: `L1501-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1501-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1501-L1505) · [Before (L1956-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1956-L1957)

```diff
-     function Qm() {
-       var rr;
+     function hE(xx) {
+       let {
+         editor: Ex,
+         onClose: Hx
+       } = xx;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1960-L1984` → after: `L1508-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1508-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1508-L1566) · [Before (L1960-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1960-L1984)

```diff
-       } = (0, Rr.v)(), {
-         clientEscMenuOptions: or
-       } = (0, wr.s)(["clientEscMenuOptions"]), [xr, Vr] = (0, mr.useState)(!1), [Zr, dr] = (0, mr.useState)(!1), gr = () => {
-         Vr((0, lm.t)()), dr((0, Lm.d)("pixelScale"))
-       };
-       (0, mr.useEffect)((() => (gr(), (0, lm.C)(gr))), []), (0, ho.e)("appManagerUpdated|clientEscMenuOptions", gr);
-       const Xr = or.pixelSmoothing && (Zr || xr) ? (0, Sr.jsx)(Fm, {
-         on: !Zr
-       }) : null;
-       return (0, Sr.jsx)(fr.i, {
-         name: Wr("settingsMenu:pixelScale"),
-         min: 1,
-         max: 8,
-         step: 1,
-         initValue: null !== (rr = or.pixelScale) && void 0 !== rr ? rr : 1,
-         onChange: rr => {
- ... (9 more removed lines; see GitHub link above)
+       } = (0, ox.J)(), {
+         schematicData: rx,
+         updateSchematicData: vx,
+         publishFormEnabled: fx,
+         formEnabled: cx
+       } = Ex;
+       return (0, ax.jsxs)(ax.Fragment, {
+         children: [(0, ax.jsxs)(Rx, {
+           icon: "pen-to-square",
+           title: Kx("worldBuilder:basicsSection"),
+           disabled: !cx,
+           children: [(0, ax.jsx)(tx, {
+             label: Kx("general:name"),
+             caption: Kx("worldBuilder:schematicNameTagsHint"),
+             children: (0, ax.jsx)(Bx.b, {
+               className: "SchematicPageName",
+ ... (43 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1990` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1572) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1990)

```diff
-         on: Wr
+         editor: Ex
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1994-L2004` → after: `L1576-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1576-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1576-L1608) · [Before (L1994-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L1994-L2004)

```diff
-       } = (0, Rr.v)();
-       return (0, Sr.jsx)(Xr.cb, {
-         ariaLabel: or("settingsMenu:pixelScaleAutoLabel"),
-         active: Wr,
-         pressed: Wr,
-         onClick: () => {
-           Wr ? (0, Lm.g)("pixelScale") : ((0, Lm.b)("pixelScale"), wr.d.setClientEscMenuOptions({
-             pixelScale: (0, lr.getDeviceDefaultPixelScale)()
-           })), (0, lm.d)()
-         },
-         children: or("settingsMenu:pixelScaleAuto")
+       } = (0, ox.J)(), {
+         schematicData: Kx,
+         formEnabled: rx,
+         hasUnsavedChanges: Bx,
+         publishSuspendedUntil: px
+       } = Ex, hx = (0, Ix.h)(), Px = !0 === Kx.gamePublished ? px : null, Zx = rx && Bx && null === Px;
+       return (0, ax.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== Px && (0, ax.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: hx(Px)
+         }), rx && Bx && null === Px && (0, ax.jsxs)("div", {
+           className: "SchematicPageFooterStatus",
+           children: [(0, ax.jsx)("span", {
+             className: "SchematicPageFooterStatusDot"
+           }), Hx("worldBuilder:unsavedChanges")]
+ ... (17 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2014-L2017` → after: `L1614-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1614-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1614-L1618) · [Before (L2014-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2014-L2017)

```diff
-         minChunkAddDist: dr,
-         getValue: gr,
-         onChange: Xr,
-         setApplySettingsCallback: nr
+         schematic: Ex,
+         onSchematicUpdate: Hx,
+         onClose: rx,
+         inSourceWorld: Bx,
+         presetGameCategory: fx
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2021-L2169` → after: `L1622-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1622-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1622-L1646) · [Before (L2021-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2021-L2169)

```diff
-       } = (0, Rr.v)(), {
-         clientEscMenuOptions: Br
-       } = (0, wr.s)(["clientEscMenuOptions", "showDistantNametags"]), Nr = (0, mr.useRef)(Br.antiAliasing), Ur = (0, mr.useRef)(Br.useWebGpu), [zr, Dr] = (0, mr.useState)(null), [pr, Lr] = (0, mr.useState)(!1), [Qr, Fr] = (0, mr.useState)((() => (0, mm.g)(lr.featureFlags.settings … [truncated]
-       (0, mr.useEffect)((() => {
-         let rr = !1;
-         return (0, lr.hasUsableWebGpuAdapter)().then((async Wr => {
-           const or = !Wr && await (0, Am.f)();
-           rr || (Dr(Wr || or), Lr(or))
-         })), (0, mm.j)(lr.featureFlags.settings.canUseShaderPacks) && (0, om.f)().then((async Wr => {
-           const mr = null !== Wr && await async function(rr) {
-             const [{
-               isShaderPackActive: Wr
-             }, {
-               loadPageShaderPackCompiler: mr
-             }] = await Promise.all([or.e(176).then((() => or(8866))), Promise.all([or.e(104), or.e(171)]).then((() => or(8823)))]);
-             return Wr(rr, await mr())
- ... (133 more removed lines; see GitHub link above)
+       } = (0, ox.J)();
+ 
+       function Tx() {
+         null === rx || void 0 === rx || rx()
+       }
+       const px = (0, cE.e)(Ex, {
+         onNavigateAway: Tx,
+         inSourceWorld: Bx,
+         presetGameCategory: fx
+       });
+       return (0, Kx.useEffect)((() => {
+         null === Hx || void 0 === Hx || Hx(px.schematicData)
+       }), [px.schematicData, Hx]), (0, ax.jsxs)("div", {
+         className: "SchematicPage SchematicPagePopupVariant",
+         children: [(0, ax.jsxs)("div", {
+           className: "SchematicPageBody",
+ ... (9 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2171-L2173` → after: `L1648-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1648-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1648-L1650) · [Before (L2171-L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2171-L2173)

```diff
-           }), Pr && (0, Sr.jsx)("div", {
-             className: "SettingBox SettingsBoxWarning",
-             children: Er("settingsMenu:fogChunkDistanceInfo")
+           }), (0, ax.jsx)(hE, {
+             editor: px,
+             onClose: Tx
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2175-L2224` → after: `L1652-L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1652-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1652-L1653) · [Before (L2175-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2175-L2224)

```diff
-         }), (0, Sr.jsx)(gm, {}), (0, Sr.jsx)(fr.b, {
-           label: Er("settingsMenu:disableViewBobbing"),
-           checked: Br.disableBobbing,
-           onClick: rr => {
-             wr.d.setClientEscMenuOptions({
-               disableBobbing: rr
-             })
-           },
-           circleInfoText: Er("settingsMenu:disableViewBobbingInfo")
-         }), (0, Sr.jsx)(fr.b, {
-           label: Er("settingsMenu:antiAliasing"),
-           checked: Br.antiAliasing,
-           onClick: rr => {
-             er({
-               antiAliasing: rr
-             }), (0, Lm.g)("antiAliasing"), wr.d.setClientEscMenuOptions({
- ... (34 more removed lines; see GitHub link above)
+         }), (0, ax.jsx)(PE, {
+           editor: px
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2264` → after: `L1659-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1659-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1659-L1677) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2264)

```diff
-       return `${rr}%`
+       let {
+         schematic: Ex,
+         onSchematicUpdate: Hx,
+         onClose: Kx,
+         inSourceWorld: vx,
+         presetGameCategory: Bx
+       } = xx;
+       rx.NotificationProvider.showCustomPopup({
+         body: xx => (0, ax.jsx)(ZE, {
+           schematic: Ex,
+           onSchematicUpdate: Hx,
+           onClose: xx,
+           inSourceWorld: vx,
+           presetGameCategory: Bx
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2269-L2270` → after: `L1697-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1697-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1697-L1699) · [Before (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2269-L2270)

```diff
-         settings: Wr,
-         onChange: or
+         editor: Ex,
+         className: Hx,
+         publishRefusal: Kx = null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2274-L2347` → after: `L1703-L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1703-L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1703-L1760) · [Before (L2274-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2274-L2347)

```diff
-       } = (0, Rr.v)(), xr = (rr, mr) => {
-         or((0, cm.v)(Wr, rr, mr))
-       }, Vr = function(rr, or) {
-         let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Im;
-         const {
-           min: Vr,
-           max: Zr,
-           step: dr
-         } = cm.d[rr];
-         return (0, Sr.jsx)(fr.i, {
-           name: or,
-           min: Vr,
-           max: Zr,
-           step: dr,
-           initValue: Wr[rr],
-           format: mr,
- ... (58 more removed lines; see GitHub link above)
+       } = (0, vx.J)(), {
+         schematicData: Zx,
+         formEnabled: jx,
+         publishFormEnabled: Yx,
+         publishSuspendedUntil: Sx
+       } = Ex, dx = !jx || !Yx, Gx = (0, px.h)();
+       return (0, hx.jsxs)("div", {
+         className: rx()("PublishButtonContainer", Hx),
+         children: [Ex.canEditSourceWorld && (0, hx.jsxs)(ox.f, {
+           onClick: Ex.editSourceWorld,
+           disabled: !jx,
+           children: [(0, hx.jsx)(Bx.c, {
+             name: "edit"
+           }), " ", Px("worldBuilder:editSourceWorld")]
+         }), !Zx.gamePublished && (0, hx.jsx)(fx.g, {
+           tooltipInner: (0, hx.jsx)("div", {
+ ... (42 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2350-L2356` → after: `L1763-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1763-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1763-L1776) · [Before (L2350-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2350-L2356)

```diff
-     var qm = or(1407),
-       Hm = or(6588),
-       um = or(6710),
-       Tm = or(6753),
-       Ym = or(6760);
-     const sm = ["sky", "grass", "stone", "sand", "snow", "night"],
-       ym = "4rem";
+   },
+   7273: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => hx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(1700),
+       Bx = Hx(1781),
+       ox = Hx(4761),
+       fx = Hx(799),
+       cx = Hx(4718),
+       Tx = Hx(6012),
+       px = Hx(1482);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2359-L2363` → after: `L1779-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1779-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1779-L1819) · [Before (L2359-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2359-L2363)

```diff
-       return {
-         backgroundImage: `url(${rr})`,
-         backgroundSize: `${ym} ${ym}`,
-         backgroundRepeat: "repeat",
-         imageRendering: "pixelated"
+       let {
+         game: Ex
+       } = xx;
+       const Hx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Kx = (0, cx.g)(Ex, Hx),
+         hx = (0, ox.g)(Kx),
+         Px = void 0 !== hx.blurhash;
+       return (0, px.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [hx.isLoading && !Px && (0, px.jsx)(Bx.d, {
+           loaderType: "Secondary"
+         }), !hx.failed && (null !== hx.src || Px) && (0, px.jsx)("div", {
+           className: rx()("SchematicImage", Tx.f, {
+             SchematicImageFadeIn: hx.fadeIn && !Px
+           }),
+           style: (0, Tx.d)(hx),
+ ... (25 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2367-L2386` → after: `L1844-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L1844-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/137.js#L1844-L1869) · [Before (L2367-L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/137.js#L2367-L2386)

```diff
-     function Pm(rr) {
-       return {
-         ...(() => {
-           switch (rr) {
-             case "sky":
-               return {
-                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
-               };
-             case "grass":
-               return im(Hm);
-             case "stone":
-               return im(um);
-             case "sand":
-               return im(Tm);
-             case "snow":
-               return im(Ym);
- ... (4 more removed lines; see GitHub link above)
+     function ox() {
+       let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: Ex
+       } = (0, Bx.c)(), [Hx, vx] = (0, Kx.useState)((() => ({
+         loading: xx && Ex.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, Kx.useEffect)((() => {
+           if (!xx || !Ex.isLoggedIn()) return void vx({
+             loading: !1,
+             eligibility: null
+           });
+           let Hx = !1;
+           return rx.d.getCreatorEligibility(Ex).then((xx => {
+             Hx || vx({
+ ... (10 more added lines; see GitHub link above)
```
