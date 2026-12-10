# Changed — Bundle Modifications Report (Part 007 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `7 / 73` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L4-L6)

```diff
-   40336: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       recoverAudio: () => Ks
+   7058: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => cr,
+       d: () => hr
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L8-L11` → after: `L9-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L9-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L9-L34) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L8-L11)

```diff
-     var us = Gs(5767),
-       ns = Gs(7143),
-       cs = Gs(6523);
-     let Es = null;
+     var mr = or(7061),
+       xr = or(412);
+     const Vr = 120,
+       Zr = 260,
+       dr = 1.15,
+       Rr = 1.2,
+       gr = 2,
+       Xr = 1.08,
+       nr = .8,
+       Sr = .95,
+       Er = 8,
+       Br = "[\"')\\]\u300d\u300f\uff09]*",
+       Nr = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Br}$`),
+       Ur = new RegExp(`[?\uff1f]${Br}$`),
+       zr = new RegExp(`[!\uff01]${Br}$`),
+       Dr = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L15-L21` → after: `L38-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L38-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L38-L508) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L15-L21)

```diff
-       const Gs = ns.howlerOutput.ctx;
-       if (!Gs) return;
-       if (null === (ws = Es) || void 0 === ws || ws.abort(), Es = null, "hidden" !== document.visibilityState && ("running" === Gs.state ? (0, ns.howlerResumed)() : (0, ns.resumeHowler)(), ss()), "running" === Gs.state) return;
-       const Ks = new AbortController;
-       Es = Ks;
-       const bs = ss => {
-         "running" !== Gs.state ? (0, us.b)(ss.timeStamp, ns.resumeHowler) : Ks.abort()
+       if (Kr.test(rr)) return 1;
+       const or = rr.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         mr = or.replace(/[^0-9]/g, "");
+       if (mr.length > 0 && !/\p{L}/u.test(or)) return Math.min(mr.length, 4);
+       const xr = null !== (Wr = or.match(lr)) && void 0 !== Wr ? Wr : [];
+       if (0 === xr.length) {
+         var Vr, Zr;
+         const rr = null !== (Vr = null === (Zr = or.match(/\p{L}/gu)) || void 0 === Zr ? void 0 : Zr.length) && void 0 !== Vr ? Vr : 0;
+         return 0 === rr ? 0 : Math.min(Math.max(1, Math.round(rr / 2.5)), Er)
+       }
+       const dr = or.replace(/[^\p{L}]/gu, ""),
+         Rr = xr.length > 1 && "e" === xr.at(-1) && dr.endsWith("e") && !dr.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(rr.replace(/[^\p{L}]/gu, ""));
+       return Math.min(xr.length - (Rr ? 1 : 0), Er)
+     }
+ 
+     function ar(rr) {
+ ... (455 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L23-L31` → after: `L510-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L510-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L510-L567) · [Before (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L23-L31)

```diff
-       for (const us of cs.e) document.addEventListener(us, bs, {
-         capture: !0,
-         signal: Ks.signal
-       });
-       Gs.addEventListener("statechange", (() => {
-         "running" === Gs.state && Ks.abort()
-       }), {
-         signal: Ks.signal
-       })
+     class Vr {
+       constructor(rr, Wr, or) {
+         this.style = rr, this.capacity = Wr, this.half = or, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(rr, Wr, or) {
+         var mr;
+         let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         if (or === this.lastFrame) return !1;
+         if (this.lastFrame = or, this.hidden) return !0;
+         this.particles && !this.particles.isLive() && this.dispose();
+         const Vr = null !== (mr = this.particles) && void 0 !== mr ? mr : this.make(rr, Wr, or);
+         return Vr && (Vr.moveTo(Wr, this.half), Vr.emit(xr)), !0
+       }
+       make(rr, Wr, or) {
+         if (or - this.failedFrame < this.retryFrames && or >= this.failedFrame) return null;
+         const Vr = rr.createParticles(function(rr, Wr) {
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L34-L43` → after: `L570-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L570-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L570-L578) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L34-L43)

```diff
-   7143: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       Howl: () => ns.Howl,
-       Howler: () => ns.Howler,
-       howlerOutput: () => bs,
-       howlerResumed: () => Ds,
-       musicOutput: () => ms,
-       readyAudioContext: () => Fs,
-       resumeHowler: () => rs,
-       whenAudioOutput: () => Qs
+   43118: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Nr,
+       f: () => Er,
+       i: () => nr,
+       j: () => dr,
+       m: () => Ur,
+       n: () => Rr,
+       p: () => Sr
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L45-L49` → after: `L580-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L580-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L580-L642) · [Before (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L45-L49)

```diff
-     var us, ns = Gs(7147),
-       cs = Gs(5767),
-       Es = Gs(6523);
-     const Ks = ns.Howler,
-       bs = Ks;
+     var mr = or(11946),
+       xr = or(11845);
+     const Vr = mr.m.map((rr => {
+         const Wr = (0, mr.g)(rr.source, rr.reach).map((rr => xr.g[rr].id)),
+           or = "water" === rr.family;
+         return Object.freeze({
+           name: rr.kind,
+           family: rr.family,
+           reach: rr.reach,
+           stepTicks: or ? 5 : 10,
+           slopeDistance: or ? 4 : 2,
+           sourceId: xr.g[rr.source].id,
+           fallingId: xr.g[(0, mr.e)(rr.source)].id,
+           flowingIds: Object.freeze(Wr),
+           makesSources: or,
+           stillId: xr.g[rr.still].id
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L52-L106` → after: `L645-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L645-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L645-L805) · [Before (L52-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L52-L106)

```diff
-       var ss, ws;
-       if (Ks.ctx || !Ks.usingWebAudio || "undefined" === typeof AudioContext || !(0, Es.l)()) return;
-       const Gs = navigator.audioSession;
-       let us;
-       "auto" === (null === Gs || void 0 === Gs ? void 0 : Gs.type) && (Gs.type = "ambient");
-       try {
-         us = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const ns = us.createGain();
-       ns.gain.setValueAtTime(Ks._muted ? 0 : null !== (ss = Ks._volume) && void 0 !== ss ? ss : 1, us.currentTime), ns.connect(us.destination), Ks.ctx = us, Ks.masterGain = ns, null === (ws = Ks._setup) || void 0 === ws || ws.call(Ks)
-     }
-     Ks._mobileUnloaded = !0;
- ... (39 more removed lines; see GitHub link above)
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
+         let rr = 0;
+         for (const Wr of Vr) rr = Math.max(rr, Wr.stillId, Wr.sourceId, Wr.fallingId, ...Wr.flowingIds);
+         return rr
+       }() + 1;
+       const Wr = new Uint8Array(rr);
+       for (const mr of Vr) {
+         const xr = ("water" === mr.family ? 1 : 2) << 4;
+         for (const or of [mr.stillId, mr.sourceId]) or < rr && (Wr[or] = xr);
+         for (const Vr of [mr.fallingId, ...mr.flowingIds]) Vr < rr && (Wr[Vr] = xr | Br | ("flowing" !== (or = Zr.get(Vr)).state ? 0 : 2 + Math.round(12 * or.QS / or.kind.reach)))
+       }
+       var or;
+       return Wr
+     }
+   },
+   7061: (rr, Wr, or) => {
+ ... (145 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L108-L207` → after: `L807-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L807-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/126.js#L807-L840) · [Before (L108-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/126.js#L108-L207)

```diff
-       }
-     }, (0, Es.l)() && (Ks._unlockAudio = () => {
-       const ss = Ks.ctx;
-       if (Ks._audioUnlocked || !ss) return;
-       Ks.autoUnlock = !1;
-       const ws = ss.createBuffer(1, 1, 22050);
-       Ks._scratchBuffer = ws;
-       const Gs = new AbortController;
-       let us = "afterPaint";
-       const ns = () => {
-           var us;
-           if (Ks._audioUnlocked) return;
-           null === (us = Ks._autoResume) || void 0 === us || us.call(Ks);
-           const ns = ss.createBufferSource();
-           ns.buffer = ws, ns.connect(ss.destination), ns.start(0), ss.resume().catch((() => {})), ns.onended = () => {
-             ns.disconnect(0), Ks._audioUnlocked = !0, Gs.abort();
- ... (84 more removed lines; see GitHub link above)
+       };
+ 
+     function Zr(rr) {
+       return "string" !== typeof rr ? rr : Object.hasOwn(Vr, rr) ? Vr[rr] : null
+     }
+ 
+     function dr(rr, Wr, or) {
+       return Math.min(or, Math.max(Wr, rr))
+     }
+ 
+     function Rr(rr) {
+       const Wr = dr(rr.durationMs, 10, 500),
+         or = dr(rr.attackMs, 0, Wr),
+         {
+           intonation: xr
+         } = rr;
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L5-L163` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/127.js#L4-L76) · [Before (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/127.js#L5-L163)

```diff
-   7147: (ss, ws, Gs) => {
-     var us;
-     ! function() {
-       var ns = function() {
-         this.init()
-       };
-       ns.prototype = {
-         init: function() {
-           var ss = this || cs;
-           return ss._counter = 1e3, ss._html5AudioPool = [], ss.html5PoolSize = 10, ss._codecs = {}, ss._howls = [], ss._muted = !1, ss._volume = 1, ss._canPlayEvent = "canplaythrough", ss._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, s … [truncated]
-         },
-         volume: function(ss) {
-           var ws = this || cs;
-           if (ss = parseFloat(ss), ws.ctx || xs(), "undefined" !== typeof ss && ss >= 0 && ss <= 1) {
-             if (ws._volume = ss, ws._muted) return ws;
-             ws.usingWebAudio && ws.masterGain.gain.setValueAtTime(ss, cs.ctx.currentTime);
- ... (143 more removed lines; see GitHub link above)
+   7071: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       Howl: () => xr.Howl,
+       Howler: () => xr.Howler,
+       howlerOutput: () => Rr,
+       howlerResumed: () => Qr,
+       musicOutput: () => Kr,
+       readyAudioContext: () => ar,
+       resumeHowler: () => lr,
+       whenAudioOutput: () => Ur
+     });
+     var mr, xr = or(7074),
+       Vr = or(5761),
+       Zr = or(6432);
+     const dr = xr.Howler,
+       Rr = dr;
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L165-L168` → after: `L78-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L78-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/127.js#L78-L106) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/127.js#L165-L168)

```diff
-       };
-       var cs = new ns,
-         Es = function(ss) {
-           ss.src && 0 !== ss.src.length ? this.init(ss) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, Zr.l)() && (dr._unlockAudio = () => {
+       const rr = dr.ctx;
+       if (dr._audioUnlocked || !rr) return;
+       dr.autoUnlock = !1;
+       const Wr = rr.createBuffer(1, 1, 22050);
+       dr._scratchBuffer = Wr;
+       const or = new AbortController;
+       let mr = "afterPaint";
+       const xr = () => {
+           var mr;
+           if (dr._audioUnlocked) return;
+           null === (mr = dr._autoResume) || void 0 === mr || mr.call(dr);
+           const xr = rr.createBufferSource();
+           xr.buffer = Wr, xr.connect(rr.destination), xr.start(0), rr.resume().catch((() => {})), xr.onended = () => {
+             xr.disconnect(0), dr._audioUnlocked = !0, or.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L170-L266` → after: `L108-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L108-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/127.js#L108-L142) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/127.js#L170-L266)

```diff
-       Es.prototype = {
-         init: function(ss) {
-           var ws = this;
-           return cs.ctx || xs(), ws._autoplay = ss.autoplay || !1, ws._format = "string" !== typeof ss.format ? ss.format : [ss.format], ws._html5 = ss.html5 || !1, ws._muted = ss.mute || !1, ws._loop = ss.loop || !1, ws._pool = ss.pool || 5, ws._preload = "boolean" !== typeof ss … [truncated]
-             method: ss.xhr && ss.xhr.method ? ss.xhr.method : "GET",
-             headers: ss.xhr && ss.xhr.headers ? ss.xhr.headers : null,
-             withCredentials: !(!ss.xhr || !ss.xhr.withCredentials) && ss.xhr.withCredentials
-           }, ws._duration = 0, ws._state = "unloaded", ws._sounds = [], ws._endTimers = {}, ws._queue = [], ws._playLock = !1, ws._onend = ss.onend ? [{
-             ko: ss.onend
-           }] : [], ws._onfade = ss.onfade ? [{
-             ko: ss.onfade
-           }] : [], ws._onload = ss.onload ? [{
-             ko: ss.onload
-           }] : [], ws._onloaderror = ss.onloaderror ? [{
-             ko: ss.onloaderror
-           }] : [], ws._onplayerror = ss.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const Vr of ["touchstart", "touchend"]) document.addEventListener(Vr, Rr, {
+         capture: !0,
+         signal: or.signal
+       });
+       for (const Vr of Zr.d) document.addEventListener(Vr, gr, {
+         capture: !0,
+         signal: or.signal
+       })
+     });
+     let Dr = 0;
+     const pr = null === (mr = dr._autoSuspend) || void 0 === mr ? void 0 : mr.bind(xr.Howler);
+ 
+     function Kr() {
+       ar();
+       const {
+         ctx: rr,
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L268-L891` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/127.js#L144-L158) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/127.js#L268-L891)

```diff
-           if (!(os >= xs)) {
-             var ks = Ks._node;
-             if (Gs._webAudio) {
-               var Qs = function() {
-                 Gs._playLock = !1, qs(), Gs._refreshBuffer(Ks);
-                 var ss = Ks._muted || Gs._muted ? 0 : Ks._volume;
-                 ks.gain.setValueAtTime(ss, cs.ctx.currentTime), Ks._playStart = cs.ctx.currentTime, "undefined" === typeof ks.bufferSource.start ? Ks._loop ? ks.bufferSource.noteGrainOn(0, os, 86400) : ks.bufferSource.noteGrainOn(0, os, Zs) : Ks._loop ? ks.bufferSource.start(0, o … [truncated]
-                   Gs._emit("play", Ks._id), Gs._loadQueue()
-                 }), 0)
-               };
-               "running" === cs.state && "interrupted" !== cs.ctx.state ? Qs() : (Gs._playLock = !0, Gs.once("resume", Qs), Gs._clearTimer(Ks._id))
-             } else {
-               var Ms = function() {
-                 ks.currentTime = os, ks.muted = Ks._muted || Gs._muted || cs._muted || ks.muted, ks.volume = Ks._volume * cs.volume(), ks.playbackRate = Ks._rate;
-                 try {
-                   var us = ks.play();
- ... (608 more removed lines; see GitHub link above)
+           rr.suspend().then(mr, mr)
+         },
+         wake: lr
+       } : null
+     }
+ 
+     function Lr() {
+       dr._suspendTimer && (clearTimeout(dr._suspendTimer), dr._suspendTimer = null)
+     }
+ 
+     function lr() {
+       const rr = dr.ctx;
+       if (rr && "running" !== rr.state) {
+         if ("suspending" === dr.state) return dr._resumeAfterSuspend = !0, void rr.resume().catch((() => {}));
+         Lr(), rr.resume().then(Fr, (() => {}))
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L893` → after: `L160-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L160-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/127.js#L160-L177) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/127.js#L893)

```diff
-     }()
+     }
+ 
+     function Qr() {
+       "suspending" !== dr.state ? Fr() : dr._resumeAfterSuspend = !0
+     }
+ 
+     function Fr() {
+       var rr;
+       dr.state = "running";
+       for (const Wr of dr._howls) Wr._emit("resume");
+       null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
+     }
+ 
+     function ar() {
+       var rr;
+       (dr.volume(), dr.ctx && dr.autoUnlock) && (null === (rr = dr._unlockAudio) || void 0 === rr || rr.call(dr))
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128];
+ export const ids = [127, 128];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   7161: (ss, ws, Gs) => {
+   40105: (rr, Wr, or) => {
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/128.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/128.js#L6)

```diff
-       default: () => ms
+       countDecodesAs: () => nr,
+       decodedAudio: () => Sr
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L8-L42` → after: `L9-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L9-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/128.js#L9-L194) · [Before (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/128.js#L8-L42)

```diff
-     var us = Gs(1826),
-       ns = Gs(67),
-       cs = Gs(1389),
-       Es = Gs(1311),
-       Ks = Gs(1307),
-       bs = Gs(2527),
-       os = Gs(1817),
-       Zs = Gs(1749),
-       Us = Gs(1302),
-       Ps = Gs(22),
-       xs = Gs(1733),
-       qs = Gs(1656),
-       ks = Gs(4768),
-       Qs = Gs(1840),
-       Ms = Gs(1481);
-     const ls = [{
- ... (19 more removed lines; see GitHub link above)
+     var mr = or(5381),
+       xr = or(7071);
+     const Vr = xr.Howler,
+       Zr = new Map;
+     let dr = 0;
+     const Rr = {
+         song: 0,
+         sound: 0
+       },
+       gr = new WeakMap,
+       Xr = new WeakSet;
+ 
+     function nr(rr, Wr) {
+       return gr.set(rr, Wr), rr
+     }
+ 
+ ... (170 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L44-L47` → after: `L196-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L196-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/128.js#L196-L239) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/128.js#L44-L47)

```diff
-         t: ss
-       } = (0, cs.B)(), ws = (0, os.useNavigatePreserveSearch)(), Gs = (0, us.p)(), {
-         isUserContextUpdating: ms
-       } = (0, Es.d)(), gs = (0, bs.i)("studio"), rs = (0, Ks.m)(), Ds = (ys = Gs.pathname).startsWith(Qs.s) ? null : ys.startsWith(Cs.docs) ? "docs" : ys.startsWith(Cs.leaderboard) ? "leaderboard" : "myGames";
+         ctx: rr,
+         masterGain: Wr
+       } = dr;
+       return rr && Wr ? {
+         ctx: rr,
+         destination: Wr,
+         holdAwake: rr => {
+           var Wr, or;
+           (Dr += rr ? 1 : -1, rr) ? null === (Wr = dr._autoResume) || void 0 === Wr || Wr.call(dr): null === (or = dr._autoSuspend) || void 0 === or || or.call(dr)
+         },
+         sleep: () => {
+           var Wr;
+           if (Dr > 0 || "suspending" === dr.state || "running" !== rr.state) return;
+           Lr(), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr);
+           const or = dr._suspendTimer;
+           if (null === or || void 0 === or) return;
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L49-L111` → after: `L241-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L241-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/128.js#L241-L250) · [Before (L49-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/128.js#L49-L111)

```diff
-       const Fs = function(ss) {
-         return ss.startsWith(Qs.s) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: Cs.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         }
-       }(Gs.pathname);
-       return (0, ns.useEffect)((() => {
-         Ps.e.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
- ... (47 more removed lines; see GitHub link above)
+       dr.state = "running";
+       for (const Wr of dr._howls) Wr._emit("resume");
+       null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
+     }
+ 
+     function ar() {
+       var rr;
+       (dr.volume(), dr.ctx && dr.autoUnlock) && (null === (rr = dr._unlockAudio) || void 0 === rr || rr.call(dr))
+     }
+     pr && (dr._autoSuspend = () => Dr > 0 ? xr.Howler : pr())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129];
+ export const ids = [127, 128, 129];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L4-L284) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   7185: (ss, ws, Gs) => {
+   40105: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       countDecodesAs: () => nr,
+       decodedAudio: () => Sr
+     });
+     var mr = or(5381),
+       xr = or(7071);
+     const Vr = xr.Howler,
+       Zr = new Map;
+     let dr = 0;
+     const Rr = {
+         song: 0,
+         sound: 0
+       },
+       gr = new WeakMap,
+       Xr = new WeakSet;
+ ... (265 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L7-L16` → after: `L287-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L287-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L287-L302) · [Before (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L7-L16)

```diff
-     });
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1656),
-       Es = Gs(1749),
-       Ks = Gs(4630),
-       bs = Gs(763),
-       os = Gs(4592),
-       Zs = Gs(5881),
-       Us = Gs(1481);
+     })
+   },
+   40123: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => mr
+     });
+     const mr = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
+   },
+   40141: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Vr,
+       i: () => dr,
+       k: () => Zr
+     });
+     const mr = 4;
+     let xr = null;
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L20` → after: `L439-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L439-L443) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L20)

```diff
-         game: ws
+         howl: or,
+         id: mr,
+         restore: xr,
+         input: Vr,
+         masterGain: Zr
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L22-L74` → after: `L445-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L445-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L445-L450) · [Before (L22-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L22-L74)

```diff
-       const Gs = (0, bs.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         us = (0, os.f)(ws, Gs),
-         Ps = (0, Ks.h)(us),
-         xs = void 0 !== Ps.blurhash;
-       return (0, Us.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Ps.isLoading && !xs && (0, Us.jsx)(Es.d, {
-           loaderType: "Secondary"
-         }), !Ps.failed && (null !== Ps.src || xs) && (0, Us.jsx)("div", {
-           className: ns()("SchematicImage", Zs.g, {
-             SchematicImageFadeIn: Ps.fadeIn && !xs
-           }),
-           style: (0, Zs.e)(Ps),
-           children: (0, Us.jsx)(Zs.d, {
-             image: Ps
-           })
- ... (37 more removed lines; see GitHub link above)
+       or.off("stop", xr, mr), or.off("end", xr, mr), Rr.delete(rr), rr.disconnect(Vr), rr.connect(Zr)
+     }
+ 
+     function Sr(rr, Wr, or) {
+       const mr = dr.get(or);
+       if ((null === mr || void 0 === mr ? void 0 : mr.context) === rr) return mr;
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L76-L116` → after: `L452-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L452-L465) · [Before (L76-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L76-L116)

```diff
-         t: ss
-       } = (0, os.B)(), ws = (0, Qs.useNavigatePreserveSearch)(), Gs = (0, ms.o)(), ns = (0, us.useMemo)((() => [...Cs.e].sort(((ws, us) => {
-         var ns, cs;
-         const Es = (null !== (ns = (0, ms.d)(us, Gs)) && void 0 !== ns ? ns : 0) - (null !== (cs = (0, ms.d)(ws, Gs)) && void 0 !== cs ? cs : 0);
-         return 0 !== Es ? Es : (0, rs.o)(ws, ss).localeCompare((0, rs.o)(us, ss))
-       }))), [Gs, ss]);
-       return (0, Ds.jsxs)(Ds.Fragment, {
-         children: [(0, Ds.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Ds.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: ss("studio:firstPartyGames")
-           })
-         }), (0, Ds.jsx)(qs.d, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
- ... (25 more removed lines; see GitHub link above)
+         hz: xr,
+         dry: Rr,
+         wet: gr
+       } = Vr[or], Xr = rr.createBiquadFilter();
+       Xr.type = "lowpass", Xr.frequency.value = xr;
+       const nr = rr.createGain();
+       if (nr.gain.value = Rr, Xr.connect(nr).connect(Wr), gr > 0) {
+         const or = rr.createConvolver();
+         or.buffer = function(rr) {
+           const Wr = Math.round(Zr * rr.sampleRate),
+             or = rr.createBuffer(2, Wr, rr.sampleRate);
+           for (let mr = 0; mr < 2; mr++) {
+             const rr = or.getChannelData(mr);
+             for (let or = 0; or < Wr; or++) rr[or] = (2 * Math.random() - 1) * (1 - or / Wr) ** 3
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L118-L122` → after: `L467-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L467-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L467-L542) · [Before (L118-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L118-L122)

```diff
-         })]
-       })
-     }
- 
-     function Fs() {
+           return or
+         }(rr);
+         const mr = rr.createGain();
+         mr.gain.value = gr, Xr.connect(or).connect(mr).connect(Wr)
+       }
+       return dr.set(or, Xr), Xr
+     }
+   },
+   40118: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       g: () => xr,
+       h: () => mr
+     });
+ 
+     function mr(rr) {
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L124-L235` → after: `L544-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L544-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L544-L576) · [Before (L124-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L124-L235)

```diff
-         t: ss
-       } = (0, os.B)(), ws = (0, Qs.useNavigatePreserveSearch)(), {
-         userContext: Gs,
-         isUserContextUpdating: ns
-       } = (0, Zs.d)(), {
-         isCreating: Cs,
-         create: ms
-       } = (0, Ms.i)(), [Fs, zs] = (0, us.useState)(null), [Os, Is] = (0, us.useState)(null), [es, Bs] = (0, us.useState)(!1);
-       (0, us.useEffect)((() => {
-         ns || (Bs(!1), Us.e.getPublishedGamePreviews(Gs, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
-           onlyOwnedGames: !0,
-           onlyApprovedGames: !1,
- ... (96 more removed lines; see GitHub link above)
+         ctx: Wr,
+         masterGain: or
+       } = xr.howlerOutput;
+       if (!Wr || !or) return Sr = !1, void((0, mr.q)("audio") && (0, mr.k)("audio", `water: no audio output yet, not muffled (${rr?"under":"out"})`));
+       Sr = rr, null !== Er && (clearTimeout(Er), Er = null), Xr && Xr.context === Wr && nr || (Xr = Wr.createBiquadFilter(), Xr.type = "lowpass", Xr.Q.value = Zr, nr = !1);
+       const Ur = Xr.frequency,
+         zr = Wr.currentTime;
+       if (Ur.cancelScheduledValues(zr), rr) return nr ? Ur.setValueAtTime(Ur.value, zr) : (Ur.setValueAtTime(Nr(Wr), zr), Xr.connect(Wr.destination), or.connect(Xr), pr(or, Wr.destination), nr = !0, (0, mr.q)("audio") && (0, mr.k)("audio", `water: low-pass in the graph (context $ … [truncated]
+       Ur.setValueAtTime(Ur.value, zr), Ur.exponentialRampToValueAtTime(Nr(Wr), zr + Rr), Er = setTimeout(Dr, 1e3 * Rr + gr)
+     }
+ 
+     function zr() {
+       Br = !1, Sr = !1, null !== Er && (clearTimeout(Er), Er = null), Dr()
+     }
+ 
+     function Dr() {
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L238-L304` → after: `L579-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L579-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/129.js#L579-L658) · [Before (L238-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/129.js#L238-L304)

```diff
-       e: () => cs
-     });
-     var us = Gs(1840),
-       ns = Gs(1481);
- 
-     function cs(ss) {
-       let {
-         thumbnail: ws,
-         name: Gs
-       } = ss;
-       return (0, ns.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, ns.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: ws
-         }), (0, ns.jsx)("span", {
- ... (51 more removed lines; see GitHub link above)
+       f: () => mr
+     });
+     class mr {
+       constructor(rr) {
+         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = rr
+       }
+       setMultiplierType(rr, Wr) {
+         var or;
+         this.multipliers[rr] = Wr, null === (or = this._onUpdate) || void 0 === or || or.call(this)
+       }
+       removeMultiplier(rr) {
+         var Wr;
+         delete this.multipliers[rr], null === (Wr = this._onUpdate) || void 0 === Wr || Wr.call(this)
+       }
+       getMultiplierType(rr) {
+         return this.multipliers[rr]
+ ... (64 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [127, 130];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/130.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/130.js#L4-L6)

```diff
-   7185: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ps
+   40222: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       recoverAudio: () => dr
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8-L16` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/130.js#L8-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/130.js#L8-L16)

```diff
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1656),
-       Es = Gs(1749),
-       Ks = Gs(4630),
-       bs = Gs(763),
-       os = Gs(4592),
-       Zs = Gs(5881),
-       Us = Gs(1481);
+     var mr = or(5761),
+       xr = or(7071),
+       Vr = or(6432);
+     let Zr = null;
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L19-L20` → after: `L14-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L14-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/130.js#L14-L154) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/130.js#L19-L20)

```diff
-       let {
-         game: ws
+       var Wr;
+       const or = xr.howlerOutput.ctx;
+       if (!or) return;
+       if (null === (Wr = Zr) || void 0 === Wr || Wr.abort(), Zr = null, "hidden" !== document.visibilityState && ("running" === or.state ? (0, xr.howlerResumed)() : (0, xr.resumeHowler)(), rr()), "running" === or.state) return;
+       const dr = new AbortController;
+       Zr = dr;
+       const Rr = rr => {
+         "running" !== or.state ? (0, mr.b)(rr.timeStamp, xr.resumeHowler) : dr.abort()
+       };
+       for (const mr of Vr.h) document.addEventListener(mr, Rr, {
+         capture: !0,
+         signal: dr.signal
+       });
+       or.addEventListener("statechange", (() => {
+         "running" === or.state && dr.abort()
+       }), {
+ ... (125 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L22-L152` → after: `L156-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L156-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/130.js#L156-L196) · [Before (L22-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/130.js#L22-L152)

```diff
-       const Gs = (0, bs.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         us = (0, os.f)(ws, Gs),
-         Ps = (0, Ks.h)(us),
-         xs = void 0 !== Ps.blurhash;
-       return (0, Us.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Ps.isLoading && !xs && (0, Us.jsx)(Es.d, {
-           loaderType: "Secondary"
-         }), !Ps.failed && (null !== Ps.src || xs) && (0, Us.jsx)("div", {
-           className: ns()("SchematicImage", Zs.g, {
-             SchematicImageFadeIn: Ps.fadeIn && !xs
-           }),
-           style: (0, Zs.e)(Ps),
-           children: (0, Us.jsx)(Zs.d, {
-             image: Ps
-           })
- ... (115 more removed lines; see GitHub link above)
+       return rr && Wr ? {
+         ctx: rr,
+         destination: Wr,
+         holdAwake: rr => {
+           var Wr, or;
+           (Dr += rr ? 1 : -1, rr) ? null === (Wr = dr._autoResume) || void 0 === Wr || Wr.call(dr): null === (or = dr._autoSuspend) || void 0 === or || or.call(dr)
+         },
+         sleep: () => {
+           var Wr;
+           if (Dr > 0 || "suspending" === dr.state || "running" !== rr.state) return;
+           Lr(), null === (Wr = dr._autoSuspend) || void 0 === Wr || Wr.call(dr);
+           const or = dr._suspendTimer;
+           if (null === or || void 0 === or) return;
+           clearTimeout(or), dr._suspendTimer = null, dr.state = "suspending";
+           const mr = () => {
+             var rr, Wr;
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L154-L485` → after: `L198-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L198-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/130.js#L198-L207) · [Before (L154-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/130.js#L154-L485)

```diff
-       const vs = function(ss) {
-           return Es.$.includes(ss) ? ss : null
-         }(Ws.get(Bs)),
-         Ys = (0, gs.g)(Ws.get(gs.c)),
-         [as, fs] = (0, us.useState)(null),
-         [Ns, Xs] = (0, us.useState)(!1);
- 
-       function As(ss) {
-         Vs((ws => {
-           (0, gs.h)(ws, es, ss.scope === Hs ? null : ss.scope), (0, gs.h)(ws, Bs, ss.category), (0, gs.i)(ws, ss.page)
-         }))
-       }
-       const ds = !ys && cs.playerHasRank("developer"),
-         is = ds && "allGames" === Ls,
-         sw = ds && "dormantGames" === Ls;
-       (0, us.useEffect)((() => {
- ... (316 more removed lines; see GitHub link above)
+       dr.state = "running";
+       for (const Wr of dr._howls) Wr._emit("resume");
+       null === (rr = dr._autoSuspend) || void 0 === rr || rr.call(dr)
+     }
+ 
+     function ar() {
+       var rr;
+       (dr.volume(), dr.ctx && dr.autoUnlock) && (null === (rr = dr._unlockAudio) || void 0 === rr || rr.call(dr))
+     }
+     pr && (dr._autoSuspend = () => Dr > 0 ? xr.Howler : pr())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4-L86` → after: `L5-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L5-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L5-L155) · [Before (L4-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L4-L86)

```diff
-   7185: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ps
-     });
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(1656),
-       Es = Gs(1749),
-       Ks = Gs(4630),
-       bs = Gs(763),
-       os = Gs(4592),
-       Zs = Gs(5881),
-       Us = Gs(1481);
- 
-     function Ps(ss) {
-       let {
- ... (67 more removed lines; see GitHub link above)
+   7074: (rr, Wr, or) => {
+     var mr;
+     ! function() {
+       var xr = function() {
+         this.init()
+       };
+       xr.prototype = {
+         init: function() {
+           var rr = this || Vr;
+           return rr._counter = 1e3, rr._html5AudioPool = [], rr.html5PoolSize = 10, rr._codecs = {}, rr._howls = [], rr._muted = !1, rr._volume = 1, rr._canPlayEvent = "canplaythrough", rr._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, r … [truncated]
+         },
+         volume: function(rr) {
+           var Wr = this || Vr;
+           if (rr = parseFloat(rr), Wr.ctx || Er(), "undefined" !== typeof rr && rr >= 0 && rr <= 1) {
+             if (Wr._volume = rr, Wr._muted) return Wr;
+             Wr.usingWebAudio && Wr.masterGain.gain.setValueAtTime(rr, Vr.ctx.currentTime);
+ ... (135 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L88-L111` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L157-L163) · [Before (L88-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L88-L111)

```diff
-           Ds(null), Fs(null), ns(ws), zs.current = ws,
-             function(ss, ws) {
-               const us = ss.modelOverrides;
-               us && Promise.all([Gs.e(267), Gs.e(266)]).then((() => Gs(37551))).then((Gs => {
-                 let {
-                   packDisplayName: ns,
-                   refusedPackModels: cs,
-                   packModelSummary: Es
-                 } = Gs;
-                 const Ks = ns(ss.metaData);
-                 ws(Es(Ks, cs(Ks, us, !1)))
-               })).catch((ss => {
-                 console.error("Checking the texture pack's models failed:", ss)
-               }))
-             }(ws, (ss => {
-               zs.current === ws && Fs(ss)
- ... (8 more removed lines; see GitHub link above)
+         },
+         _autoResume: function() {
+           var rr = this;
+           if (rr.ctx && "undefined" !== typeof rr.ctx.resume && Vr.usingWebAudio) return "running" === rr.state && "interrupted" !== rr.ctx.state && rr._suspendTimer ? (clearTimeout(rr._suspendTimer), rr._suspendTimer = null) : "suspended" === rr.state || "running" === rr.state & … [truncated]
+             rr.state = "running";
+             for (var Wr = 0; Wr < rr._howls.length; Wr++) rr._howls[Wr]._emit("resume")
+           })), rr._suspendTimer && (clearTimeout(rr._suspendTimer), rr._suspendTimer = null)) : "suspending" === rr.state && (rr._resumeAfterSuspend = !0), rr
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L113-L180` → after: `L165-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L165-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L165-L206) · [Before (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L113-L180)

```diff
-       }
-       const {
-         getRootProps: Is,
-         getInputProps: es,
-         isDragActive: Bs,
-         open: Hs
-       } = (0, Es.c)({
-         onDrop: Os,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Qs
-       });
-       return (0, ks.jsxs)("div", {
-         className: "CustomTexturePackContainer",
-         children: [(0, ks.jsxs)("div", {
- ... (52 more removed lines; see GitHub link above)
+       };
+       var Vr = new xr,
+         Zr = function(rr) {
+           rr.src && 0 !== rr.src.length ? this.init(rr) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       Zr.prototype = {
+         init: function(rr) {
+           var Wr = this;
+           return Vr.ctx || Er(), Wr._autoplay = rr.autoplay || !1, Wr._format = "string" !== typeof rr.format ? rr.format : [rr.format], Wr._html5 = rr.html5 || !1, Wr._muted = rr.mute || !1, Wr._loop = rr.loop || !1, Wr._pool = rr.pool || 5, Wr._preload = "boolean" !== typeof rr … [truncated]
+             method: rr.xhr && rr.xhr.method ? rr.xhr.method : "GET",
+             headers: rr.xhr && rr.xhr.headers ? rr.xhr.headers : null,
+             withCredentials: !(!rr.xhr || !rr.xhr.withCredentials) && rr.xhr.withCredentials
+           }, Wr._duration = 0, Wr._state = "unloaded", Wr._sounds = [], Wr._endTimers = {}, Wr._queue = [], Wr._playLock = !1, Wr._onend = rr.onend ? [{
+             Fn: rr.onend
+           }] : [], Wr._onfade = rr.onfade ? [{
+             Fn: rr.onfade
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L182-L222` → after: `L208-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L208-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L208-L231) · [Before (L182-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L182-L222)

```diff
-           })]
-         })]
-       })
-     }
-   },
-   7322: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Zs,
-       e: () => os
-     });
-     var us = Gs(67),
-       ns = Gs(1733),
-       cs = Gs(1389),
-       Es = Gs(100),
-       Ks = Gs(5461),
-       bs = Gs(1481);
- ... (25 more removed lines; see GitHub link above)
+           }), Wr._preload && "none" !== Wr._preload && Wr.load(), Wr
+         },
+         load: function() {
+           var rr = this,
+             Wr = null;
+           if (Vr.noAudio) rr._emit("loaderror", null, "No audio support.");
+           else {
+             "string" === typeof rr._src && (rr._src = [rr._src]);
+             for (var or = 0; or < rr._src.length; or++) {
+               var mr, xr;
+               if (rr._format && rr._format[or]) mr = rr._format[or];
+               else {
+                 if ("string" !== typeof(xr = rr._src[or])) {
+                   rr._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
+                   continue
+                 }(mr = /^data:audio\/([^;,]+);/i.exec(xr)) || (mr = /\.([^.]+)$/.exec(xr.split("?", 1)[0])), mr && (mr = mr[1].toLowerCase())
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L224-L451` → after: `L233-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L233-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L233-L266) · [Before (L224-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L224-L451)

```diff
-         }), os() && (0, bs.jsx)(ns.h, {
-           disabled: ws,
-           onClick: Gs,
-           children: Zs("general:chooseFolder")
-         }), (0, bs.jsx)(ns.h, {
-           disabled: ws,
-           onClick: () => {
-             (0, Ks.f)(Us.current)
-           },
-           children: Zs("general:chooseZip")
-         })]
-       })
-     }
-   },
-   7275: (ss, ws, Gs) => {
-     Gs.d(ws, {
- ... (212 more removed lines; see GitHub link above)
+         },
+         play: function(rr, Wr) {
+           var or = this,
+             mr = null;
+           if ("number" === typeof rr) mr = rr, rr = null;
+           else {
+             if ("string" === typeof rr && "loaded" === or._state && !or._sprite[rr]) return null;
+             if ("undefined" === typeof rr && (rr = "__default", !or._playLock)) {
+               for (var xr = 0, Zr = 0; Zr < or._sounds.length; Zr++) or._sounds[Zr].sn && !or._sounds[Zr]._ended && (xr++, mr = or._sounds[Zr]._id);
+               1 === xr ? rr = null : mr = null
+             }
+           }
+           var dr = mr ? or._soundById(mr) : or._inactiveSound();
+           if (!dr) return null;
+           if (mr && !rr && (rr = dr._sprite || "__default"), "loaded" !== or._state) {
+             dr._sprite = rr, dr._ended = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L453-L454` → after: `L268-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L268-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L268-L632) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L453-L454)

```diff
-         return ws.addEventListener("touchstart", ns, !0), ws.addEventListener("touchend", ns, !0), ws.addEventListener("touchcancel", ns, !0), window.addEventListener("blur", cs), document.addEventListener("mousedown", Es, !0), () => {
-           ws.removeEventListener("touchstart", ns, !0), ws.removeEventListener("touchend", ns, !0), ws.removeEventListener("touchcancel", ns, !0), window.removeEventListener("blur", cs), document.removeEventListener("mousedown", Es, !0), document.removeEventListener("mousemove",  … [truncated]
+           if (!(gr >= Er)) {
+             var Nr = dr._node;
+             if (or._webAudio) {
+               var Ur = function() {
+                 or._playLock = !1, Br(), or._refreshBuffer(dr);
+                 var rr = dr._muted || or._muted ? 0 : dr._volume;
+                 Nr.gain.setValueAtTime(rr, Vr.ctx.currentTime), dr._playStart = Vr.ctx.currentTime, "undefined" === typeof Nr.bufferSource.start ? dr._loop ? Nr.bufferSource.noteGrainOn(0, gr, 86400) : Nr.bufferSource.noteGrainOn(0, gr, Xr) : dr._loop ? Nr.bufferSource.start(0, g … [truncated]
+                   or._emit("play", dr._id), or._loadQueue()
+                 }), 0)
+               };
+               "running" === Vr.state && "interrupted" !== Vr.ctx.state ? Ur() : (or._playLock = !0, or.once("resume", Ur), or._clearTimer(dr._id))
+             } else {
+               var zr = function() {
+                 Nr.currentTime = gr, Nr.muted = dr._muted || or._muted || Vr._muted || Nr.muted, Nr.volume = dr._volume * Vr.volume(), Nr.playbackRate = dr._rate;
+                 try {
+                   var mr = Nr.play();
+ ... (349 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L456-L471` → after: `L634-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L634-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L634-L669) · [Before (L456-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L456-L471)

```diff
-       }), []);
-       const Bs = (0, us.useRef)(!1);
-       return (0, Ps.d)(ys, {
-         adjust: ss => {
-           if (rs) return;
-           const us = null !== gs && void 0 !== gs ? gs : Math.max(Es, Math.round((cs - Gs) / 20 / Es) * Es),
-             ns = zs(ws + ss * us * (os ? -1 : 1));
-           ns !== ws && (null === Cs || void 0 === Cs || Cs(), Ks(ns), null === ms || void 0 === ms || ms())
-         },
-         setFraction: ss => {
-           if (rs) return;
-           const us = zs(Gs + (os ? 1 - ss : ss) * (cs - Gs));
-           us !== ws && (Bs.current || (Bs.current = !0, null === Cs || void 0 === Cs || Cs()), Ks(us))
-         },
-         endDrag: () => {
-           Bs.current && (Bs.current = !1, null === ms || void 0 === ms || ms())
+       };
+       var dr = function(rr) {
+         this._parent = rr, this.init()
+       };
+       dr.prototype = {
+         init: function() {
+           var rr = this,
+             Wr = rr._parent;
+           return rr._muted = Wr._muted, rr._loop = Wr._loop, rr._volume = Wr._volume, rr._rate = Wr._rate, rr._seek = 0, rr.sn = !0, rr._ended = !0, rr._sprite = "__default", rr._id = ++Vr._counter, Wr._sounds.push(rr), rr.create(), rr
+         },
+         create: function() {
+           var rr = this,
+             Wr = rr._parent,
+             or = Vr._muted || rr._muted || rr._parent._muted ? 0 : rr._volume;
+           return Wr._webAudio ? (rr._node = "undefined" === typeof Vr.ctx.createGain ? Vr.ctx.createGainNode() : Vr.ctx.createGain(), rr._node.gain.setValueAtTime(or, Vr.ctx.currentTime), rr._node.paused = !0, rr._node.connect(Vr.masterGain)) : Vr.noAudio || (rr._node = Vr._obtai … [truncated]
+         },
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L473-L487` → after: `L671-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L671-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L671-L717) · [Before (L473-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L473-L487)

```diff
-       }), (0, xs.jsx)("div", {
-         ref: Ds,
-         style: {
-           display: "contents"
-         },
-         children: (0, xs.jsx)(ns.d, {
-           ref: Is,
-           value: ws,
-           min: Gs,
-           max: cs,
-           step: Es,
-           onChange: (ss, ws) => {
-             if ("keydown" !== ws.type) {
-               if ("mousemove" === ws.type && 0 === ws.buttons) return void Is.current.handleEnd();
-               if (Is.current.state.limit <= 0) return
+       };
+       var Rr = {},
+         gr = function(rr) {
+           var Wr = rr._src;
+           if (Rr[Wr]) return rr._duration = Rr[Wr].duration, void Sr(rr);
+           if (/^data:[^;]+;base64,/.test(Wr)) {
+             for (var or = atob(Wr.split(",")[1]), mr = new Uint8Array(or.length), xr = 0; xr < or.length; ++xr) mr[xr] = or.charCodeAt(xr);
+             nr(mr.buffer, rr)
+           } else {
+             var Vr = new XMLHttpRequest;
+             Vr.open(rr._xhr.method, Wr, !0), Vr.withCredentials = rr._xhr.withCredentials, Vr.responseType = "arraybuffer", rr._xhr.headers && Object.keys(rr._xhr.headers).forEach((function(Wr) {
+               Vr.setRequestHeader(Wr, rr._xhr.headers[Wr])
+             })), Vr.onload = function() {
+               var Wr = (Vr.status + "")[0];
+               "0" === Wr || "2" === Wr || "3" === Wr ? nr(Vr.response, rr) : rr._emit("loaderror", null, "Failed loading audio file with status: " + Vr.status + ".")
+             }, Vr.onerror = function() {
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L489-L501` → after: `L719-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L719-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L719-L727) · [Before (L489-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L489-L501)

```diff
-             Ks(zs(ss))
-           },
-           orientation: bs,
-           reverse: os,
-           tooltip: Us,
-           labels: qs,
-           handleLabel: ks,
-           format: ls,
-           onChangeStart: () => {
-             null === Cs || void 0 === Cs || Cs(), null === Zs || void 0 === Zs || Zs(!0)
-           },
-           onChangeComplete: () => {
-             es.current()
+             Vr.ctx || (Vr.usingWebAudio = !1);
+             var rr = /iP(hone|od|ad)/.test(Vr._navigator && Vr._navigator.platform),
+               Wr = Vr._navigator && Vr._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
+               or = Wr ? parseInt(Wr[1], 10) : null;
+             if (rr && or && or < 9) {
+               var mr = /safari/.test(Vr._navigator && Vr._navigator.userAgent.toLowerCase());
+               Vr._navigator && !mr && (Vr.usingWebAudio = !1)
+             }
+             Vr.usingWebAudio && (Vr.masterGain = "undefined" === typeof Vr.ctx.createGain ? Vr.ctx.createGainNode() : Vr.ctx.createGain(), Vr.masterGain.gain.setValueAtTime(Vr._muted ? 0 : Vr._volume, Vr.ctx.currentTime), Vr.masterGain.connect(Vr.ctx.destination)), Vr._setup()
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L503-L562` → after: `L729-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L729-L737) · [Before (L503-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L503-L562)

```diff
-         })
-       })
-     }
-     async function Cs() {
-       const ss = Zs.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await ss.getResult() && (0, Us.reloadBloxd)()
-     }
- 
-     function ms(ss) {
- ... (44 more removed lines; see GitHub link above)
+         };
+       void 0 === (mr = function() {
+         return {
+           Howler: Vr,
+           Howl: Zr
+         }
+       }.apply(Wr, [])) || (rr.exports = mr), Wr.Howler = Vr, Wr.Howl = Zr, "undefined" !== typeof or.g ? (or.g.HowlerGlobal = xr, or.g.Howler = Vr, or.g.Howl = Zr, or.g.Sound = dr) : "undefined" !== typeof window && (window.HowlerGlobal = xr, window.Howler = Vr, window.Howl = Zr, … [truncated]
+     }(),
+     function() {
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L564-L592` → after: `L739-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L739-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L739-L776) · [Before (L564-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L564-L592)

```diff
-       let {
-         setApplySettingsCallback: Gs
-       } = ss;
-       const [, Es] = (0, cs.useReducer)((ss => ss + 1), 0), Ks = (0, cs.useRef)(!1), bs = (0, cs.useRef)(null);
- 
-       function Qs(ss, ws) {
-         os.c.setFromJson(ss, "player");
-         const us = os.c.saveTexturePack();
-         if (xs.B) {
-           const ss = os.c.toJson();
-           us.then((ws => {
-             ws && (0, qs.e)(ss)
-           }))
-         } else Ks.current ||= ws, bs.current !== os.c.getId() || os.c.getId() === ns.r.CUSTOM && Ks.current ? Gs((() => Us.n)) : Gs(null);
-         Es()
-       }
- ... (13 more removed lines; see GitHub link above)
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(rr) {
+         var Wr = this;
+         if (!Wr.ctx || !Wr.ctx.listener) return Wr;
+         for (var or = Wr._howls.length - 1; or >= 0; or--) Wr._howls[or].stereo(rr);
+         return Wr
+       }, HowlerGlobal.prototype.pos = function(rr, Wr, or) {
+         var mr = this;
+         return mr.ctx && mr.ctx.listener ? (Wr = "number" !== typeof Wr ? mr._pos[1] : Wr, or = "number" !== typeof or ? mr._pos[2] : or, "number" !== typeof rr ? mr._pos : (mr._pos = [rr, Wr, or], "undefined" !== typeof mr.ctx.listener.positionX ? (mr.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(rr, Wr, or, mr, xr, Vr) {
+         var Zr = this;
+         if (!Zr.ctx || !Zr.ctx.listener) return Zr;
+         var dr = Zr._orientation;
+         return Wr = "number" !== typeof Wr ? dr[1] : Wr, or = "number" !== typeof or ? dr[2] : or, mr = "number" !== typeof mr ? dr[3] : mr, xr = "number" !== typeof xr ? dr[4] : xr, Vr = "number" !== typeof Vr ? dr[5] : Vr, "number" !== typeof rr ? dr : (Zr._orientation = [rr, W … [truncated]
+       }, Howl.prototype.init = (rr = Howl.prototype.init, function(Wr) {
+         var or = this;
+         return or._orientation = Wr.orientation || [1, 0, 0], or._stereo = Wr.stereo || null, or._pos = Wr.pos || null, or._pannerAttr = {
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L594` → after: `L778-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L778-L782) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L594)

```diff
-           Qs(ss, !1)
+         }), mr;
+         var xr = "undefined" === typeof Howler.ctx.createStereoPanner ? "spatial" : "stereo";
+         if ("undefined" === typeof or) {
+           if ("number" !== typeof rr) return mr._stereo;
+           mr._stereo = rr, mr._pos = [rr, 0, 0]
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L596-L651` → after: `L784-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L784-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L784-L788) · [Before (L596-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L596-L651)

```diff
-       }(0, cs.useEffect)((() => {
-         bs.current = os.c.getId()
-       }), []);
-       const Cs = us.b,
-         ms = [Cs, ...Object.values(ns.r).filter((ss => ss !== Cs))];
-       return (0, ks.jsx)(ks.Fragment, {
-         children: (0, ks.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, ks.jsx)("div", {
-             className: "TexturePackList",
-             children: ms.map((ss => (0, ks.jsx)(Ms, {
-               id: ss,
-               isSelected: ss === os.c.getId(),
-               setSelected: ls
-             }, ss)))
-           }), os.c.getId() === ns.r.CUSTOM && (0, ks.jsx)(Ps.d, {
- ... (40 more removed lines; see GitHub link above)
+         for (var Vr = mr._getSoundIds(or), Zr = 0; Zr < Vr.length; Zr++) {
+           var dr = mr._soundById(Vr[Zr]);
+           if (dr) {
+             if ("number" !== typeof rr) return dr._stereo;
+             dr._stereo = rr, dr._pos = [rr, 0, 0], dr._node && (dr._pannerAttr.panningModel = "equalpower", dr._panner && dr._panner.pan || Wr(dr, xr), "spatial" === xr ? "undefined" !== typeof dr._panner.positionX ? (dr._panner.positionX.setValueAtTime(rr, Howler.ctx.currentTime … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L653-L748` → after: `L790-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L790-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L790-L858) · [Before (L653-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L653-L748)

```diff
-         }), Zs && (0, ks.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, ks.jsx)(bs.d, {})
-         }), !Zs && Ps && (0, ks.jsx)("div", {
-           className: "TexturePackName",
-           children: Ps
-         }), !Zs && qs && (0, ks.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: qs
-         })]
-       })
-     }
-   },
-   7314: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ks,
- ... (80 more removed lines; see GitHub link above)
+         }
+         return mr
+       }, Howl.prototype.pos = function(rr, or, mr, xr) {
+         var Vr = this;
+         if (!Vr._webAudio) return Vr;
+         if ("loaded" !== Vr._state) return Vr._queue.push({
+           event: "pos",
+           action: function() {
+             Vr.pos(rr, or, mr, xr)
+           }
+         }), Vr;
+         if (or = "number" !== typeof or ? 0 : or, mr = "number" !== typeof mr ? -.5 : mr, "undefined" === typeof xr) {
+           if ("number" !== typeof rr) return Vr._pos;
+           Vr._pos = [rr, or, mr]
+         }
+         for (var Zr = Vr._getSoundIds(xr), dr = 0; dr < Zr.length; dr++) {
+ ... (53 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L750-L800` → after: `L860-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L860-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L860-L891) · [Before (L750-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L750-L800)

```diff
-         }), [ss])
-       }
-   },
-   7326: (ss, ws, Gs) => {
-     function us(ss, ws) {
-       return Es(ss, ws)
-     }
- 
-     function ns(ss, ws) {
-       return Es(cs(ss), cs(ws))
-     }
- 
-     function cs(ss) {
-       var ws, Gs, us, ns, cs;
-       return {
-         textureOverrides: null !== (ws = ss.textureOverrides) && void 0 !== ws ? ws : {},
- ... (35 more removed lines; see GitHub link above)
+         } else 2 === Vr.length && (rr = Vr[0], or = parseInt(Vr[1], 10));
+         for (var Zr = xr._getSoundIds(or), dr = 0; dr < Zr.length; dr++)
+           if (mr = xr._soundById(Zr[dr])) {
+             var Rr = mr._pannerAttr;
+             Rr = {
+               coneInnerAngle: "undefined" !== typeof rr.coneInnerAngle ? rr.coneInnerAngle : Rr.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof rr.coneOuterAngle ? rr.coneOuterAngle : Rr.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof rr.coneOuterGain ? rr.coneOuterGain : Rr.coneOuterGain,
+               distanceModel: "undefined" !== typeof rr.distanceModel ? rr.distanceModel : Rr.distanceModel,
+               maxDistance: "undefined" !== typeof rr.maxDistance ? rr.maxDistance : Rr.maxDistance,
+               refDistance: "undefined" !== typeof rr.refDistance ? rr.refDistance : Rr.refDistance,
+               rolloffFactor: "undefined" !== typeof rr.rolloffFactor ? rr.rolloffFactor : Rr.rolloffFactor,
+               panningModel: "undefined" !== typeof rr.panningModel ? rr.panningModel : Rr.panningModel
+             };
+             var gr = mr._panner;
+             gr ? (gr.coneInnerAngle = Rr.coneInnerAngle, gr.coneOuterAngle = Rr.coneOuterAngle, gr.coneOuterGain = Rr.coneOuterGain, gr.distanceModel = Rr.distanceModel, gr.maxDistance = Rr.maxDistance, gr.refDistance = Rr.refDistance, gr.rolloffFactor = Rr.rolloffFactor, gr.pann … [truncated]
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L802-L806` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/131.js#L893) · [Before (L802-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/131.js#L802-L806)

```diff
-     }
- 
-     function Ks(ss) {
-       return !(null === cs || !(0, ns.f)(cs.pack, ss)) && (cs = null, !0)
-     }
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L4-L8)

```diff
-   7210: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Us,
-       f: () => Zs,
-       j: () => Ps
+   7083: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => Kr
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L10-L260` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L8-L17) · [Before (L10-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L10-L260)

```diff
-     Gs(7214);
-     var us = Gs(1389),
-       ns = Gs(1294),
-       cs = Gs.n(ns),
-       Es = Gs(1629),
-       Ks = (Gs(67), Gs(6104)),
-       bs = Gs(1656),
-       os = Gs(1481);
- 
-     function Zs(ss) {
-       let {
-         children: ws,
-         label: Gs,
-         className: ns,
-         circleInfoText: Ks,
-         disabled: Zs,
- ... (235 more removed lines; see GitHub link above)
+     var mr = or(1820),
+       xr = or(68),
+       Vr = or(1329),
+       Zr = or(1267),
+       dr = or(1259),
+       Rr = or(2527),
+       gr = or(1806),
+       Xr = or(1743),
+       nr = or(1255),
+       Sr = or(20),
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L262-L1007` → after: `L19-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L19-L35) · [Before (L262-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L262-L1007)

```diff
-       xs = Gs(6407),
-       qs = Gs(7228),
-       ks = Gs(1481);
- 
-     function Qs(ss) {
-       return (0, Es.createPortal)((0, ks.jsx)(Us.c, {
-         ...ss
-       }), document.body)
-     }
-     const Ms = Ks.v.map((ss => `worldBuilder:publishingPolicy_${ss}`)),
-       ls = Object.keys(Ks.x).map((ss => `worldBuilder:publishingPolicy_${ss}`));
- 
-     function Cs(ss) {
-       let {
-         onScrolledToEnd: ws
-       } = ss;
- ... (730 more removed lines; see GitHub link above)
+       Br = or(1644),
+       Nr = or(4862),
+       Ur = or(1839),
+       zr = or(1425);
+     const Dr = [{
+         id: "myGames",
+         icon: "joystick",
+         title: "studio:myGames"
+       }, {
+         id: "leaderboard",
+         icon: "trophy",
+         title: "studio:leaderboard"
+       }, {
+         id: "docs",
+         icon: "file-lines",
+         title: "general:docs"
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1009-L1043` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L37-L39) · [Before (L1009-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1009-L1043)

```diff
-         "custom-game-bad-thumbnail": {
-           policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
-           example: null,
-           fix: "thumbnail:rejectionBadThumbnailFix"
-         },
-         "thumbnail-random-irrelevant-content": {
-           policyRows: ["thumbnail:policyMustReflectGame"],
-           example: "thumbnail:rejectionIrrelevantExample",
-           fix: "thumbnail:rejectionIrrelevantFix"
-         },
-         "thumbnail-copyright-content": {
-           policyRows: ["thumbnail:policyCopyrightContent"],
-           example: "thumbnail:rejectionCopyrightExample",
-           fix: "thumbnail:rejectionCopyrightFix"
-         },
-         "thumbnail-unauthorized-bloxd-branding": {
- ... (19 more removed lines; see GitHub link above)
+         myGames: "/studio",
+         leaderboard: "/studio/leaderboard",
+         docs: "/studio/docs"
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1046-L1051` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L42) · [Before (L1046-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1046-L1051)

```diff
-     function As(ss) {
-       let {
-         rejectedThumbnails: ws,
-         isAcknowledging: Gs,
-         onAcknowledge: us
-       } = ss;
+     function Kr() {
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1054-L1071` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L45-L47) · [Before (L1054-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1054-L1071)

```diff
-       } = (0, Ks.B)();
-       return (0, ms.jsxs)("div", {
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
-         children: [(0, ms.jsx)("div", {
-           className: "ThumbnailRejectionNoticeTitle",
-           children: ns("thumbnail:rejectedByModerators")
-         }), ws.map((ss => (0, ms.jsx)(ds, {
-           rejected: ss
-         }, ss.thumbnail.id))), (0, ms.jsx)(cs.q, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: us,
-           disabled: Gs,
-           children: Gs ? (0, ms.jsx)(bs.d, {}) : ns("thumbnail:gotIt")
-         })]
-       })
-     }
- ... (2 more removed lines; see GitHub link above)
+       } = (0, Vr.v)(), Wr = (0, gr.useNavigatePreserveSearch)(), or = (0, mr.n)(), {
+         isUserContextUpdating: Kr
+       } = (0, Zr.d)(), Lr = (0, Rr.f)("studio"), lr = (0, dr.h)(), Qr = (Fr = or.pathname).startsWith(Ur.t) ? null : Fr.startsWith(pr.docs) ? "docs" : Fr.startsWith(pr.leaderboard) ? "leaderboard" : "myGames";
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1073-L1076` → after: `L49-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L49-L57) · [Before (L1073-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1073-L1076)

```diff
-       let {
-         rejected: {
-           thumbnail: Gs,
-           rejection: us
+       const ar = function(rr) {
+         return rr.startsWith(Ur.t) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: pr.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1078-L1213` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L59) · [Before (L1078-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1078-L1213)

```diff
-       } = ss;
-       const {
-         t: ns
-       } = (0, Ks.B)(), cs = null !== (ws = (0, fs.b)(Xs, us.policyId)) && void 0 !== ws ? ws : Xs["custom-game-bad-thumbnail"], Es = new Date(us.at).toLocaleDateString();
-       return (0, ms.jsxs)("div", {
-         className: "RejectedThumbnail",
-         children: [(0, ms.jsxs)("div", {
-           className: "RejectedThumbnailImage",
-           children: [null !== Gs.preview && (0, ms.jsx)("img", {
-             src: Gs.preview,
-             alt: Gs.name
-           }), null === Gs.preview && (0, ms.jsx)(Zs.e, {
-             name: "image-slash"
-           })]
-         }), (0, ms.jsxs)("div", {
-           className: "RejectedThumbnailDetails",
- ... (120 more removed lines; see GitHub link above)
+       }(or.pathname);
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1215-L1223` → after: `L61-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L61-L69) · [Before (L1215-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1215-L1223)

```diff
-         !1 === Qs && fs()
-       }), [Qs, fs]), (0, ms.jsxs)("div", {
-         className: "BloxdForm ThumbnailSection",
-         children: [(0, ms.jsxs)("div", {
-           className: "SectionTitle",
-           children: [qs("thumbnail:gameThumbnail"), hs && (0, ms.jsx)("span", {
-             className: xs()("ThumbnailActionMsg", `ThumbnailActionMsg--${hs.type}`),
-             children: hs.text
-           })]
+         Sr.d.set({
+           gameState: "studio",
+           openEverythingMenuName: null
+         })
+       }), []), (0, zr.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [Lr && (0, zr.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, zr.jsx)(Nr.e, {})
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1225-L1268` → after: `L71-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L71-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L71-L80) · [Before (L1225-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1225-L1268)

```diff
-           className: "SectionBody",
-           children: [gs.length > 0 && (0, ms.jsx)(As, {
-             rejectedThumbnails: gs,
-             isAcknowledging: Fs,
-             onAcknowledge: async function() {
-               zs(!0);
-               const ss = await Promise.allSettled(gs.map((ss => {
-                 let {
-                   thumbnail: ws
-                 } = ss;
-                 return Os.e.deleteSchematicThumbnail(ks, ww(ws))
-               })));
-               if (!Ms.current) return;
-               zs(!1);
-               const ws = ss.filter((ss => "rejected" === ss.status));
-               ws.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", ws), vs({
- ... (28 more removed lines; see GitHub link above)
+           className: "StudioLayoutRight",
+           children: [(0, zr.jsxs)("div", {
+             className: "StudioTop",
+             children: [(0, zr.jsx)(nr.b, {
+               show: !0,
+               socialBarIsDocked: Lr
+             }), (0, zr.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, zr.jsx)(Er.b, {
+                 icon: ar.icon,
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1270` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L82) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1270)

```diff
-                   ss.approved && ds(ss.id)
+                   Wr(ar.to)
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1272-L1353` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L84) · [Before (L1272-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1272-L1353)

```diff
-                 children: [null !== Gs && (0, ms.jsx)("img", {
-                   src: Gs,
-                   alt: ss.name
-                 }), (0, ms.jsx)(cs.X, {
-                   className: "ThumbnailDeleteButton",
-                   onClick: ws => async function(ss, ws) {
-                     ss.stopPropagation();
-                     const Gs = await ns.NotificationProvider.showCustomPopup({
-                         body: ss => (0, ms.jsx)(as, {
-                           imageUrl: sw(ws),
-                           thumbnailName: ws.name,
-                           onClose: ws => {
-                             ws && (ps.current = !0), ss()
-                           }
-                         }),
-                         middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
- ... (66 more removed lines; see GitHub link above)
+                 children: rr(ar.title)
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1355-L1356` → after: `L86-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L86-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L86-L96) · [Before (L1355-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1355-L1356)

```diff
-                 className: "ThumbnailGridItemLabel",
-                 children: qs("thumbnail:uploadThumbnail")
+                 className: "StudioNavTabs",
+                 children: Dr.map((or => (0, zr.jsxs)(Er.cb, {
+                   active: Qr === or.id,
+                   href: pr[or.id],
+                   onClick: () => {
+                     Wr(pr[or.id])
+                   },
+                   children: [(0, zr.jsx)(Br.e, {
+                     name: or.icon
+                   }), !lr && rr(or.title)]
+                 }, or.id)))
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1359-L1698` → after: `L99-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L99-L106) · [Before (L1359-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1359-L1698)

```diff
-           })]
-         })]
-       })
-     }
-     var uw = Gs(2667),
-       nw = Gs(7266),
-       Ew = Gs(7270),
-       Jw = Gs(7308);
- 
-     function Kw(ss) {
-       let {
-         schematicData: ws,
-         setTexturePack: Gs,
-         initializeTexturePack: ns,
-         publishFormEnabled: cs
-       } = ss;
- ... (324 more removed lines; see GitHub link above)
+           }), (0, zr.jsxs)("main", {
+             className: "StudioBottom",
+             children: [Kr && (0, zr.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, zr.jsx)(Xr.d, {})
+             }), !Kr && (0, zr.jsx)("div", {
+               className: "StudioContent",
+               children: (0, zr.jsx)(mr.c, {})
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L1733-L1993` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/132.js#L112) · [Before (L1733-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/132.js#L1733-L1993)

```diff
-   },
-   7266: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Es,
-       e: () => cs
-     });
-     var us = Gs(1396),
-       ns = Gs(1798);
-     async function cs(ss, ws) {
-       try {
-         return await ns.e.getGame(ss, ws, !0)
-       } catch (Gs) {
-         if ((0, ns.h)(Gs)) throw Gs;
-         return console.error("Failed to get game, asking again", Gs), await ns.e.getGame(ss, ws, !0)
-       }
-     }
- ... (245 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   37029: (ss, ws, Gs) => {
+   7106: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L8)

```diff
-     var us = Gs(1294),
+     var mr = or(1247),
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L10-L12` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L10-L16) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L10-L12)

```diff
-       cs = Gs(67),
-       Es = Gs(6407),
-       Ks = Gs(1481);
+       Vr = or(1644),
+       Zr = or(1743),
+       dr = or(4717),
+       Rr = or(773),
+       gr = or(4683),
+       Xr = or(5864),
+       nr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L16-L17` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L20) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L16-L17)

```diff
-         locked: ws,
-         children: Gs
+         game: Wr
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L19-L28` → after: `L22-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L22-L43) · [Before (L19-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L19-L28)

```diff
-       const us = (0, cs.useRef)(null),
-         bs = (0, Es.d)(us, "y");
-       return (0, Ks.jsx)("div", {
-         ref: us,
-         className: ns()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: bs.before,
-           CreateCustomLobbyBodyMoreBelow: bs.after
-         }),
-         "data-pad-ignore": ws || void 0,
-         children: Gs
+       const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         mr = (0, gr.g)(Wr, or),
+         Sr = (0, dr.f)(mr),
+         Er = void 0 !== Sr.blurhash;
+       return (0, nr.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Sr.isLoading && !Er && (0, nr.jsx)(Zr.d, {
+           loaderType: "Secondary"
+         }), !Sr.failed && (null !== Sr.src || Er) && (0, nr.jsx)("div", {
+           className: xr()("SchematicImage", Xr.h, {
+             SchematicImageFadeIn: Sr.fadeIn && !Er
+           }),
+           style: (0, Xr.d)(Sr),
+           children: (0, nr.jsx)(Xr.b, {
+             image: Sr
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L32` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L47) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L32)

```diff
-   40290: (ss, ws, Gs) => {
+   7090: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L34` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L49) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L34)

```diff
-       showFirstWorldSetupV2Popup: () => ks
+       default: () => ar
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L36-L43` → after: `L51-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L51-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L51-L61) · [Before (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L36-L43)

```diff
-     Gs(7214), Gs(37007);
-     var us = Gs(6450),
-       ns = Gs(67),
-       cs = Gs(2710),
-       Es = Gs(1389),
-       Ks = Gs(1618),
-       bs = Gs(37029),
-       os = Gs(7218),
+     or(7099);
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(412),
+       dr = or(1224),
+       Rr = or(400),
+       gr = or(1329),
+       Xr = or(1267),
+       nr = or(1793),
+       Sr = or(7106),
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L45-L66` → after: `L63-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L63-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L63-L241) · [Before (L45-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L45-L66)

```diff
-       Us = Gs(2643),
-       Ps = Gs(37020),
-       xs = Gs(6441),
-       qs = Gs(1481);
- 
-     function ks(ss) {
-       const ws = {
-         requested: !1,
-         closed: !1
-       };
-       Ks.NotificationProvider.showCustomPopup({
-         body: Gs => (0, qs.jsx)(Qs, {
-           flow: ws,
-           close: Gs,
-           ...ss
-         }),
- ... (6 more removed lines; see GitHub link above)
+       Br = or(7112),
+       Nr = or(1743),
+       Ur = or(1806),
+       zr = or(2707),
+       Dr = or(1644),
+       pr = or(1222),
+       Kr = or(4145),
+       Lr = or(7117),
+       lr = or(1839),
+       Qr = or(1425);
+ 
+     function Fr() {
+       const {
+         t: rr
+       } = (0, gr.v)(), Wr = (0, Ur.useNavigatePreserveSearch)(), or = (0, Kr.o)(), xr = (0, mr.useMemo)((() => [...pr.d].sort(((Wr, mr) => {
+         var xr, Vr;
+ ... (163 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L70-L75` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L245-L246) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L70-L75)

```diff
-         flow: ws,
-         close: Gs,
-         onCreating: Ks,
-         onCreated: ks,
-         onFailedClosed: Qs,
-         join: Ms
+         thumbnail: Wr,
+         name: or
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L99` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L249) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L99)

```diff
-         className: "CreateCustomLobby",
+         className: "StudioTableGameCell",
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L101-L165` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L251-L255) · [Before (L101-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L101-L165)

```diff
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, qs.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: ls("homePage:myWorld")
-           })
-         }), (0, qs.jsx)(bs.e, {
-           locked: gs,
-           children: (0, qs.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, qs.jsx)(Ps.e, {
-               value: Cs.defaultGamemode,
-               onChange: ss => {
-                 (0, us.v)(ss) && ss !== Cs.defaultGamemode && ((0, xs.r)({
-                   defaultGamemode: ss
-                 }), ms({
-                   ...Cs,
- ... (49 more removed lines; see GitHub link above)
+           className: "StudioTableThumbnail",
+           children: Wr
+         }), (0, xr.jsx)("span", {
+           className: "StudioTableGameName",
+           children: or
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L211-L216` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L262) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L211-L216)

```diff
-         plugin: ws,
-         callbacks: {
-           isEnabled: Gs,
-           Rm: us
-         },
-         disabled: cs
+         game: Wr
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L218-L269` → after: `L264-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L264-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L264-L269) · [Before (L218-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L218-L269)

```diff
-       const {
-         t: bs
-       } = (0, Es.B)(), os = Gs();
-       return (0, Ks.jsxs)("div", {
-         className: ns()("PluginCard", {
-           PluginCardEnabled: os,
-           PluginCardDisabledForm: cs
-         }),
-         "data-pad-focusable": !0,
-         "aria-disabled": cs || void 0,
-         onClick: () => {
-           cs || us(!os)
-         },
-         children: [(0, Ks.jsx)("div", {
-           className: "PluginCardIcon",
-           children: (0, Ks.jsx)("img", {
- ... (36 more removed lines; see GitHub link above)
+       return (0, xr.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, mr.l)(Wr),
+         alt: ""
+       })
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L271)

```diff
-   37020: (ss, ws, Gs) => {
+   7112: (rr, Wr, or) => {
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L273-L274` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L273) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L273-L274)

```diff
-       e: () => os,
-       i: () => Zs
+       e: () => dr
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L276-L277` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L275-L276) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L276-L277)

```diff
-     Gs(67);
-     var us = Gs(1294),
+     var mr = or(68),
+       xr = or(1247),
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L279-L282` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L278) · [Before (L279-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L279-L282)

```diff
-       cs = Gs(6450),
-       Es = Gs(405),
-       Ks = Gs(1389),
-       bs = Gs(1481);
+       Zr = or(1425);
```

#### 19. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L286-L289` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L282-L286) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L286-L289)

```diff
-         value: ws,
-         onChange: Gs,
-         showAll: us,
-         disabled: os = !1
+         columns: Wr,
+         rows: or,
+         getRowKey: xr,
+         renderRow: dr,
+         className: Rr
```

#### 20. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L291-L316` → after: `L288-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L288-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L288-L299) · [Before (L291-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L291-L316)

```diff
-       const {
-         t: Zs
-       } = (0, Ks.B)();
-       return (0, bs.jsxs)("div", {
-         className: ns()("BloxdForm GamemodeForm", {
-           BasicOptions: !us
-         }),
-         children: [(0, bs.jsx)("div", {
-           className: "SectionTitle",
-           children: Zs("classic:defaultGamemode")
-         }), (0, bs.jsx)("div", {
-           className: "SectionBody",
-           children: cs.B.map((ss => us || (0, cs.v)(ss) ? (0, bs.jsx)("button", {
-             type: "button",
-             className: ns()("WorldGamemode", {
-               Selected: ws === ss
- ... (10 more removed lines; see GitHub link above)
+       return (0, Zr.jsxs)("table", {
+         className: Vr()("Table", Rr),
+         children: [(0, Zr.jsx)("thead", {
+           children: (0, Zr.jsx)("tr", {
+             children: Wr.map((rr => (0, Zr.jsx)("th", {
+               children: rr.header
+             }, rr.key)))
+           })
+         }), (0, Zr.jsx)("tbody", {
+           children: or.map(((rr, Wr) => (0, Zr.jsx)(mr.Fragment, {
+             children: dr(rr, Wr)
+           }, xr(rr))))
```

#### 21. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L360-L361` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/133.js#L304) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/133.js#L360-L361)

```diff
-   7214: () => {},
-   37007: () => {}
+   7099: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   37029: (ss, ws, Gs) => {
+   7106: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L8)

```diff
-     var us = Gs(1294),
+     var mr = or(1247),
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L10-L25` → after: `L10-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L10-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L10-L105) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L10-L25)

```diff
-       cs = Gs(67),
-       Es = Gs(6407),
-       Ks = Gs(1481);
- 
-     function bs(ss) {
-       let {
-         locked: ws,
-         children: Gs
-       } = ss;
-       const us = (0, cs.useRef)(null),
-         bs = (0, Es.d)(us, "y");
-       return (0, Ks.jsx)("div", {
-         ref: us,
-         className: ns()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: bs.before,
-           CreateCustomLobbyBodyMoreBelow: bs.after
+       Vr = or(1644),
+       Zr = or(1743),
+       dr = or(4717),
+       Rr = or(773),
+       gr = or(4683),
+       Xr = or(5864),
+       nr = or(1425);
+ 
+     function Sr(rr) {
+       let {
+         game: Wr
+       } = rr;
+       const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         mr = (0, gr.g)(Wr, or),
+         Sr = (0, dr.f)(mr),
+         Er = void 0 !== Sr.blurhash;
+ ... (80 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L27-L85` → after: `L107-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L107-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L107-L146) · [Before (L27-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L27-L85)

```diff
-         "data-pad-ignore": ws || void 0,
-         children: Gs
-       })
-     }
-   },
-   40294: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       showFirstWorldSetupPopup: () => Qs
-     });
-     Gs(7214), Gs(37007);
-     var us = Gs(6450),
-       ns = Gs(67),
-       cs = Gs(2710),
-       Es = Gs(1389),
-       Ks = Gs(1618),
-       bs = Gs(37029),
- ... (43 more removed lines; see GitHub link above)
+         children: [void 0 !== or && (0, Cr.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: or,
+           alt: ""
+         }), Wr]
+       })
+     }
+ 
+     function Gr(rr) {
+       let {
+         discoverability: Wr
+       } = rr;
+       const {
+         playsPerDay: or,
+         avgPlaytimeMinutes: xr,
+         retention: Vr
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L88` → after: `L149-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L149-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L149-L168) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L88)

```diff
-       } = (0, Es.B)(), [ms, gs] = (0, ns.useState)(us.u), [rs, Ds] = (0, ns.useState)(!1), [ys, Fs] = (0, ns.useState)(!1), [zs, Os] = (0, ns.useState)(""), Is = (0, ns.useRef)(performance.now()), es = (0, Ps.e)();
+       } = (0, Xr.v)(), xr = (0, Kr.useNavigatePreserveSearch)(), {
+         userContext: Vr,
+         isUserContextUpdating: Fr
+       } = (0, Er.d)(), cr = (0, lr.o)(), [er, Ir] = (0, Lr.r)(), vr = (Mr = er.get(wr), Ar.some((rr => rr.scope === Mr)) ? Mr : kr);
+       var Mr;
+       const Jr = function(rr) {
+           return Zr.O.includes(rr) ? rr : null
+         }(er.get(Or)),
+         qr = (0, Lr.g)(er.get(Lr.e)),
+         [Hr, ur] = (0, mr.useState)(null),
+         [Tr, Yr] = (0, mr.useState)(!1);
+ 
+       function sr(rr) {
+         Ir((Wr => {
+           (0, Lr.k)(Wr, wr, rr.scope === kr ? null : rr.scope), (0, Lr.k)(Wr, Or, rr.category), (0, Lr.o)(Wr, rr.page)
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L90-L103` → after: `L170-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L170-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L170-L227) · [Before (L90-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L90-L103)

```diff
-         (0, qs.v)()
-       }), []);
-       const Bs = () => (performance.now() - Is.current) / 1e3,
-         Hs = ss => ({
-           isEnabled: () => ms.plugins[ss],
-           Rm: ws => {
-             (0, qs.r)({
-               plugin: ss,
-               enabled: ws
-             }), gs({
-               ...ms,
-               plugins: {
-                 ...ms.plugins,
-                 [ss]: ws
+         if (Fr) return;
+         let rr = !1;
+         return ur(null), Yr(!1), nr.e.getPublishedGamePreviews(Vr, {
+           searchQuery: null,
+           pageNumber: qr,
+           pageSize: fr,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Jr ? [Jr] : [],
+           upAndComing: !1,
+           dormantGames: Pr,
+           sortByEngagementScore: !0,
+           firstPartyGameNames: ir ? gr.d : void 0,
+           includeOwners: !0
+ ... (42 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L107-L124` → after: `L394-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L394-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L394-L410) · [Before (L107-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L107-L124)

```diff
-         }),
-         Ts = ss => {
-           (0, qs.j)(ss, Bs()), ws.requested = !0, Fs(!0), Ks(!0), Os(""), (0, qs.t)(ms), cs.b.createPersonalWorld(ms).then((ss => {
-             Ks(!1);
-             const us = Qs(ss);
-             !ws.closed && es.current ? (Gs(), ls(ss)) : us || (0, qs.p)("Uo")
-           }), (ss => {
-             if (console.error("Failed to create personal world:", ss), Ks(!1), ws.requested = !1, ws.closed || !es.current) return (0, qs.p)("none"), void Ms(ss);
-             Os(ss.message), Fs(!1)
-           }))
-         };
-       (0, ns.useLayoutEffect)((() => {
-         ws.requestClose = ss => {
-           if (ws.requested || zs) return (0, qs.j)(ss, Bs()), void Gs();
-           Ts(ss)
-         }
- ... (2 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+   },
+   7117: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       f: () => Vr
+     });
+     var mr = or(1839),
+       xr = or(1425);
+ 
+     function Vr(rr) {
+       let {
+         thumbnail: Wr,
+         name: or
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L126` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L412) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L126)

```diff
-         className: "CreateCustomLobby FirstWorldSetup",
+         className: "StudioTableGameCell",
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L128-L131` → after: `L414-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L414-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L414-L467) · [Before (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L128-L131)

```diff
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, ks.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: Cs("homePage:myWorld")
+           className: "StudioTableThumbnail",
+           children: Wr
+         }), (0, xr.jsx)("span", {
+           className: "StudioTableGameName",
+           children: or
+         })]
+       })
+     }
+ 
+     function Zr(rr) {
+       let {
+         game: Wr
+       } = rr;
+       return (0, xr.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, mr.l)(Wr),
+ ... (38 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L133-L199` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L469-L472) · [Before (L133-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L133-L199)

```diff
-         }), (0, ks.jsxs)("div", {
-           className: "FirstWorldSetupLead",
-           children: [(0, ks.jsx)("div", {
-             className: "FirstWorldSetupSummary",
-             children: hs
-           }), (0, ks.jsx)(Us.q, {
-             className: "FirstWorldSetupPlay",
-             padDefaultFocus: !0,
-             loading: ys,
-             onClick: () => {
-               Ts("play")
-             },
-             children: Cs("general:play")
-           }), zs && (0, ks.jsx)("div", {
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: zs
- ... (51 more removed lines; see GitHub link above)
+         }), (0, Zr.jsx)("tbody", {
+           children: or.map(((rr, Wr) => (0, Zr.jsx)(mr.Fragment, {
+             children: dr(rr, Wr)
+           }, xr(rr))))
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L204-L395` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/134.js#L477-L486) · [Before (L204-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/134.js#L204-L395)

```diff
-   7218: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => os
-     });
-     var us = Gs(1294),
-       ns = Gs.n(us),
-       cs = Gs(6450),
-       Es = Gs(1389),
-       Ks = Gs(1481);
-     const bs = [...cs.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function os(ss) {
-       const {
-         disabled: ws,
-         hideWrapper: Gs
-       } = ss, {
- ... (176 more removed lines; see GitHub link above)
+   7099: () => {},
+   8630: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   8636: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   8638: rr => {
+     rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L4-L19)

```diff
-   7261: (ss, ws) => {
-     ws.e = function(ss, ws) {
-       if (ss && ws) {
-         var Gs = Array.isArray(ws) ? ws : ws.split(","),
-           us = ss.name || "",
-           ns = (ss.type || "").toLowerCase(),
-           cs = ns.replace(/\/.*$/, "");
-         return Gs.some((function(ss) {
-           var ws = ss.trim().toLowerCase();
-           return "." === ws.charAt(0) ? us.toLowerCase().endsWith(ws) : ws.endsWith("/*") ? cs === ws.replace(/\/.*$/, "") : ns === ws
-         }))
-       }
-       return !0
-     }
-   },
-   7242: (ss, ws, Gs) => {
+   40486: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L21` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L6-L12) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L21)

```diff
-       c: () => qw
+       c: () => Ur,
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L23-L25` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L14-L22) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L23-L25)

```diff
-     var us = Gs(67),
-       ns = Gs(7244),
-       cs = Gs.n(ns);
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L27-L35` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L24-L29) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L27-L35)

```diff
-     function Es(ss, ws, Gs, us) {
-       return new(Gs || (Gs = Promise))((function(ns, cs) {
-         function Es(ss) {
-           try {
-             bs(us.next(ss))
-           } catch (ws) {
-             cs(ws)
-           }
-         }
+     function Sr() {
+       var rr;
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
+       })
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L37-L43` → after: `L31-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L31-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L31-L47) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L37-L43)

```diff
-         function Ks(ss) {
-           try {
-             bs(us.throw(ss))
-           } catch (ws) {
-             cs(ws)
-           }
-         }
+     function Er(rr) {
+       var Wr;
+       let {
+         show: or
+       } = rr;
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
+         var rr;
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
+       })
+     }
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L45-L49` → after: `L49-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L49-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L49-L63) · [Before (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L45-L49)

```diff
-         function bs(ss) {
-           var ws;
-           ss.done ? ns(ss.value) : (ws = ss.value, ws instanceof Gs ? ws : new Gs((function(ss) {
-             ss(ws)
-           }))).then(Es, Ks)
+     function Nr(rr) {
+       let Wr = Br.get(rr);
+       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
+     }
+ 
+     function Ur(rr) {
+       let {
+         placement: Wr = "bottom"
+       } = rr;
+       const or = (0, gr.useRef)(null);
+       return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
+         ref: or,
+         id: `clientGameHud-${Wr}`,
+         style: {
+           display: "contents"
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L51-L52` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L65) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L51-L52)

```diff
-         bs((us = us.apply(ss, ws || [])).next())
-       }))
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L55-L60` → after: `L68-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L68-L87) · [Before (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L55-L60)

```diff
-     function Ks(ss, ws) {
-       var Gs, us, ns, cs, Es = {
-         label: 0,
-         sent: function() {
-           if (1 & ns[0]) throw ns[1];
-           return ns[1]
+     function zr(rr) {
+       return (0, Rr.h)(Nr(rr))
+     }
+ 
+     function Dr(rr) {
+       let {
+         children: Wr,
+         placement: or = "bottom"
+       } = rr;
+       const mr = zr(or);
+       return mr ? (0, Xr.createPortal)(Wr, mr) : null
+     }
+     const pr = new Rr.d;
+ 
+     function Kr() {
+       const rr = (0, Rr.h)(pr);
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L62-L128` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L89-L92) · [Before (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L62-L128)

```diff
-         trys: [],
-         ops: []
-       };
-       return cs = {
-         next: Ks(0),
-         throw: Ks(1),
-         return: Ks(2)
-       }, "function" === typeof Symbol && (cs[Symbol.iterator] = function() {
-         return this
-       }), cs;
- 
-       function Ks(Ks) {
-         return function(bs) {
-           return function(Ks) {
-             if (Gs) throw new TypeError("Generator is already executing.");
-             for (; cs && (cs = 0, Ks[0] && (Es = 0)), Es;) try {
- ... (51 more removed lines; see GitHub link above)
+         children: (0, nr.jsx)(Ur, {
+           placement: "topCentre"
+         })
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L130` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L94-L107) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L130)

```diff
-     Object.create;
+   },
+   7106: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Sr
+     });
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(1644),
+       Zr = or(1743),
+       dr = or(4717),
+       Rr = or(773),
+       gr = or(4683),
+       Xr = or(5864),
+       nr = or(1425);
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L132-L148` → after: `L109-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L109-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L109-L156) · [Before (L132-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L132-L148)

```diff
-     function bs(ss, ws) {
-       var Gs = "function" === typeof Symbol && ss[Symbol.iterator];
-       if (!Gs) return ss;
-       var us, ns, cs = Gs.call(ss),
-         Es = [];
-       try {
-         for (;
-           (void 0 === ws || ws-- > 0) && !(us = cs.next()).done;) Es.push(us.value)
-       } catch (Ks) {
-         ns = {
-           error: Ks
-         }
-       } finally {
-         try {
-           us && !us.done && (Gs = cs.return) && Gs.call(cs)
-         } finally {
- ... (1 more removed lines; see GitHub link above)
+     function Sr(rr) {
+       let {
+         game: Wr
+       } = rr;
+       const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         mr = (0, gr.g)(Wr, or),
+         Sr = (0, dr.f)(mr),
+         Er = void 0 !== Sr.blurhash;
+       return (0, nr.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Sr.isLoading && !Er && (0, nr.jsx)(Zr.d, {
+           loaderType: "Secondary"
+         }), !Sr.failed && (null !== Sr.src || Er) && (0, nr.jsx)("div", {
+           className: xr()("SchematicImage", Xr.h, {
+             SchematicImageFadeIn: Sr.fadeIn && !Er
+           }),
+ ... (32 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L150-L242` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L158-L159) · [Before (L150-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L150-L242)

```diff
-       }
-       return Es
-     }
- 
-     function os(ss, ws, Gs) {
-       if (Gs || 2 === arguments.length)
-         for (var us, ns = 0, cs = ws.length; ns < cs; ns++) !us && ns in ws || (us || (us = Array.prototype.slice.call(ws, 0, ns)), us[ns] = ws[ns]);
-       return ss.concat(us || Array.prototype.slice.call(ws))
-     }
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var Zs = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
- ... (77 more removed lines; see GitHub link above)
+       } : rr)) : rr
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L244-L254` → after: `L161-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L161-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L161-L185) · [Before (L244-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L244-L254)

```diff
-     function Us(ss, ws) {
-       var Gs = function(ss) {
-         var ws = ss.name;
-         if (ws && -1 !== ws.lastIndexOf(".") && !ss.type) {
-           var Gs = ws.split(".").pop().toLowerCase(),
-             us = Zs.get(Gs);
-           us && Object.defineProperty(ss, "type", {
-             value: us,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function nr(rr) {
+       var Wr, or;
+       let {
+         title: mr,
+         buttonText: nr,
+         onClick: Sr,
+         analyticsClick: Er,
+         touchPressOn: Br,
+         compact: Nr = !1
+       } = rr;
+       return (0, gr.jsxs)("div", {
+         className: xr()("ShopHyperOffer", {
+           Compact: Nr
+         }),
+         "data-pad-focusable": !0,
+         ...(0, Vr.getAnalyticsClickAttributes)(Er),
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L256-L268` → after: `L187-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L187-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L187-L193) · [Before (L256-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L256-L268)

```diff
-         }
-         return ss
-       }(ss);
-       if ("string" !== typeof Gs.path) {
-         var us = ss.webkitRelativePath;
-         Object.defineProperty(Gs, "path", {
-           value: "string" === typeof ws ? ws : "string" === typeof us && us.length > 0 ? us : ss.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return Gs
+         }), !Nr && void 0 !== nr && (0, gr.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, gr.jsx)(Rr.d, {
+             text: null !== (or = Xr(nr)) && void 0 !== or ? or : ""
+           })
+         })]
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L270` → after: `L195-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L195-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L195-L203) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L270)

```diff
-     var Ps = [".DS_Store", "Thumbs.db"];
+   },
+   7112: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => dr
+     });
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1425);
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L273` → after: `L206-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L206-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L206-L226) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L273)

```diff
-       return "object" === typeof ss && null !== ss
+       let {
+         columns: Wr,
+         rows: or,
+         getRowKey: xr,
+         renderRow: dr,
+         className: Rr
+       } = rr;
+       return (0, Zr.jsxs)("table", {
+         className: Vr()("Table", Rr),
+         children: [(0, Zr.jsx)("thead", {
+           children: (0, Zr.jsx)("tr", {
+             children: Wr.map((rr => (0, Zr.jsx)("th", {
+               children: rr.header
+             }, rr.key)))
+           })
+         }), (0, Zr.jsx)("tbody", {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L277-L279` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L238) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L277-L279)

```diff
-       return ls(ss.target.files).map((function(ss) {
-         return Us(ss)
-       }))
+       return dr(rr, Rr)
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L283-L296` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L242-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L242-L246) · [Before (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L283-L296)

```diff
-       return Es(this, void 0, void 0, (function() {
-         return Ks(this, (function(ws) {
-           switch (ws.label) {
-             case 0:
-               return [4, Promise.all(ss.map((function(ss) {
-                 return ss.getFile()
-               })))];
-             case 1:
-               return [2, ws.sent().map((function(ss) {
-                 return Us(ss)
-               }))]
-           }
-         }))
-       }))
+       return dr(rr, gr)
+     }
+ 
+     function Zr(rr) {
+       return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L300-L316` → after: `L250-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L250-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L250-L263) · [Before (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L300-L316)

```diff
-       return Es(this, void 0, void 0, (function() {
-         var Gs;
-         return Ks(this, (function(us) {
-           switch (us.label) {
-             case 0:
-               return ss.items ? (Gs = ls(ss.items).filter((function(ss) {
-                 return "file" === ss.kind
-               })), "drop" !== ws ? [2, Gs] : [4, Promise.all(Gs.map(Cs))]) : [3, 2];
-             case 1:
-               return [2, Ms(ms(us.sent()))];
-             case 2:
-               return [2, Ms(ls(ss.files).map((function(ss) {
-                 return Us(ss)
-               })))]
-           }
-         }))
- ... (1 more removed lines; see GitHub link above)
+       const [, or] = (0, mr.useState)(null);
+       return (0, mr.useEffect)((() => {
+         if (0 === rr) return;
+         const mr = window.setInterval((() => {
+           const mr = Wr(rr);
+           or((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.endsAt) === rr && Wr.value === mr ? Wr : {
+             endsAt: rr,
+             value: mr
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(mr)
+         }
+       }), [rr, Wr]), Wr(rr)
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L320-L322` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L267) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L320-L322)

```diff
-       return ss.filter((function(ss) {
-         return -1 === Ps.indexOf(ss.name)
-       }))
+       return (rr - performance.now()) / 1e3
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L326-L329` → after: `L271-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L271-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L271-L291) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L326-L329)

```diff
-       if (null === ss) return [];
-       for (var ws = [], Gs = 0; Gs < ss.length; Gs++) {
-         var us = ss[Gs];
-         ws.push(us)
+       return Math.max(0, Math.ceil(Rr(rr)))
+     }
+   },
+   11231: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Vr,
+       f: () => xr
+     });
+     let mr = null;
+     const xr = function(rr) {
+         const Wr = {
+           cycle: rr,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return mr = Wr, () => {
+           mr === Wr && (mr = null)
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L331` → after: `L293-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L293-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L293-L325) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L331)

```diff
-       return ws
+   },
+   63976: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr
+     });
+     const mr = 1e3;
+ 
+     function xr(rr, Wr) {
+       const or = performance.now() + rr;
+       return 0 !== Wr && Math.abs(or - Wr) < mr ? Wr : or
+     }
+   },
+   40308: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Xr,
+       h: () => Vr,
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L335-L337` → after: `L329-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L329-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L329-L337) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L335-L337)

```diff
-       if ("function" !== typeof ss.webkitGetAsEntry) return gs(ss);
-       var ws = ss.webkitGetAsEntry();
-       return ws && ws.isDirectory ? Ds(ws) : gs(ss)
+       return Zr = rr, Rr(), () => {
+         Zr === rr && (Zr = null, Rr())
+       }
+     }
+     const Xr = "clientGameHeldItemLabelChanged";
+     let nr = null;
+ 
+     function Sr() {
+       return (0, xr.f)() ? null : nr
```

#### 24. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L341-L343` → after: `L341-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L341-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L341-L369) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L341-L343)

```diff
-       return ss.reduce((function(ss, ws) {
-         return os(os([], bs(ss), !1), bs(Array.isArray(ws) ? ms(ws) : [ws]), !1)
-       }), [])
+       return nr = rr, mr.l.Un(Xr), () => {
+         nr === rr && (nr = null, mr.l.Un(Xr))
+       }
+     }
+   },
+   63969: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Vr,
+       h: () => Zr
+     });
+     var mr = or(25),
+       xr = or(1672);
+     class Vr {
+       constructor(rr, Wr) {
+         this.sliceEvent = rr, this.slices = Wr, this.seq = 0
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L347-L350` → after: `L386-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L386-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L386-L404) · [Before (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L347-L350)

```diff
-       var ws = ss.getAsFile();
-       if (!ws) return Promise.reject("".concat(ss, " is not a File"));
-       var Gs = Us(ws);
-       return Promise.resolve(Gs)
+       let {
+         place: Wr,
+         hidden: or = !1,
+         children: mr
+       } = rr;
+       return "OverHotbar" !== Wr ? (0, Zr.jsx)("div", {
+         className: xr()("ClientGameCentreSlot", Wr, {
+           Hidden: or
+         }),
+         children: mr
+       }) : (0, Zr.jsx)(Vr.d, {
+         children: (0, Zr.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, Zr.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: mr
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L354-L358` → after: `L416-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L416-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L416-L423) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L354-L358)

```diff
-       return Es(this, void 0, void 0, (function() {
-         return Ks(this, (function(ws) {
-           return [2, ss.isDirectory ? Ds(ss) : ys(ss)]
-         }))
-       }))
+       let {
+         status: Wr,
+         cards: or
+       } = rr;
+       const Zr = (0, mr.j)("localPlayerAlive");
+       return (0, xr.o)() ? null : (0, Vr.jsxs)(Vr.Fragment, {
+         children: [Wr, Zr && or]
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L362-L394` → after: `L445-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L445-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L445-L474) · [Before (L362-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L362-L394)

```diff
-       var ws = ss.createReader();
-       return new Promise((function(ss, Gs) {
-         var us = [];
-         ! function ns() {
-           var cs = this;
-           ws.readEntries((function(ws) {
-             return Es(cs, void 0, void 0, (function() {
-               var cs, Es, bs;
-               return Ks(this, (function(Ks) {
-                 switch (Ks.label) {
-                   case 0:
-                     if (ws.length) return [3, 5];
-                     Ks.label = 1;
-                   case 1:
-                     return Ks.trys.push([1, 3, , 4]), [4, Promise.all(us)];
-                   case 2:
- ... (17 more removed lines; see GitHub link above)
+       let {
+         waiting: Wr,
+         waitingFor: or,
+         startsAt: xr,
+         lead: Vr,
+         children: Zr
+       } = rr;
+       const [Rr, gr] = (0, mr.useState)(null), [Xr, Sr] = (0, mr.useState)(null), {
+         top: Er
+       } = (0, dr.G)(Rr, Xr);
+       return (0, nr.jsx)("div", {
+         ref: Sr,
+         className: "LobbyStatusContainer",
+         style: null === Er ? void 0 : {
+           top: Er
+         },
+ ... (14 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L398-L409` → after: `L478-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L478-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L478-L508) · [Before (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L398-L409)

```diff
-       return Es(this, void 0, void 0, (function() {
-         return Ks(this, (function(ws) {
-           return [2, new Promise((function(ws, Gs) {
-             ss.file((function(Gs) {
-               var us = Us(Gs, ss.fullPath);
-               ws(us)
-             }), (function(ss) {
-               Gs(ss)
-             }))
-           }))]
-         }))
-       }))
+       let {
+         waiting: Wr,
+         waitingFor: or,
+         startsAt: mr,
+         lead: xr
+       } = rr;
+       const {
+         t: Zr
+       } = (0, Xr.v)(), dr = (0, Rr.i)(Wr ? 0 : mr);
+       return (0, nr.jsxs)("div", {
+         className: "LobbyCountdown",
+         children: [void 0 !== xr && (0, nr.jsx)("span", {
+           className: "LobbyCountdownLead",
+           children: xr
+         }), Wr && (0, nr.jsx)("span", {
+           className: "LobbyCountdownLabel",
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L414-L420` → after: `L512-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L512-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L512-L538) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L414-L420)

```diff
-       return function(ss) {
-         if (Array.isArray(ss)) return Ts(ss)
-       }(ss) || function(ss) {
-         if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
-       }(ss) || Hs(ss) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         count: Wr,
+         cap: or,
+         mine: mr,
+         style: xr,
+         label: Zr,
+         className: dr,
+         title: Rr
+       } = rr;
+       const {
+         t: gr
+       } = (0, Xr.v)();
+       return (0, nr.jsxs)("span", {
+         className: Vr()("LobbyPad", dr, {
+           Mine: mr,
+           Full: Wr >= or
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L423-L431` → after: `L541-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L541-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L541-L553) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L423-L431)

```diff
-     function Os(ss, ws) {
-       var Gs = Object.keys(ss);
-       if (Object.getOwnPropertySymbols) {
-         var us = Object.getOwnPropertySymbols(ss);
-         ws && (us = us.filter((function(ws) {
-           return Object.getOwnPropertyDescriptor(ss, ws).enumerable
-         }))), Gs.push.apply(Gs, us)
-       }
-       return Gs
+     function Ur(rr) {
+       let {
+         onPad: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Xr.v)(), {
+         isTouchScreen: mr
+       } = (0, gr.s)(["isTouchScreen"]);
+       return (0, nr.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: or(mr ? "clientGameLobby:teamHintTouch" : Wr ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L435-L440` → after: `L557-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L557-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L557-L624) · [Before (L435-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L435-L440)

```diff
-       for (var ws = 1; ws < arguments.length; ws++) {
-         var Gs = null != arguments[ws] ? arguments[ws] : {};
-         ws % 2 ? Os(Object(Gs), !0).forEach((function(ws) {
-           es(ss, ws, Gs[ws])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : Os(Object(Gs)).forEach((function(ws) {
-           Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
+       let {
+         count: Wr,
+         max: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Xr.v)();
+       return (0, nr.jsxs)("span", {
+         className: "LobbyPlayers",
+         children: [(0, nr.jsx)(Zr.e, {
+           name: "user-group"
+         }), mr("clientGameLobby:players", {
+           count: Wr,
+           max: or
+         })]
+       })
+ ... (52 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L443` → after: `L627-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L627-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L627-L648) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L443)

```diff
-       return ss
+       dispose() {
+         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
+       }
+       flush() {
+         const rr = this.view.pending;
+         this.unsent && null !== rr && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(mr.o, {
+           lobbyMapKey: rr
+         }), this.spacingTimer = setTimeout((() => {
+           this.spacingTimer = null, this.flush()
+         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
+           this.pendingTimer = null, this.unsent || this.view.pending !== rr || this.set({
+             ...this.view,
+             pending: null
+           })
+         }), xr.b))
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L446-L452` → after: `L651-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L651-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L651-L654) · [Before (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L446-L452)

```diff
-     function es(ss, ws, Gs) {
-       return ws in ss ? Object.defineProperty(ss, ws, {
-         value: Gs,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ss[ws] = Gs, ss
+     function Rr(rr) {
+       return new dr((rr => {
+         Vr.l.Un(Zr, rr, !0)
+       }), rr)
```

#### 34. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L455-L478` → after: `L694-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L694-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L694-L697) · [Before (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L455-L478)

```diff
-     function Bs(ss, ws) {
-       return function(ss) {
-         if (Array.isArray(ss)) return ss
-       }(ss) || function(ss, ws) {
-         var Gs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
-         if (null == Gs) return;
-         var us, ns, cs = [],
-           Es = !0,
-           Ks = !1;
-         try {
-           for (Gs = Gs.call(ss); !(Es = (us = Gs.next()).done) && (cs.push(us.value), !ws || cs.length !== ws); Es = !0);
-         } catch (bs) {
-           Ks = !0, ns = bs
-         } finally {
-           try {
-             Es || null == Gs.return || Gs.return()
- ... (8 more removed lines; see GitHub link above)
+     function fr(rr) {
+       var Wr;
+       let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ar;
+       return null !== (Wr = (0, Cr.d)(or, rr)) && void 0 !== Wr ? Wr : null
```

#### 35. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L481-L486` → after: `L712-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L712-L714) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L481-L486)

```diff
-     function Hs(ss, ws) {
-       if (ss) {
-         if ("string" === typeof ss) return Ts(ss, ws);
-         var Gs = Object.prototype.toString.call(ss).slice(8, -1);
-         return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? Ts(ss, ws) : void 0
-       }
+     function Jr() {
+       var rr, Wr;
+       return null !== (rr = null === (Wr = fr(Zr.d)) || void 0 === Wr ? void 0 : Wr.price) && void 0 !== rr ? rr : null
```

#### 36. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L489-L503` → after: `L717-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L717-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L717-L728) · [Before (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L489-L503)

```diff
-     function Ts(ss, ws) {
-       (null == ws || ws > ss.length) && (ws = ss.length);
-       for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
-       return us
-     }
-     var hs = "file-invalid-type",
-       Ss = "file-too-large",
-       ts = "file-too-small",
-       Rs = "too-many-files",
-       Ws = function(ss) {
-         ss = Array.isArray(ss) && 1 === ss.length ? ss[0] : ss;
-         var ws = Array.isArray(ss) ? "one of ".concat(ss.join(", ")) : ss;
-         return {
-           code: hs,
-           message: "File type must be ".concat(ws)
+     function qr(rr, Wr, or, xr) {
+       const {
+         t: Vr
+       } = (0, lr.v)(), [dr, Rr] = (0, mr.useState)(!1), [gr, Xr] = (0, mr.useState)(!1), nr = xr && "open" === (null === rr || void 0 === rr ? void 0 : rr[0]) ? rr[1] : null, Sr = xr && "pending" === (null === rr || void 0 === rr ? void 0 : rr[0]);
+       (0, mr.useEffect)((() => {
+         if (!xr) return;
+         Wr.showAddMap(!0);
+         const rr = setInterval((() => {
+           Wr.showAddMap(!0)
+         }), Ir);
+         return () => {
+           clearInterval(rr), Wr.showAddMap(!1)
```

#### 37. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L505-L509` → after: `L730-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L730-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L730-L736) · [Before (L505-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L505-L509)

```diff
-       },
-       Vs = function(ss) {
-         return {
-           code: Ss,
-           message: "File is larger than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
+       }), [xr, Wr]), (0, mr.useEffect)((() => {
+         if (!gr) return;
+         const rr = setTimeout((() => {
+           Xr(!1)
+         }), wr.b);
+         return () => {
+           clearTimeout(rr)
```

#### 38. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L511-L515` → after: `L738-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L738-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L738-L785) · [Before (L511-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L511-L515)

```diff
-       },
-       Ls = function(ss) {
-         return {
-           code: ts,
-           message: "File is smaller than ".concat(ss, " ").concat(1 === ss ? "byte" : "bytes")
+       }), [gr, rr]);
+       const Er = Sr || void 0 !== rr && null !== rr && "open" !== rr[0];
+       (0, mr.useEffect)((() => {
+         Er && gr && Xr(!1)
+       }), [Er, gr]), (0, mr.useEffect)((() => {
+         null === nr && Rr(!1)
+       }), [nr]);
+       return {
+         maps: nr,
+         adding: Sr || gr,
+         pickerOpen: dr && null !== nr,
+         pressAdd: () => {
+           (0, Or.g)({
+             id: "map_vote.add_map"
+           }), Rr(!0)
+         },
+ ... (32 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L517-L521` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L787-L788) · [Before (L517-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L517-L521)

```diff
-       },
-       ps = {
-         code: Rs,
-         message: "Too many files"
-       };
+       }
+     }
```

#### 40. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L523-L525` → after: `L790-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L790-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L790-L810) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L523-L525)

```diff
-     function vs(ss, ws) {
-       var Gs = "application/x-moz-file" === ss.type || (0, Fs.e)(ss, ws);
-       return [Gs, Gs ? null : Ws(ws)]
+     function Hr(rr) {
+       let {
+         name: Wr,
+         src: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, lr.v)();
+       return (0, er.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, er.jsx)("img", {
+           alt: "",
+           src: or
+         }), (0, er.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: Wr
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L528-L536` → after: `L813-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L813-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L813-L820) · [Before (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L528-L536)

```diff
-     function Ys(ss, ws, Gs) {
-       if (as(ss.size))
-         if (as(ws) && as(Gs)) {
-           if (ss.size > Gs) return [!1, Vs(Gs)];
-           if (ss.size < ws) return [!1, Ls(ws)]
-         } else {
-           if (as(ws) && ss.size < ws) return [!1, Ls(ws)];
-           if (as(Gs) && ss.size > Gs) return [!1, Vs(Gs)]
-         } return [!0, null]
+     function ur(rr) {
+       let {
+         price: Wr
+       } = rr;
+       return (0, er.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, er.jsx)(hr.f, {}), Wr]
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L539-L540` → after: `L823-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L823-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L823-L842) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L539-L540)

```diff
-     function as(ss) {
-       return void 0 !== ss && null !== ss
+     function Tr(rr) {
+       let {
+         adding: Wr,
+         price: or,
+         onOpen: mr
+       } = rr;
+       const {
+         t: xr
+       } = (0, lr.v)();
+       return (0, er.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: Wr,
+         ...(0, Qr.f)(mr, "pointerup"),
+         children: [(0, er.jsx)(Rr.e, {
+           name: "plus"
+ ... (4 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L544` → after: `L846-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L846-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L846-L883) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L544)

```diff
-       return "function" === typeof ss.isPropagationStopped ? ss.isPropagationStopped() : "undefined" !== typeof ss.cancelBubble && ss.cancelBubble
+       let {
+         maps: Wr,
+         imageDir: or,
+         onPick: mr,
+         onBack: xr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, lr.v)();
+       return (0, er.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, er.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, er.jsx)("span", {
+             className: "MapVoteTitle",
+             children: Vr("mapPick:pickTitle")
+ ... (22 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L548-L550` → after: `L887-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L887-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L887-L910) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L548-L550)

```diff
-       return ss.dataTransfer ? Array.prototype.some.call(ss.dataTransfer.types, (function(ss) {
-         return "Files" === ss || "application/x-moz-file" === ss
-       })) : !!ss.target && !!ss.target.files
+       let {
+         name: Wr,
+         src: or,
+         onPick: xr
+       } = rr;
+       const [Vr, Zr] = (0, mr.useState)(!1);
+       return (0, er.jsxs)("button", {
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Qr.f)(xr, "pointerup"),
+         children: [(0, er.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !Vr && (0, er.jsx)("img", {
+             alt: "",
+             src: or,
+             onError: () => {
+ ... (8 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L554` → after: `L914-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L914-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L914-L931) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L554)

```diff
-       ss.preventDefault()
+       var Wr;
+       let {
+         addedBy: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, lr.v)(), xr = null === (Wr = (0, Lr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.name, Vr = xr ? mr("mapPick:addedBy", {
+         player: (0, Gr.e)(xr, cr.gameBridge.latest("hiddenPlayerNames"))
+       }) : mr("mapPick:addedTag");
+       return (0, er.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, er.jsx)(Rr.e, {
+           name: "plus"
+         }), (0, er.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: Vr
+ ... (2 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L558-L564` → after: `L949-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L949-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L949-L1240) · [Before (L558-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L558-L564)

```diff
-       for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
-       return function(ss) {
-         for (var Gs = arguments.length, us = new Array(Gs > 1 ? Gs - 1 : 0), ns = 1; ns < Gs; ns++) us[ns - 1] = arguments[ns];
-         return ws.some((function(ws) {
-           return !fs(ss) && ws && ws.apply(void 0, [ss].concat(us)), fs(ss)
-         }))
-       }
+       const rr = (0, Dr.p)();
+       return 1 === rr.length && rr[0] === gW && ((0, Dr.t)(gW), !0)
+     }
+ 
+     function SW(rr) {
+       var Wr, or, xr, Sr, Er;
+       let {
+         maps: Dr,
+         myVoteWeight: Lr,
+         votes: Cr,
+         imageDir: Ar,
+         mutationLabel: fr,
+         className: wr,
+         mapAdd: kr
+       } = rr;
+       const {
+ ... (276 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L568` → after: `L1244-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1244-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1244-L1257) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L568)

```diff
-       return "audio/*" === ss || "video/*" === ss || "image/*" === ss || "text/*" === ss || /\w+\/[-+.\w]+/g.test(ss)
+       let {
+         voters: Wr
+       } = rr;
+       const or = (0, Lr.j)("players");
+       return (0, er.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: Wr.slice(0, XW).map((rr => {
+           var Wr;
+           const mr = null === (Wr = or.byId[rr]) || void 0 === Wr ? void 0 : Wr.cosmetics;
+           return mr && (0, er.jsx)(Er.e, {
+             cosmetics: mr
+           }, rr)
+         }))
+       })
```

#### 48. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L572` → after: `L1277-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1277-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1277-L1318) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(ss)
+       let {
+         titleId: Wr,
+         title: or,
+         meta: mr,
+         leading: Rr,
+         className: Xr,
+         children: Sr,
+         footer: Er
+       } = rr;
+       return (0, nr.jsx)(dr.c, {
+         close: gr.o,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, nr.jsxs)("section", {
+           className: xr()("MatchBoard", Xr),
+           role: "dialog",
+ ... (26 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L580-L586` → after: `L1322-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1322-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1322-L1342) · [Before (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L580-L586)

```diff
-       return function(ss) {
-         if (Array.isArray(ss)) return Kw(ss)
-       }(ss) || function(ss) {
-         if ("undefined" !== typeof Symbol && null != ss[Symbol.iterator] || null != ss["@@iterator"]) return Array.from(ss)
-       }(ss) || Jw(ss) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let {
+         columns: Wr,
+         teamStyle: or,
+         rows: mr,
+         getRowKey: Vr,
+         renderRow: Zr,
+         className: dr
+       } = rr;
+       return (0, nr.jsx)("div", {
+         className: xr()("MatchBoardColumn", dr),
+         style: or,
+         children: (0, nr.jsx)(Rr.e, {
+           className: xr()("MatchBoardTable", {
+             Team: void 0 !== or
+           }),
+           columns: Wr,
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L589-L612` → after: `L1345-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1345-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1345-L1378) · [Before (L589-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L589-L612)

```diff
-     function Ew(ss, ws) {
-       return function(ss) {
-         if (Array.isArray(ss)) return ss
-       }(ss) || function(ss, ws) {
-         var Gs = null == ss ? null : "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
-         if (null == Gs) return;
-         var us, ns, cs = [],
-           Es = !0,
-           Ks = !1;
-         try {
-           for (Gs = Gs.call(ss); !(Es = (us = Gs.next()).done) && (cs.push(us.value), !ws || cs.length !== ws); Es = !0);
-         } catch (bs) {
-           Ks = !0, ns = bs
-         } finally {
-           try {
-             Es || null == Gs.return || Gs.return()
- ... (8 more removed lines; see GitHub link above)
+     function Br(rr) {
+       let {
+         playerId: Wr,
+         name: or,
+         mine: mr,
+         dead: Vr,
+         values: Zr,
+         lead: dr,
+         note: Rr,
+         style: gr
+       } = rr;
+       return (0, nr.jsxs)("tr", {
+         className: xr()({
+           Mine: mr,
+           Dead: Vr
+         }),
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L615-L620` → after: `L1392-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1392-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1392-L1423) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L615-L620)

```diff
-     function Jw(ss, ws) {
-       if (ss) {
-         if ("string" === typeof ss) return Kw(ss, ws);
-         var Gs = Object.prototype.toString.call(ss).slice(8, -1);
-         return "Object" === Gs && ss.constructor && (Gs = ss.constructor.name), "Map" === Gs || "Set" === Gs ? Array.from(ss) : "Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs) ? Kw(ss, ws) : void 0
-       }
+     function gr(rr) {
+       let {
+         secondsLeft: Wr,
+         totalSeconds: or,
+         done: mr,
+         className: gr
+       } = rr;
+       const Xr = or > 0 ? Math.min(1, Wr / or) : 0;
+       return (0, Zr.jsxs)("div", {
+         className: xr()("MatchCountdownRing", gr),
+         children: [(0, Zr.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, Zr.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+ ... (16 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L623-L626` → after: `L1435-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1435-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1435-L1472) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L623-L626)

```diff
-     function Kw(ss, ws) {
-       (null == ws || ws > ss.length) && (ws = ss.length);
-       for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
-       return us
+     function dr(rr) {
+       let {
+         killerId: Wr,
+         eyebrow: or,
+         title: dr,
+         detail: Rr,
+         state: gr
+       } = rr;
+       return (0, Zr.jsxs)("div", {
+         className: "MatchDeathKiller",
+         children: [null !== Wr && (0, Zr.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, Zr.jsx)(Vr.e, {
+             playerId: Wr
+           })
+         }), null === Wr && (0, Zr.jsx)("div", {
+ ... (22 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L629-L637` → after: `L1492-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1492-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1492-L1494) · [Before (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L629-L637)

```diff
-     function jw(ss, ws) {
-       var Gs = Object.keys(ss);
-       if (Object.getOwnPropertySymbols) {
-         var us = Object.getOwnPropertySymbols(ss);
-         ws && (us = us.filter((function(ws) {
-           return Object.getOwnPropertyDescriptor(ss, ws).enumerable
-         }))), Gs.push.apply(Gs, us)
-       }
-       return Gs
+     function Xr() {
+       const rr = (0, Zr.j)("hiddenPlayerNames");
+       return (0, mr.useCallback)((Wr => "" === Wr ? "" : (0, Rr.e)(Wr, rr)), [rr])
```

#### 54. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L641-L649` → after: `L1498-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1498-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1498-L1513) · [Before (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L641-L649)

```diff
-       for (var ws = 1; ws < arguments.length; ws++) {
-         var Gs = null != arguments[ws] ? arguments[ws] : {};
-         ws % 2 ? jw(Object(Gs), !0).forEach((function(ws) {
-           ow(ss, ws, Gs[ws])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ss, Object.getOwnPropertyDescriptors(Gs)) : jw(Object(Gs)).forEach((function(ws) {
-           Object.defineProperty(ss, ws, Object.getOwnPropertyDescriptor(Gs, ws))
-         }))
-       }
-       return ss
+       var Wr;
+       let {
+         playerId: or
+       } = rr;
+       const mr = null === (Wr = (0, Zr.j)("players").byId[or]) || void 0 === Wr ? void 0 : Wr.cosmetics;
+       return (0, gr.jsx)(dr.e, {
+         cosmetics: null !== mr && void 0 !== mr ? mr : {}
+       })
+     }
+ 
+     function Sr() {
+       return (0, Zr.h)("players", (rr => rr.localId))
+     }
+ 
+     function Er() {
+       return (0, Zr.h)("connectedGame", (rr => rr.replay))
```

#### 55. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L652-L653` → after: `L1516-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1516-L1518) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L652-L653)

```diff
-     function ow(ss, ws, Gs) {
-       return ws in ss ? Object.defineProperty(ss, ws, {
+     function Br(rr) {
+       let {
+         icon: Wr,
```

#### 56. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L655-L658` → after: `L1520-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1520-L1534) · [Before (L655-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L655-L658)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ss[ws] = Gs, ss
+         label: mr,
+         gold: xr = !1
+       } = rr;
+       return (0, gr.jsxs)("div", {
+         className: "MatchStat",
+         children: [(0, gr.jsxs)("b", {
+           className: Vr()("FullyFancyText", {
+             Gold: xr
+           }),
+           children: [Wr, or]
+         }), (0, gr.jsx)("span", {
+           className: "SmallTextBold",
+           children: mr
+         })]
+       })
```

#### 57. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L661-L683` → after: `L1537-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1537-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1537-L1559) · [Before (L661-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L661-L683)

```diff
-     function Zw(ss, ws) {
-       if (null == ss) return {};
-       var Gs, us, ns = function(ss, ws) {
-         if (null == ss) return {};
-         var Gs, us, ns = {},
-           cs = Object.keys(ss);
-         for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || (ns[Gs] = ss[Gs]);
-         return ns
-       }(ss, ws);
-       if (Object.getOwnPropertySymbols) {
-         var cs = Object.getOwnPropertySymbols(ss);
-         for (us = 0; us < cs.length; us++) Gs = cs[us], ws.indexOf(Gs) >= 0 || Object.prototype.propertyIsEnumerable.call(ss, Gs) && (ns[Gs] = ss[Gs])
-       }
-       return ns
-     }
-     var Uw = (0, us.forwardRef)((function(ss, ws) {
- ... (7 more removed lines; see GitHub link above)
+     function Nr(rr) {
+       let {
+         children: Wr
+       } = rr;
+       return (0, gr.jsx)("div", {
+         className: "MatchResultsTitle FullyFancyText",
+         children: Wr
+       })
+     }
+   },
+   64033: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Vr
+     });
+     var mr = or(68),
+       xr = or(3976);
+ ... (7 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L685-L750` → after: `L1561-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1561-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1561-L1596) · [Before (L685-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L685-L750)

```diff
-       }), [cs]), us.createElement(us.Fragment, null, Gs(bw(bw({}, Es), {}, {
-         open: cs
-       })))
-     }));
-     Uw.displayName = "Dropzone";
-     var Pw = {
-       disabled: !1,
-       getFilesFromEvent: function(ss) {
-         return Es(this, void 0, void 0, (function() {
-           return Ks(this, (function(ws) {
-             return xs(ss) && xs(ss.dataTransfer) ? [2, Qs(ss.dataTransfer, ss.type)] : function(ss) {
-               return xs(ss) && xs(ss.target)
-             }(ss) ? [2, qs(ss)] : Array.isArray(ss) && ss.every((function(ss) {
-               return "getFile" in ss && "function" === typeof ss.getFile
-             })) ? [2, ks(ss)] : [2, []]
-           }))
- ... (50 more removed lines; see GitHub link above)
+       }), [rr])
+     }
+   },
+   64027: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Vr,
+       g: () => Zr
+     });
+     var mr = or(68);
+     const xr = 3e3;
+ 
+     function Vr(rr, Wr) {
+       return rr >= Wr - xr
+     }
+ 
+     function Zr(rr, Wr) {
+ ... (20 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L753-L840` → after: `L1599-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1599-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1599-L1643) · [Before (L753-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L753-L840)

```diff
-     function qw() {
-       var ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         ws = bw(bw({}, Pw), ss),
-         Gs = ws.accept,
-         ns = ws.disabled,
-         cs = ws.getFilesFromEvent,
-         Es = ws.maxSize,
-         Ks = ws.minSize,
-         bs = ws.multiple,
-         os = ws.maxFiles,
-         Zs = ws.onDragEnter,
-         Us = ws.onDragLeave,
-         Ps = ws.onDragOver,
-         xs = ws.onDrop,
-         qs = ws.onDropAccepted,
-         ks = ws.onDropRejected,
- ... (72 more removed lines; see GitHub link above)
+     function Vr(rr, Wr) {
+       (0, mr.b)(null === Wr ? null : rr, Wr, xr)
+     }
+   },
+   64007: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => dr
+     });
+     var mr = or(68),
+       xr = or(37595),
+       Vr = or(25),
+       Zr = or(2083);
+ 
+     function dr(rr, Wr, or, dr) {
+       const Rr = (0, mr.useRef)(dr);
+       Rr.current = dr, (0, mr.useLayoutEffect)((() => {
+ ... (29 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L842-L1076` → after: `L1645-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1645-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1645-L1651) · [Before (L842-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L842-L1076)

```diff
-       (0, us.useEffect)((function() {
-         return ms && (document.addEventListener("dragover", Xs, !1), document.addEventListener("drop", Uw, !1)),
-           function() {
-             ms && (document.removeEventListener("dragover", Xs), document.removeEventListener("drop", Uw))
-           }
-       }), [ts, ms]), (0, us.useEffect)((function() {
-         return !ns && Cs && ts.current && ts.current.focus(),
-           function() {}
-       }), [ts, Cs, ns]);
-       var qw = (0, us.useCallback)((function(ss) {
-           Fs ? Fs(ss) : console.error(ss)
-         }), [Fs]),
-         Mw = (0, us.useCallback)((function(ss) {
-           ss.preventDefault(), ss.persist(), Bw(ss), jw.current = [].concat(nw(jw.current), [ss.target]), Ns(ss) && Promise.resolve(cs(ss)).then((function(ws) {
-             if (!fs(ss) || ys) {
-               var Gs = ws.length,
- ... (219 more removed lines; see GitHub link above)
+         Er(), window.addEventListener("resize", Er);
+         const Br = setInterval(Er, xr.e);
+         return () => {
+           var rr;
+           clearInterval(Br), nr.disconnect(), window.removeEventListener("resize", Er), Xr(null), null === (rr = Rr.current) || void 0 === rr || rr.call(Rr, null)
+         }
+       }), [rr, Wr, or])
```

#### 61. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1079-L1111` → after: `L1660-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1660-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1660-L1699) · [Before (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L1079-L1111)

```diff
-     function kw(ss, ws) {
-       switch (ws.type) {
-         case "focus":
-           return bw(bw({}, ss), {}, {
-             vy: !0
-           });
-         case "blur":
-           return bw(bw({}, ss), {}, {
-             vy: !1
-           });
-         case "openDialog":
-           return bw(bw({}, xw), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return bw(bw({}, ss), {}, {
- ... (17 more removed lines; see GitHub link above)
+     function xr(rr) {
+       const [Wr, or] = (0, mr.useReducer)((rr => rr + 1), 0);
+       (0, mr.useEffect)((() => {
+         const Wr = rr - performance.now();
+         if (0 === rr || Wr <= 0) return;
+         const mr = window.setTimeout(or, Math.ceil(Wr));
+         return () => {
+           window.clearTimeout(mr)
+         }
+       }), [rr, Wr])
+     }
+   },
+   40055: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       h: () => Vr
+ ... (24 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1115` → after: `L1703-L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1703-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/135.js#L1703-L1726) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/135.js#L1115)

```diff
-     function Qw() {}
+     function Vr(rr) {
+       const [Wr, or] = (0, mr.useState)((() => rr.get()));
+       return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
+         or(rr.get())
+       })))), [rr]), Wr
+     }
+   },
+   63943: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       g: () => Vr,
+       k: () => Zr,
+       o: () => mr,
+       q: () => xr
+     });
+     const mr = "lobbyMapVote";
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L49` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L4-L51) · [Before (L4-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L4-L49)

```diff
-   7285: (ss, ws, Gs) => {
-     function us(ss) {
-       return us = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ss) {
-         return typeof ss
-       } : function(ss) {
-         return ss && "function" == typeof Symbol && ss.constructor === Symbol && ss !== Symbol.prototype ? "symbol" : typeof ss
-       }, us(ss)
-     }
-     Object.defineProperty(ws, "__esModule", {
-       value: !0
-     }), ws.default = void 0;
-     var ns = Us(Gs(1294)),
-       cs = function(ss, ws) {
-         if (!ws && ss && ss.__esModule) return ss;
-         if (null === ss || "object" !== us(ss) && "function" !== typeof ss) return {
-           default: ss
- ... (30 more removed lines; see GitHub link above)
+   7131: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => nr,
+       h: () => Xr,
+       k: () => Sr
+     });
+     or(7133);
+     var mr = or(1329),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1618),
+       dr = (or(68), or(6137)),
+       Rr = or(1644),
+       gr = or(1425);
+ 
+     function Xr(rr) {
+ ... (32 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L52-L88` → after: `L54-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L54-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L54-L88) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L52-L88)

```diff
-     function Ps(ss, ws) {
-       var Gs = "undefined" !== typeof Symbol && ss[Symbol.iterator] || ss["@@iterator"];
-       if (!Gs) {
-         if (Array.isArray(ss) || (Gs = function(ss, ws) {
-             if (!ss) return;
-             if ("string" === typeof ss) return xs(ss, ws);
-             var Gs = Object.prototype.toString.call(ss).slice(8, -1);
-             "Object" === Gs && ss.constructor && (Gs = ss.constructor.name);
-             if ("Map" === Gs || "Set" === Gs) return Array.from(ss);
-             if ("Arguments" === Gs || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Gs)) return xs(ss, ws)
-           }(ss)) || ws && ss && "number" === typeof ss.length) {
-           Gs && (ss = Gs);
-           var us = 0,
-             ns = function() {};
-           return {
-             s: ns,
- ... (21 more removed lines; see GitHub link above)
+     function nr(rr) {
+       let {
+         checked: Wr,
+         setChecked: or,
+         disabled: mr = !1
+       } = rr;
+       return (0, gr.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": mr || void 0,
+         onClick: rr => {
+           mr || or(!Wr)
+         },
+         children: (0, gr.jsx)(dr.e, {
+           checked: Wr,
+           onChange: rr => {
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L90-L92` → after: `L90-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L90-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L90-L145) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L90-L92)

```diff
-         n: function() {
-           var ss = Gs.next();
-           return Es = ss.done, ss
+         children: (0, gr.jsx)(dr.e, {
+           className: "SwitchCheckbox",
+           checked: Wr,
+           onChange: rr => {
+             or(rr.target.checked)
+           },
+           disabled: !!mr
+         })
+       })
+     }
+   },
+   7139: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => gr
+     });
+     var mr = or(1247),
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L94-L95` → after: `L147-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L147-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L147-L160) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L94-L95)

```diff
-         e: function(ss) {
-           Ks = !0, cs = ss
+         disabled: Vr
+       } = rr;
+       const {
+         t: Rr
+       } = (0, Zr.v)(), gr = or();
+       return (0, dr.jsxs)("div", {
+         className: xr()("PluginCard", {
+           PluginCardEnabled: gr,
+           PluginCardDisabledForm: Vr
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": Vr || void 0,
+         onClick: () => {
+           Vr || mr(!gr)
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L97-L103` → after: `L162-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L162-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L162-L199) · [Before (L97-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L97-L103)

```diff
-         f: function() {
-           try {
-             Es || null == Gs.return || Gs.return()
-           } finally {
-             if (Ks) throw cs
-           }
-         }
+         children: [(0, dr.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, dr.jsx)("img", {
+             src: `/textures/games/classic/customGames/${Wr}.png`,
+             alt: Wr
+           })
+         }), (0, dr.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, dr.jsx)("div", {
+             className: "PluginCardTitle",
+             children: Rr(nr[Wr])
+           }), (0, dr.jsx)("div", {
+             className: "PluginCardDescription",
+             children: Rr(Sr[Wr])
+           })]
+         }), (0, dr.jsx)("span", {
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L107-L110` → after: `L230-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L230-L244) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L107-L110)

```diff
-     function xs(ss, ws) {
-       (null == ws || ws > ss.length) && (ws = ss.length);
-       for (var Gs = 0, us = new Array(ws); Gs < ws; Gs++) us[Gs] = ss[Gs];
-       return us
+     function gr(rr) {
+       let {
+         allowed: Wr,
+         notAllowed: or
+       } = rr;
+       return (0, dr.jsxs)("ul", {
+         className: "PolicyList",
+         children: [Wr.map((rr => (0, dr.jsx)(Rr, {
+           textKey: rr,
+           allowed: !0
+         }, rr))), or.map((rr => (0, dr.jsx)(Rr, {
+           textKey: rr,
+           allowed: !1
+         }, rr)))]
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L113-L117` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L266-L269) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L113-L117)

```diff
-     function qs(ss, ws) {
-       for (var Gs = 0; Gs < ws.length; Gs++) {
-         var us = ws[Gs];
-         us.enumerable = us.enumerable || !1, us.configurable = !0, "value" in us && (us.writable = !0), Object.defineProperty(ss, us.key, us)
-       }
+     function Ur(rr) {
+       return (0, Zr.createPortal)((0, Nr.jsx)(nr.c, {
+         ...rr
+       }), document.body)
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L120-L123` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L274-L295) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L120-L123)

```diff
-     function ks(ss, ws) {
-       return ks = Object.setPrototypeOf || function(ss, ws) {
-         return ss.__proto__ = ws, ss
-       }, ks(ss, ws)
+     function pr(rr) {
+       let {
+         onScrolledToEnd: Wr
+       } = rr;
+       const or = (0, mr.useRef)(null),
+         {
+           after: xr
+         } = (0, Er.g)(or, "y");
+       return (0, mr.useEffect)((() => {
+         xr || null === Wr || void 0 === Wr || Wr()
+       }), [xr, Wr]), (0, Nr.jsx)("div", {
+         ref: or,
+         className: Vr()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: xr
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L127-L148` → after: `L299-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L299-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L299-L369) · [Before (L127-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L127-L148)

```diff
-       var ws = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (ss) {
-           return !1
-         }
-       }();
-       return function() {
-         var Gs, ns = ls(ss);
-         if (ws) {
-           var cs = ls(this).constructor;
-           Gs = Reflect.construct(ns, arguments, cs)
-         } else Gs = ns.apply(this, arguments);
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onAnswer: Wr
+       } = rr;
+       const [or, xr] = (0, mr.useState)(!1), [Vr, Zr] = (0, mr.useState)(!1), dr = (0, mr.useCallback)((() => {
+         Zr(!0)
+       }), []);
+       return (0, Nr.jsx)(Ur, {
+         close: () => {
+           Wr(!1)
+         },
+         disableExitButton: !0,
+         body: (0, Nr.jsxs)(nr.j, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (55 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L152-L153` → after: `L399-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L399-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L399-L428) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L152-L153)

```diff
-       if (void 0 === ss) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return ss
+       let {
+         icon: Wr,
+         title: or,
+         disabled: mr,
+         children: xr
+       } = rr;
+       return (0, Kr.jsxs)("div", {
+         className: Er()("ManageCard", {
+           ManageCardDisabled: mr
+         }),
+         children: [(0, Kr.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, Kr.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, Kr.jsx)(Xr.e, {
+               name: Wr
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L157-L159` → after: `L432-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L432-L446) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L157-L159)

```diff
-       return ls = Object.setPrototypeOf ? Object.getPrototypeOf : function(ss) {
-         return ss.__proto__ || Object.getPrototypeOf(ss)
-       }, ls(ss)
+       let {
+         label: Wr,
+         caption: or,
+         children: mr
+       } = rr;
+       return (0, Kr.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, Kr.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: Wr
+         }), mr, or && (0, Kr.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: or
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L162-L168` → after: `L449-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L449-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L449-L473) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L162-L168)

```diff
-     function Cs(ss, ws, Gs) {
-       return ws in ss ? Object.defineProperty(ss, ws, {
-         value: Gs,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ss[ws] = Gs, ss
+     function Qr(rr) {
+       let {
+         label: Wr,
+         caption: or,
+         disabled: mr,
+         children: xr
+       } = rr;
+       return (0, Kr.jsxs)("div", {
+         className: Er()("ManageField", {
+           ManageFieldDisabled: mr
+         }),
+         children: [(0, Kr.jsxs)("div", {
+           className: "ManageFieldText",
+           children: [(0, Kr.jsx)("div", {
+             className: "ManageFieldLabel",
+             children: Wr
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L170-L183` → after: `L475-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L475-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L475-L513) · [Before (L170-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L170-L183)

```diff
-     var ms = {
-         orientation: {
-           horizontal: {
-             dimension: "width",
-             direction: "left",
-             reverseDirection: "right",
-             coordinate: "x"
-           },
-           vertical: {
-             dimension: "height",
-             direction: "top",
-             reverseDirection: "bottom",
-             coordinate: "y"
-           }
+ 
+     function Fr(rr) {
+       var Wr, or;
+       let {
+         schematicData: mr,
+         updateSchematicData: xr,
+         publishFormEnabled: Vr,
+         formEnabled: Zr
+       } = rr;
+       const {
+         t: Rr
+       } = (0, dr.v)(), gr = !Vr, Xr = {
+         tpRequests: {
+           isEnabled: () => !mr.disableTpRequests,
+           YF: rr => xr("disableTpRequests", !rr)
+         },
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L185-L198` → after: `L515-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L515-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L515-L697) · [Before (L185-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L185-L198)

```diff
-       },
-       gs = function(ss) {
-         ! function(ss, ws) {
-           if ("function" !== typeof ws && null !== ws) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(ss, "prototype", {
-             value: Object.create(ws && ws.prototype, {
-               constructor: {
-                 value: ss,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), ws && ks(ss, ws)
+       };
+       return (0, Kr.jsxs)(Kr.Fragment, {
+         children: [!1 === mr.schematicContainsSpawnBlock && (0, Kr.jsx)("div", {
+           className: "ManageWarningBanner",
+           children: Rr("worldBuilder:mustContainSpawnBlock")
+         }), (0, Kr.jsxs)("div", {
+           className: "ManageSettingsGrid",
+           children: [(0, Kr.jsxs)(Lr, {
+             icon: "globe",
+             title: Rr("worldBuilder:worldRulesSection"),
+             disabled: !Zr,
+             children: [(0, Kr.jsx)(Qr, {
+               label: Rr("classic:defaultGamemode"),
+               caption: Rr("classic:defaultGamemodeDescription"),
+               disabled: gr,
+               children: (0, Kr.jsx)(Dr.e, {
+ ... (167 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L200` → after: `L699-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L699-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L699-L706) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L200)

```diff
-         var ws, Gs, us, cs = Qs(Es);
+       if (Math.ceil(.75 * xr.length) > mr) throw new vr;
+       return {
+         base64Jpg: xr,
+         heavilyCompressed: Vr < tr
+       }
+     }
+     class Ir extends Error {}
+     class vr extends Error {}
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L202-L217` → after: `L708-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L708-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L708-L795) · [Before (L202-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L202-L217)

```diff
-         function Es(ss, ws) {
-           var Gs;
-           return function(ss, ws) {
-             if (!(ss instanceof ws)) throw new TypeError("Cannot call a class as a function")
-           }(this, Es), Cs(Ms(Gs = cs.call(this, ss, ws)), "handleFormat", (function(ss) {
-             var ws = Gs.props.format;
-             return ws ? ws(ss) : ss
-           })), Cs(Ms(Gs), "handleUpdate", (function() {
-             if (Gs.slider) {
-               var ss = Gs.props.orientation,
-                 ws = (0, bs.capitalize)(ms.orientation[ss].dimension),
-                 us = Gs.slider["offset".concat(ws)],
-                 ns = Gs.handle["offset".concat(ws)];
-               Gs.setState({
-                 limit: us - ns,
-                 grab: ns / 2
+     function Mr(rr) {
+       var Wr;
+       let {
+         schematicId: or,
+         hasReadUploadPolicy: xr,
+         onPolicyValidationError: Rr,
+         onThumbnailReady: gr
+       } = rr;
+       const {
+         t: Sr
+       } = (0, dr.v)(), [Br, Nr] = (0, mr.useState)(null), [Ur, zr] = (0, mr.useState)(""), [Dr, pr] = (0, mr.useState)(""), [Lr, lr] = (0, mr.useState)(!0), [Qr, Fr] = (0, mr.useState)(!1), ar = (0, mr.useRef)(!1), [Cr, Ar] = (0, mr.useState)(null), [fr, wr] = (0, mr.useState)(!1 … [truncated]
+         getRootProps: br,
+         getInputProps: Gr,
+         isDragActive: tr
+       } = (0, kr.e)({
+         accept: {
+ ... (72 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L220-L352` → after: `L829-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L829-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L829-L841) · [Before (L220-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L220-L352)

```diff
-           })), Cs(Ms(Gs), "handleStart", (function(ss) {
-             var ws = Gs.props.onChangeStart;
-             document.addEventListener("mousemove", Gs.handleDrag), document.addEventListener("mouseup", Gs.handleEnd), Gs.setState({
-               active: !0
-             }, (function() {
-               ws && ws(ss)
-             }))
-           })), Cs(Ms(Gs), "handleDrag", (function(ss) {
-             ss.stopPropagation();
-             var ws = Gs.props.onChange,
-               us = ss.target,
-               ns = us.className,
-               cs = us.classList,
-               Es = us.dataset;
-             if (ws && "rangeslider__labels" !== ns) {
-               var Ks = Gs.position(ss);
- ... (117 more removed lines; see GitHub link above)
+           }), Sr("thumbnail:setAsThumbnailOnceApproved")]
+         }), fr && (0, Kr.jsx)("div", {
+           className: "ThumbnailUploadWarning",
+           children: Sr("thumbnail:heavyCompressionWarning")
+         }), Cr && (0, Kr.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: Cr
+         }), (0, Kr.jsx)(Vr.n, {
+           disabled: Qr,
+           className: "ThumbnailUploadButton",
+           onClick: async () => {
+             if (hr(!0), !ar.current && Br && Hr && xr) {
+               ar.current = !0, Fr(!0), Ar(null);
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L354-L368` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L843) · [Before (L354-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L354-L368)

```diff
-                 for (Os.s(); !(zs = Os.n()).done;) {
-                   var Is = zs.value,
-                     es = this.getPositionFromValue(Is),
-                     Bs = this.coordinates(es),
-                     Hs = Cs({}, Qs, "".concat(Bs.label, "px"));
-                   ys.push((0, os.jsx)("li", {
-                     className: (0, ns.default)("rangeslider__label-item"),
-                     "data-value": Is,
-                     onMouseDown: this.handleDrag,
-                     onTouchStart: this.handleStart,
-                     onTouchEnd: this.handleEnd,
-                     style: Hs,
-                     children: this.props.labels[Is]
-                   }, Is))
-                 }
+                 await gr(Br.base64Jpg, qr, Lr ? or : null)
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L370` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L845) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L370)

```diff
-                 Os.e(Ts)
+                 Ar(rr.errorMessageForUser ? Sr(rr.errorMessageForUser, rr.errorMessageTranslationParams) : Sr("thumbnail:failedToUploadImage"))
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L372` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L847) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L372)

```diff
-                 Os.f()
+                 ar.current = !1, Fr(!1)
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L374-L377` → after: `L849-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L849-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L849-L929) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L374-L377)

```diff
-             }
-             return (0, os.jsxs)("div", {
-               ref: function(ws) {
-                 ss.slider = ws
+             } else xr || Rr()
+           },
+           children: Sr(Qr ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
+         })]
+       })
+     }
+     const Jr = 2e3;
+ 
+     function qr(rr) {
+       let {
+         schematicId: Wr,
+         ownedThumbnailCount: or,
+         onClose: xr,
+         onThumbnailReady: Vr
+       } = rr;
+       const {
+ ... (65 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L379-L395` → after: `L931-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L931-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L931-L1270) · [Before (L379-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L379-L395)

```diff
-               className: (0, ns.default)("rangeslider", "rangeslider-".concat(us), {
-                 "rangeslider-reverse": Ks
-               }, cs),
-               onMouseDown: this.handleDrag,
-               onMouseUp: this.handleEnd,
-               onTouchStart: this.handleStart,
-               onTouchEnd: this.handleEnd,
-               "aria-valuemin": Zs,
-               "aria-valuemax": Us,
-               "aria-valuenow": Gs,
-               "aria-orientation": us,
-               children: [(0, os.jsx)("div", {
-                 className: "rangeslider__fill",
-                 style: gs
-               }), (0, os.jsxs)("div", {
-                 ref: function(ws) {
- ... (1 more removed lines; see GitHub link above)
+               onThumbnailReady: async (rr, Wr, or) => {
+                 await Vr(rr, Wr, or), Br(!0), pr.current = setTimeout(xr, Jr)
+               }
+             })]
+           }), (0, Kr.jsxs)("div", {
+             className: "ThumbnailUploadPolicy",
+             children: [(0, Kr.jsx)("h3", {
+               className: "ThumbnailUploadPolicyTitle",
+               children: Zr("thumbnail:uploadPolicy")
+             }), (0, Kr.jsx)(br.b, {
+               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
+               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
+             }), (0, Kr.jsxs)("label", {
+               className: Er()("ThumbnailUploadCheckbox Policy", {
+                 ValidationError: zr && !Nr
+               }),
+ ... (324 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L397-L410` → after: `L1272-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1272-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1272-L1307) · [Before (L397-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L397-L410)

```diff
-                 className: "rangeslider__handle",
-                 onMouseDown: this.handleStart,
-                 onTouchMove: this.handleDrag,
-                 onTouchEnd: this.handleEnd,
-                 onKeyDown: this.handleKeyDown,
-                 style: rs,
-                 tabIndex: 0,
-                 children: [Ds && (0, os.jsx)("div", {
-                   ref: function(ws) {
-                     ss.tooltip = ws
-                   },
-                   className: "rangeslider__handle-tooltip",
-                   children: (0, os.jsx)("span", {
-                     children: this.handleFormat(Gs)
+                 children: [null !== or && (0, Kr.jsx)("img", {
+                   src: or,
+                   alt: rr.name
+                 }), (0, Kr.jsx)(Vr.T, {
+                   className: "ThumbnailDeleteButton",
+                   onClick: Wr => async function(rr, Wr) {
+                     rr.stopPropagation();
+                     const or = await xr.NotificationProvider.showCustomPopup({
+                         body: rr => (0, Kr.jsx)(Hr, {
+                           imageUrl: Pr(Wr),
+                           thumbnailName: Wr.name,
+                           onClose: Wr => {
+                             Wr && (Mr.current = !0), rr()
+                           }
+                         }),
+                         middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L412-L414` → after: `L1309-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1309-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1309-L1319) · [Before (L412-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L412-L414)

```diff
-                 }), (0, os.jsx)("div", {
-                   className: "rangeslider__handle-label",
-                   children: xs
+                 }), rr.approved && (0, Kr.jsx)("div", {
+                   className: "ThumbnailGridItemLabel",
+                   children: rr.name
+                 }), !rr.approved && (0, Kr.jsx)("div", {
+                   className: "ThumbnailUnapprovedIcon",
+                   children: (0, Kr.jsx)(Xr.e, {
+                     name: "hourglass-clock"
+                   })
+                 }), !rr.approved && (0, Kr.jsxs)("div", {
+                   className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
+                   children: [rr.name, (0, Kr.jsx)("br", {}), Br("thumbnail:pendingApproval")]
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L416` → after: `L1321-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1321-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1321-L1409) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L416)

```diff
-               }), bs && this.renderLabels(ys)]
+               }, null !== (Wr = rr.id) && void 0 !== Wr ? Wr : rr.pendingKey)
+             })), (0, Kr.jsxs)("div", {
+               className: Er()("ThumbnailGridItem ThumbnailUploadTile", {
+                 ThumbnailUploadTileDisabled: !nr
+               }),
+               onClick: () => {
+                 nr && function(rr) {
+                   let {
+                     schematicId: Wr,
+                     ownedThumbnailCount: or,
+                     onThumbnailReady: mr,
+                     onClose: Vr
+                   } = rr;
+                   xr.NotificationProvider.showCustomPopup({
+                     body: rr => (0, Kr.jsx)(qr, {
+                       schematicId: Wr,
+ ... (73 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L418-L446` → after: `L1411-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1411-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1411-L1736) · [Before (L418-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L418-L446)

```diff
-           }
-         }]) && qs(ws.prototype, Gs), us && qs(ws, us), Object.defineProperty(ws, "prototype", {
-           writable: !1
-         }), Es
-       }(cs.Component);
-     Cs(gs, "propTypes", {
-       min: Es.default.number,
-       max: Es.default.number,
-       step: Es.default.number,
-       value: Es.default.number,
-       orientation: Es.default.string,
-       tooltip: Es.default.bool,
-       reverse: Es.default.bool,
-       labels: Es.default.object,
-       handleLabel: Es.default.string,
-       format: Es.default.func,
- ... (13 more removed lines; see GitHub link above)
+           }), Object.values(WW.p).map((rr => (0, Kr.jsx)(mW.d, {
+             id: rr,
+             isSelected: rr === Rr,
+             setSelected: Dr,
+             disabled: !Ur
+           }, rr)))]
+         }), Rr === WW.p.CUSTOM && (0, Kr.jsx)(xW.b, {
+           folderName: Xr,
+           onTexturePackUpdated: Dr,
+           disabled: !Ur,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+         })]
+       })
+     }
+     var ZW = or(7237);
+ ... (310 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L448-L449` → after: `L1738-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1738-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1738-L1775) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L448-L449)

```diff
-     var rs = gs;
-     ws.default = rs
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(1644),
+       Zr = or(1743),
+       dr = or(4717),
+       Rr = or(773),
+       gr = or(4683),
+       Xr = or(5864),
+       nr = or(1425);
+ 
+     function Sr(rr) {
+       let {
+         game: Wr
+       } = rr;
+       const or = (0, Rr.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         mr = (0, gr.g)(Wr, or),
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L451-L457` → after: `L1777-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1777-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1777-L1801) · [Before (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L451-L457)

```diff
-   7282: (ss, ws, Gs) => {
-     var us;
-     ws.d = void 0;
-     var ns = ((us = Gs(7285)) && us.__esModule ? us : {
-       default: us
-     }).default;
-     ws.d = ns
+   7195: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Zr,
+       d: () => Vr
+     });
+     var mr = or(1343),
+       xr = or(1793);
+     async function Vr(rr, Wr) {
+       try {
+         return await xr.e.getGame(rr, Wr, !0)
+       } catch (or) {
+         if ((0, xr.g)(or)) throw or;
+         return console.error("Failed to get game, asking again", or), await xr.e.getGame(rr, Wr, !0)
+       }
+     }
+     async function Zr(rr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L459-L465` → after: `L1803-L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1803-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1803-L1883) · [Before (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L459-L465)

```diff
-   7296: (ss, ws) => {
-     Object.defineProperty(ws, "__esModule", {
-       value: !0
-     }), ws.capitalize = function(ss) {
-       return ss.charAt(0).toUpperCase() + ss.substr(1)
-     }, ws.clamp = function(ss, ws, Gs) {
-       return Math.min(Math.max(ss, ws), Gs)
+   7167: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       h: () => Rr,
+       l: () => gr
+     });
+     var mr = or(68),
+       xr = or(1793),
+       Vr = or(1329),
+       Zr = or(1267);
+ 
+     function dr() {
+       let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: Wr
+       } = (0, Zr.d)(), [or, Vr] = (0, mr.useState)((() => ({
+ ... (65 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L468-L469` → after: `L1886-L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1886-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1886-L1930) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L468-L469)

```diff
-   7247: (ss, ws, Gs) => {
-     var us = Gs(7252);
+   7237: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => pr
+     });
+     var mr = or(68),
+       xr = or(119),
+       Vr = or(707),
+       Zr = or(684),
+       dr = or(3684),
+       Rr = or(1842),
+       gr = or(20),
+       Xr = or(2321),
+       nr = or(1793),
+       Sr = or(2713),
+       Er = or(1604),
+       Br = or(1933),
+ ... (29 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L471` → after: `L1932-L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1932-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1932-L1945) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L471)

```diff
-     function ns() {}
+     function pr(rr) {
+       var Wr, or;
+       let {
+         onNavigateAway: pr,
+         inSourceWorld: Kr = !1,
+         canManage: Lr = !0,
+         presetGameCategory: lr = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: Qr
+       } = (0, Nr.d)(), Fr = (0, Ur.useNavigatePreserveSearch)(), [ar, Cr] = (0, mr.useState)({
+         ...rr,
+         gameCategory: null !== lr && void 0 !== lr ? lr : rr.gameCategory
+       }), [Ar, fr] = (0, mr.useState)("Enter"), [wr, Or] = (0, mr.useState)(void 0), [kr, hr] = (0, mr.useState)(!1), cr = (0, mr.useRef)(Dr(rr, rr.gamePublished)), br = (0, mr.useRef)(void 0), Gr = "Enter" === Ar, tr = null !== (Wr = null === (or = (0, zr.d)(Lr).eligibility) ||  … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L473-L479` → after: `L1947-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1947-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1947-L1951) · [Before (L473-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L473-L479)

```diff
-     function cs() {}
-     cs.resetWarningCache = ns, ss.exports = function() {
-       function ss(ss, ws, Gs, ns, cs, Es) {
-         if (Es !== us) {
-           var Ks = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Ks.name = "Invariant Violation", Ks
-         }
+       function vr(rr, Wr) {
+         Cr((or => ({
+           ...or,
+           [rr]: Wr
+         })))
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L483` → after: `L1958-L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L1958-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L1958-L2032) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L483)

```diff
-         return ss
+         return (0, Rr.u)((0, Vr.s)(ar.schematicId), ar)
+       }
+ 
+       function qr(rr, Wr) {
+         fr("Loading");
+         const or = Dr(ar, rr),
+           mr = wr !== br.current ? wr : void 0;
+         nr.e.updateSchematic(Qr, or, mr, Wr).then((Wr => {
+           let {
+             customTexturePackKey: mr
+           } = Wr;
+           fr("Success"), vr("customTexturePackKey", mr), cr.current = or, br.current = void 0, Or(void 0), !rr || ar.gamePublished || pr || Br.i.showGamePublished(ar.name, Jr()), setTimeout((() => {
+             vr("gamePublished", rr), fr("Enter")
+           }), 1e3)
+         })).catch((rr => {
+           if (rr instanceof Zr.e && rr.errorMessageForUser === dr.G && void 0 === Wr) return fr("Enter"), void hr(!0);
+ ... (59 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L512-L513` → after: `L2036-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2036-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2036-L2174) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L512-L513)

```diff
-   7244: (ss, ws, Gs) => {
-     ss.exports = Gs(7247)()
+   7204: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Ur
+     });
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(7172),
+       dr = or(1743),
+       Rr = or(1329),
+       gr = or(5513),
+       Xr = or(5642),
+       nr = or(1644),
+       Sr = or(5515),
+       Er = or(7210),
+       Br = or(7218),
+ ... (123 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L515-L516` → after: `L2176-L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2176-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2176-L2225) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L515-L516)

```diff
-   7252: ss => {
-     ss.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   7218: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Xr,
+       d: () => gr
+     });
+     var mr = or(68),
+       xr = or(1733),
+       Vr = or(1329),
+       Zr = or(103),
+       dr = or(5465),
+       Rr = or(1425);
+ 
+     function gr() {
+       return !(0, Zr.isMobile)()
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L518-L520` → after: `L2227-L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2227-L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2227-L2230) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L518-L520)

```diff
-   7290: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       default: () => ys
+   7198: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Br,
+       d: () => Nr
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L522-L533` → after: `L2232-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2232-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2232-L2268) · [Before (L522-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L522-L533)

```diff
-     var us = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function ss(ss, ws) {
-           var Gs = -1;
-           return ss.some((function(ss, us) {
-             return ss[0] === ws && (Gs = us, !0)
-           })), Gs
-         }
-         return function() {
-           function ws() {
-             this.__entries__ = []
+     var mr = or(5513),
+       xr = or(2670),
+       Vr = or(68),
+       Zr = or(1247),
+       dr = or.n(Zr),
+       Rr = or(1743),
+       gr = or(5505),
+       Xr = or(1604),
+       nr = or(7204),
+       Sr = or(7224),
+       Er = or(1425);
+ 
+     function Br() {
+       var rr;
+       const [, Wr] = (0, Vr.useReducer)((rr => rr + 1), 0);
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L535-L537` → after: `L2270-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2270-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2270-L2288) · [Before (L535-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L535-L537)

```diff
-           return Object.defineProperty(ws.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
+           or(rr)
+         }
+       }
+       const dr = mr.b,
+         Rr = [dr, ...Object.values(xr.p).filter((rr => rr !== dr))];
+       return (0, Er.jsx)(Er.Fragment, {
+         children: (0, Er.jsxs)("div", {
+           className: "TexturePackCategory SettingsMenuRightInner",
+           children: [(0, Er.jsx)("div", {
+             className: "TexturePackList",
+             children: Rr.map((rr => (0, Er.jsx)(Nr, {
+               id: rr,
+               isSelected: rr === gr.c.getId(),
+               setSelected: Zr
+             }, rr)))
+           }), gr.c.getId() === xr.p.CUSTOM && (0, Er.jsx)(nr.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L539-L583` → after: `L2290-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2290-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2290-L2294) · [Before (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L539-L583)

```diff
-             enumerable: !0,
-             configurable: !0
-           }), ws.prototype.get = function(ws) {
-             var Gs = ss(this.__entries__, ws),
-               us = this.__entries__[Gs];
-             return us && us[1]
-           }, ws.prototype.set = function(ws, Gs) {
-             var us = ss(this.__entries__, ws);
-             ~us ? this.__entries__[us][1] = Gs : this.__entries__.push([ws, Gs])
-           }, ws.prototype.delete = function(ws) {
-             var Gs = this.__entries__,
-               us = ss(Gs, ws);
-             ~us && Gs.splice(us, 1)
-           }, ws.prototype.has = function(ws) {
-             return !!~ss(this.__entries__, ws)
-           }, ws.prototype.clear = function() {
- ... (29 more removed lines; see GitHub link above)
+             packOwner: "player"
+           })]
+         })
+       })
+     }
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L585-L587` → after: `L2296-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2296-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2296-L2347) · [Before (L585-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L585-L587)

```diff
-             function Ks() {
-               Es(cs)
-             }
+     function Nr(rr) {
+       let {
+         id: Wr,
+         isSelected: or,
+         setSelected: Zr,
+         disabled: gr = !1
+       } = rr;
+       const [Xr, nr] = (0, Vr.useState)(!0), [Sr, Br] = (0, Vr.useState)(""), [Nr, Ur] = (0, Vr.useState)(""), [zr, Dr] = (0, Vr.useState)(""), pr = (0, Vr.useRef)({});
+       return (0, Vr.useEffect)((() => {
+         (0, mr.m)(Wr).then((rr => {
+           var Wr;
+           rr && (pr.current = rr, nr(!1), Br(pr.current.metaData.name), Ur(pr.current.metaData.author), Dr(null !== (Wr = pr.current.metaData.previewImage) && void 0 !== Wr ? Wr : ""))
+         })).catch((rr => {
+           console.warn(`Failed to fetch texture pack ${Wr}`, rr)
+         }))
+       }), [Wr]), (0, Er.jsxs)("div", {
+ ... (36 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L589-L649` → after: `L2349-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2349-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2349-L2354) · [Before (L589-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L589-L649)

```diff
-             function bs() {
-               var ss = Date.now();
-               if (Gs) {
-                 if (ss - ns < 2) return;
-                 us = !0
-               } else Gs = !0, us = !1, setTimeout(Ks, ws);
-               ns = ss
-             }
-             return bs
-           }(this.refresh.bind(this), 20)
-         }
-         return ss.prototype.addObserver = function(ss) {
-           ~this.observers_.indexOf(ss) || this.observers_.push(ss), this.connected_ || this.connect_()
-         }, ss.prototype.removeObserver = function(ss) {
-           var ws = this.observers_,
-             Gs = ws.indexOf(ss);
- ... (45 more removed lines; see GitHub link above)
+     function Vr(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const mr = {};
+       for (const xr in or) mr[xr] = `\0${xr}\0`;
+       return rr(Wr, mr).replace(/\0(\w+)\0/g, ((rr, Wr) => or[Wr]))
+     }
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L652` → after: `L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2357) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L652)

```diff
-       return parseFloat(ss) || 0
+       return null === rr.file ? null : rr.line > 0 ? `${rr.file}:${rr.line}` : rr.file
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L656-L659` → after: `L2361-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2361-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2361-L2364) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L656-L659)

```diff
-       for (var ws = [], Gs = 1; Gs < arguments.length; Gs++) ws[Gs - 1] = arguments[Gs];
-       return ws.reduce((function(ws, Gs) {
-         return ws + xs(ss["border-" + Gs + "-width"])
-       }), 0)
+       const Wr = new Map(rr.map((rr => [Rr(rr).join("."), rr])));
+       if (0 === Wr.size) return [];
+       const or = Xr([...Wr.values()]);
+       return 0 === or[0].length ? [] : or
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L663-L686` → after: `L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2368) · [Before (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L663-L686)

```diff
-       var ws = ss.clientWidth,
-         Gs = ss.clientHeight;
-       if (!ws && !Gs) return Ps;
-       var us = Us(ss).getComputedStyle(ss),
-         ns = function(ss) {
-           for (var ws = {}, Gs = 0, us = ["top", "right", "bottom", "left"]; Gs < us.length; Gs++) {
-             var ns = us[Gs],
-               cs = ss["padding-" + ns];
-             ws[ns] = xs(cs)
-           }
-           return ws
-         }(us),
-         cs = ns.left + ns.right,
-         Es = ns.top + ns.bottom,
-         Ks = xs(us.width),
-         bs = xs(us.height);
- ... (8 more removed lines; see GitHub link above)
+       return xr.map((Wr => Wr(rr)))
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L688-L692` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2370) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L688-L692)

```diff
-     var Qs = "undefined" !== typeof SVGGraphicsElement ? function(ss) {
-       return ss instanceof Us(ss).SVGGraphicsElement
-     } : function(ss) {
-       return ss instanceof Us(ss).SVGElement && "function" === typeof ss.getBBox
-     };
+     const gr = xr.map((rr => new Set(mr.f.map(rr)).size));
```

#### 46. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L695-L698` → after: `L2373-L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2373-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2373-L2383) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L695-L698)

```diff
-       return ns ? Qs(ss) ? function(ss) {
-         var ws = ss.getBBox();
-         return ls(0, 0, ws.width, ws.height)
-       }(ss) : ks(ss) : Ps
+       const Wr = xr.map((Wr => new Set(rr.map(Wr)))),
+         or = Wr.reduce(((rr, Wr) => rr * Wr.size), 1),
+         mr = Wr.every(((rr, Wr) => 1 === rr.size || rr.size === gr[Wr]));
+       if (or === rr.length && mr) return [xr.filter(((rr, or) => 1 === Wr[or].size)).map((Wr => Wr(rr[0])))];
+       let Vr = null;
+       for (let Zr = 0; Zr < xr.length; Zr++) {
+         if (1 === Wr[Zr].size) continue;
+         const or = nr(rr, xr[Zr]).flatMap(Xr);
+         (null === Vr || or.length < Vr.length) && (Vr = or)
+       }
+       return Vr
```

#### 47. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L701` → after: `L2386-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2386-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2386-L2406) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L701)

```diff
-     function ls(ss, ws, Gs, us) {
+     function nr(rr, Wr) {
+       const or = new Map;
+       for (const xr of rr) {
+         var mr;
+         const rr = Wr(xr);
+         or.set(rr, [...null !== (mr = or.get(rr)) && void 0 !== mr ? mr : [], xr])
+       }
+       return [...or.values()]
+     }
+   },
+   7232: (rr, Wr, or) => {
+     function mr(rr, Wr) {
+       return Zr(rr, Wr)
+     }
+ 
+     function xr(rr, Wr) {
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L703-L706` → after: `L2408-L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2408-L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2408-L2415) · [Before (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L703-L706)

```diff
-         x: ss,
-         y: ws,
-         width: Gs,
-         height: us
+         textureOverrides: null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {},
+         modelOverrides: null !== (or = rr.modelOverrides) && void 0 !== or ? or : {},
+         skyBoxes: null !== (mr = rr.skyBoxes) && void 0 !== mr ? mr : {},
+         customCss: null !== (xr = rr.customCss) && void 0 !== xr ? xr : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (Vr = rr.animations) && void 0 !== Vr ? Vr : {}
```

#### 49. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L709-L796` → after: `L2418-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2418-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2418-L2443) · [Before (L709-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L709-L796)

```diff
-     var Cs = function() {
-         function ss(ss) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ls(0, 0, 0, 0), this.target = ss
-         }
-         return ss.prototype.isActive = function() {
-           var ss = Ms(this.target);
-           return this.contentRect_ = ss, ss.width !== this.broadcastWidth || ss.height !== this.broadcastHeight
-         }, ss.prototype.broadcastRect = function() {
-           var ss = this.contentRect_;
-           return this.broadcastWidth = ss.width, this.broadcastHeight = ss.height, ss
-         }, ss
-       }(),
-       ms = function(ss, ws) {
-         var Gs = function(ss) {
-           var ws = ss.x,
-             Gs = ss.y,
- ... (72 more removed lines; see GitHub link above)
+ 
+     function Zr(rr, Wr) {
+       if (rr === Wr) return !0;
+       if ("object" !== typeof rr || "object" !== typeof Wr || null === rr || null === Wr || Array.isArray(rr) !== Array.isArray(Wr)) return !1;
+       const or = rr,
+         mr = Wr,
+         xr = Object.keys(or);
+       return xr.length === Object.keys(mr).length && xr.every((rr => Object.prototype.hasOwnProperty.call(mr, rr) && Zr(or[rr], mr[rr])))
+     }
+     or.d(Wr, {
+       b: () => xr,
+       c: () => mr
+     })
+   },
+   7224: (rr, Wr, or) => {
+     or.d(Wr, {
+ ... (10 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L798-L800` → after: `L2445-L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2445-L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/136.js#L2445-L2451) · [Before (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/136.js#L798-L800)

```diff
-     }));
-     const ys = "undefined" !== typeof cs.ResizeObserver ? cs.ResizeObserver : Ds
-   }
+     }
+ 
+     function dr(rr) {
+       return !(null === Vr || !(0, xr.c)(Vr.pack, rr)) && (Vr = null, !0)
+     }
+   },
+   7133: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137, 142];
+ export const ids = [137, 260];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L57` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L4-L6) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L4-L57)

```diff
-   7247: (ss, ws, Gs) => {
-     var us = Gs(7252);
- 
-     function ns() {}
- 
-     function cs() {}
-     cs.resetWarningCache = ns, ss.exports = function() {
-       function ss(ss, ws, Gs, ns, cs, Es) {
-         if (Es !== us) {
-           var Ks = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Ks.name = "Invariant Violation", Ks
-         }
-       }
- 
-       function ws() {
-         return ss
- ... (38 more removed lines; see GitHub link above)
+   37205: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       EverythingMenu: () => GE
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L59` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L8-L14) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L59)

```diff
-     var us = Gs(67),
+     var mr = or(68),
+       xr = or(79),
+       Vr = or(1247),
+       Zr = or.n(Vr),
+       dr = or(1644),
+       Rr = or(1329),
+       gr = or(2517),
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L61-L64` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L16-L17) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L61-L64)

```diff
-       cs = Gs(1389),
-       Es = Gs(100),
-       Ks = Gs(5461),
-       bs = Gs(1481);
+       nr = or(1259),
+       Sr = or(1425);
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L66-L67` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L19-L20) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L66-L67)

```diff
-     function os() {
-       return !(0, Es.isMobile)()
+     function Er(rr) {
+       return !!rr.iconElement || !!rr.faIcon
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L72-L74` → after: `L25-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L25-L30) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L72-L74)

```diff
-         disabled: ws,
-         openFolderPicker: Gs,
-         onFiles: Es
+         items: Wr,
+         link: or,
+         onClick: mr,
+         selectedItemId: xr,
+         className: Vr,
+         padStartsOnTab: Br = !0
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L78` → after: `L34-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L34-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L34-L45) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L78)

```diff
-       } = (0, cs.B)(), Us = (0, us.useRef)(null);
+       } = (0, Rr.v)(), Ur = (0, nr.h)(), zr = [];
+       for (const Zr of Wr) {
+         var Dr;
+         const rr = zr[zr.length - 1];
+         var pr;
+         if (rr && rr.title === (null !== (Dr = Zr.section) && void 0 !== Dr ? Dr : null)) rr.items.push(Zr);
+         else zr.push({
+           title: null !== (pr = Zr.section) && void 0 !== pr ? pr : null,
+           items: [Zr]
+         })
+       }
+       const Kr = Ur && Wr.every(Er);
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L80-L100` → after: `L47-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L47-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L47-L100) · [Before (L80-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L80-L100)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, bs.jsx)("input", {
-           ref: Us,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(ss) {
-             const ws = Array.from(ss.target.files);
-             ss.target.value = "", Es(ws)
-           }
-         }), os() && (0, bs.jsx)(ns.h, {
-           disabled: ws,
-           onClick: Gs,
-           children: Zs("general:chooseFolder")
-         }), (0, bs.jsx)(ns.h, {
- ... (5 more removed lines; see GitHub link above)
+         className: Zr()("MenuSideBarBody", Vr),
+         "data-pad-tabs": "2",
+         children: [zr.map(((rr, Wr) => {
+           var or;
+           return (0, Sr.jsxs)("div", {
+             className: "MenuSideBarSection",
+             children: [rr.title && (0, Sr.jsx)("div", {
+               className: "MenuSideBarSectionTitle",
+               children: Nr(rr.title)
+             }), rr.items.map((rr => {
+               var Wr;
+               const or = Er(rr);
+               return (0, Sr.jsxs)("div", {
+                 "data-pad-tab": !0,
+                 "data-pad-selected": xr === rr.id ? "true" : void 0,
+                 "data-pad-default-focus": Br && xr === rr.id || void 0,
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L104-L120` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L104) · [Before (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L104-L120)

```diff
-   },
-   8854: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ks,
-       d: () => bs
-     });
-     var us = Gs(1656),
-       ns = Gs(7314),
-       cs = Gs(1481);
-     const Es = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
- ... (1 more removed lines; see GitHub link above)
+     var Nr = or(6318);
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L124-L126` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L108-L110) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L124-L126)

```diff
-         diagnostics: ws,
-         more: Gs = 0,
-         t: us
+         columnRef: Wr,
+         shown: or = !0,
+         ...xr
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L128-L150` → after: `L112-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L112-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L112-L141) · [Before (L128-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L128-L150)

```diff
-       return (0, cs.jsxs)("ul", {
-         className: "ShaderPackDiagnostics",
-         children: [ws.map(((ss, ws) => {
-           const Gs = (0, ns.h)(ss),
-             Ks = function(ss, ws) {
-               const Gs = (0, ns.e)(null !== ss && void 0 !== ss ? ss : []);
-               if (0 === Gs.length) return null;
-               return Gs.map((ss => ss.map((ss => ws(Es[ss]))).join(", "))).join("; ")
-             }(ss.variants, us);
-           return (0, cs.jsxs)("li", {
-             children: [Gs && (0, cs.jsx)("span", {
-               className: "ShaderPackDiagnosticLocation",
-               children: Gs
-             }), ss.message, Ks && (0, cs.jsx)("span", {
-               className: "ShaderPackDiagnosticVariants",
-               children: us("shaderPack:onlyIn", {
- ... (7 more removed lines; see GitHub link above)
+       const Vr = (0, mr.useRef)(null),
+         {
+           before: Rr,
+           after: gr
+         } = (0, Nr.g)(Vr, "y");
+       return (0, mr.useLayoutEffect)((() => {
+         const rr = Vr.current,
+           Wr = rr.querySelector(".ActiveMenuSideBarBodyTab");
+         if (!Wr || 0 === rr.clientHeight) return;
+         const or = parseFloat(getComputedStyle(rr).scrollPaddingTop) || 0,
+           mr = rr.getBoundingClientRect(),
+           xr = Wr.getBoundingClientRect();
+         xr.top < mr.top + or ? rr.scrollTop -= mr.top + or - xr.top : xr.bottom > mr.bottom - or && (rr.scrollTop += xr.bottom - (mr.bottom - or))
+       }), [xr.selectedItemId, or]), (0, Sr.jsxs)("div", {
+         ref: Wr,
+         className: "MenuSideBar MenuSidebarScrollColumn",
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L158-L161` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L163) · [Before (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L158-L161)

```diff
-         className: ws,
-         label: Gs,
-         diagnostics: ns,
-         t: Es
+         setApplySettingsCallback: Wr
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L163-L171` → after: `L165-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L165-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L165-L291) · [Before (L163-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L163-L171)

```diff
-       return 0 === ns.length ? null : (0, cs.jsxs)(cs.Fragment, {
-         children: [(0, cs.jsxs)("div", {
-           className: ws,
-           children: [(0, cs.jsx)(us.e, {
-             name: "triangle-exclamation"
-           }), " ", Es(Gs)]
-         }), (0, cs.jsx)(Ks, {
-           diagnostics: ns,
-           t: Es
+       const {
+         clientEscMenuOptions: or
+       } = (0, wr.s)(["clientEscMenuOptions"]), [xr, Vr] = (0, mr.useState)(!1), [Zr, dr] = (0, mr.useState)(!1), [Rr, gr] = (0, mr.useState)(6400), [nr, Er] = (0, mr.useState)(3600), [Br, Nr] = (0, mr.useState)(!1), [Ur, zr] = (0, mr.useState)(!1);
+ 
+       function Dr(rr) {
+         const Wr = "screenshot" === rr ? dr : Vr;
+         Wr(!0);
+         const or = Br ? "normals" : Ur ? "depth" : null;
+         Or.devTools.downloadScene(rr, {
+           width: Rr,
+           height: nr,
+           colouring: or
+         }).catch((rr => {
+           console.error("Couldn't download the scene", rr)
+         })).finally((() => {
+           Wr(!1)
+ ... (111 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L175-L192` → after: `L295-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L295-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L295-L318) · [Before (L175-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L175-L192)

```diff
-   },
-   8863: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ks,
-       c: () => Qs
-     });
-     var us = Gs(67),
-       ns = Gs(1294),
-       cs = Gs.n(ns),
-       Es = Gs(7242),
-       Ks = Gs(1749),
-       bs = Gs(1656),
-       os = Gs(1389),
-       Zs = Gs(8871),
-       Us = Gs(5506),
-       Ps = Gs(7314),
- ... (2 more removed lines; see GitHub link above)
+     var hr = or(5170),
+       cr = or(773),
+       br = or(1270),
+       Gr = or(6460),
+       tr = or(37225),
+       er = or(4449),
+       Ir = or(4471),
+       vr = or(1806),
+       Mr = or(1398),
+       Jr = or(721),
+       qr = or(2475),
+       Hr = or(2592),
+       ur = or(1793),
+       Tr = or(423),
+       Yr = or(675),
+       sr = or(3855),
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L196-L198` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L322) · [Before (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L196-L198)

```diff
-         busy: ws,
-         disabled: Gs,
-         onFiles: us
+         preview: Wr
```

#### 16. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L202-L239` → after: `L326-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L326-L342) · [Before (L202-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L202-L239)

```diff
-       } = (0, os.B)(), {
-         getRootProps: Zs,
-         getInputProps: Us,
-         isDragActive: Ps,
-         open: ks
-       } = (0, Es.c)({
-         onDrop: us,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Gs
-       });
-       return (0, qs.jsxs)("div", {
-         ...Zs({
-           className: cs()("ShaderPackDropZone", {
-             ActiveDrag: Ps,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, Rr.v)(), mr = (0, mW.l)(Wr, "store:retiredRankRefundText"), xr = Wr.premiumCurrency.toLocaleString();
+       return (0, Sr.jsx)(Sr.Fragment, {
+         children: or("store:retiredRankRefundText", {
+           time: mr,
+           amount: xr,
+           superFriendLimit: (0, Pr.b)([Yr.v.rank]),
+           friendLimit: (0, Pr.b)([])
+         })
+       })
+     }
+ 
+     function VW(rr, Wr) {
+       WW.NotificationProvider.showAlertPopup({
+         title: rr,
+         textOpts: Wr,
+         confirmText: "general:ok",
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L246-L247` → after: `L357-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L357-L359) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L246-L247)

```diff
-       } = (0, os.B)(), [Gs, ns] = (0, us.useState)(!1), [cs, Es] = (0, us.useState)(null), Ks = (0, us.useRef)(!1);
-       return {
+       } = (0, Rr.v)(), [xr, Vr] = (0, mr.useState)(!1);
+       return (0, Sr.jsx)(Xr.g, {
+         className: Wr,
```

#### 18. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L249-L253` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L361-L366) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L249-L253)

```diff
-         error: cs,
-         setError: Es,
-         onFiles: async function(Gs) {
-           if (!Ks.current) {
-             Ks.current = !0, ns(!0), Es(null);
+         analyticsClick: {
+           id: "store.retired_rank_refund"
+         },
+         onClick: () => {
+           Vr(!0), async function() {
+             let rr;
```

#### 19. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L255` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L368) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L255)

```diff
-               await ss(await (0, Zs.d)(Gs))
+               rr = await (0, rW.g)()
```

#### 20. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L257-L259` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L370) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L257-L259)

```diff
-               us instanceof Us.e ? Es((0, Ps.k)(ws, us.translationKey, us.params)) : (console.error("Failed to load the shader pack", us), Es(ws("shaderPack:unexpectedError")))
-             } finally {
-               Ks.current = !1, ns(!1)
+               return void ZW("loading the preview", Wr, "store:rankCheckFailed")
```

#### 21. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L261` → after: `L372-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L372-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L372-L409) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L261)

```diff
-           }
+             if (!0 === await WW.NotificationProvider.showPromptPopup({
+                 title: "store:retiredRankRefundTitle",
+                 subtitle: (0, Sr.jsx)(xW, {
+                   preview: rr
+                 }),
+                 confirmText: "store:retiredRankRefundConfirm",
+                 cancelText: "general:cancel",
+                 unlockPointerKey: "retiredRankRefundConfirm"
+               }).getResult()) try {
+               const rr = await (0, rW.k)();
+               (await br.userContextManager.getCurrentUserContext()).setRanks(rr.ranks), oW.premiumCurrencyWalletStore.refresh(), VW("store:retiredRankRefunded", {
+                 title: {
+                   amount: rr.premiumCurrency.toLocaleString()
+                 }
+               })
+             } catch (Wr) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L263` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L411) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L263)

```diff
-       }
+       }), [rr, Wr]), Wr && or
```

#### 23. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L265-L273` → after: `L413-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L413-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L413-L426) · [Before (L265-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L265-L273)

```diff
-   },
-   7314: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ks,
-       h: () => Es,
-       k: () => cs
-     });
-     var us = Gs(5165);
-     const ns = [ss => ss.strict ? "strict" : "nonStrict", ss => ss.program];
+     var nW = or(6083),
+       SW = or(6091);
+     var EW = or(5964),
+       BW = or(4458),
+       NW = or(2406),
+       UW = or(4384),
+       zW = or(2414),
+       DW = or(1079),
+       pW = or(4369);
+     const KW = {
+       appStore: "App Store",
+       googlePlay: "Google Play",
+       discord: "Discord"
+     };
```

#### 24. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L276-L279` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L429) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L276-L279)

```diff
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const us = {};
-       for (const ns in Gs) us[ns] = `\0${ns}\0`;
-       return ss(ws, us).replace(/\0(\w+)\0/g, ((ss, ws) => Gs[ws]))
+       return null !== Wr && void 0 !== Wr ? Wr : UW.n[rr]
```

#### 25. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L282-L283` → after: `L432-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L432-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L432-L464) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L282-L283)

```diff
-     function Es(ss) {
-       return null === ss.file ? null : ss.line > 0 ? `${ss.file}:${ss.line}` : ss.file
+     function lW(rr, Wr) {
+       let {
+         store: or,
+         managementUrl: mr
+       } = rr;
+       if (!(0, UW.i)(or)) return null;
+       return {
+         store: or,
+         url: or === Wr || !(0, zW.b)(Wr) ? LW(or, mr) : null
+       }
+     }
+     async function QW() {
+       try {
+         return function(rr) {
+           const Wr = new Map;
+           for (const {
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L286-L290` → after: `L474-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L474-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L474-L483) · [Before (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L286-L290)

```diff
-     function Ks(ss) {
-       const ws = new Map(ss.map((ss => [bs(ss).join("."), ss])));
-       if (0 === ws.size) return [];
-       const Gs = Zs([...ws.values()]);
-       return 0 === Gs[0].length ? [] : Gs
+     function kW(rr, Wr, or) {
+       const mr = Yr.s[(0, Yr.n)(Yr.s, Wr)],
+         xr = void 0 === mr ? void 0 : (0, aW.d)(rr.entitlements, mr.entitlementId);
+       return void 0 === xr || null === xr.expiresAt || (0, UW.g)(xr) <= or ? null : xr.willRenew && null === xr.billingIssueDetectedAt ? {
+         renews: !0,
+         at: Math.max(xr.expiresAt, or)
+       } : {
+         renews: !1,
+         at: (0, UW.g)(xr)
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L293-L294` → after: `L492-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L492-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L492-L506) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L293-L294)

```diff
-     function bs(ss) {
-       return ns.map((ws => ws(ss)))
+     function bW() {
+       (0, CW.h)({
+         titleKey: "payments:logInToManageSubscription"
+       })
+     }
+     async function GW() {
+       try {
+         var rr;
+         const {
+           offering: Wr
+         } = await (0, pW.getBillingClient)().getOfferings((0, sr.q)(Yr.f.id).placementId);
+         return null !== (rr = null === Wr || void 0 === Wr ? void 0 : Wr.packages.find(hW.isPricedPackage)) && void 0 !== rr ? rr : null
+       } catch (Wr) {
+         return console.warn("Billing: loading the rank plan's price failed:", Wr), null
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L299-L307` → after: `L510-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L510-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L510-L604) · [Before (L299-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L299-L307)

```diff
-       const ws = ns.map((ws => new Set(ss.map(ws)))),
-         Gs = ws.reduce(((ss, ws) => ss * ws.size), 1),
-         us = ws.every(((ss, ws) => 1 === ss.size || ss.size === os[ws]));
-       if (Gs === ss.length && us) return [ns.filter(((ss, Gs) => 1 === ws[Gs].size)).map((ws => ws(ss[0])))];
-       let cs = null;
-       for (let Es = 0; Es < ns.length; Es++) {
-         if (1 === ws[Es].size) continue;
-         const Gs = Us(ss, ns[Es]).flatMap(Zs);
-         (null === cs || Gs.length < cs.length) && (cs = Gs)
+       const {
+         userContext: Wr
+       } = (0, Dr.d)(), {
+         superRankInfo: or
+       } = Wr, xr = (0, NW.usePurchasesAllowed)(), Vr = (0, Tr.Ic)(or), Zr = rr && xr && (Vr || Wr.ranksMayChange), [dr, Rr] = (0, mr.useState)(null), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(!1), [Er, Br] = (0, mr.useState)(null);
+       (0, mr.useEffect)((() => {
+         if (!Zr) return;
+         let rr = !1;
+         const or = () => {
+           Promise.all([(0, pW.getBillingClient)().getSubscriptions(), GW()]).then((or => {
+             let [mr, xr] = or;
+             rr || (Rr({
+               for: Wr,
+               answer: mr,
+               pkg: xr
+             }), Xr(!1))
+ ... (79 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L313-L319` → after: `L610-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L610-L614) · [Before (L313-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L313-L319)

```diff
-       const Gs = new Map;
-       for (const ns of ss) {
-         var us;
-         const ss = ws(ns);
-         Gs.set(ss, [...null !== (us = Gs.get(ss)) && void 0 !== us ? us : [], ns])
-       }
-       return [...Gs.values()]
+       return new Date(rr).toLocaleDateString(Wr, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       })
```

#### 30. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L344` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L618) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L344)

```diff
-       var ws, Gs, Us;
+       var Wr;
```

#### 31. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L346-L347` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L620-L621) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L346-L347)

```diff
-         existing: Cs,
-         onPublished: gs
+         showing: or,
+         className: mr
```

#### 32. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L350-L376` → after: `L624-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L624-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L624-L647) · [Before (L350-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L350-L376)

```diff
-         t: Ds
-       } = (0, qs.B)(), {
-         userContext: ys,
-         isUserContextUpdating: Fs
-       } = (0, Zs.d)(), [zs, Os] = (0, us.useState)(null), [Is, es] = (0, us.useState)(0), [Bs, Hs] = (0, us.useState)(null !== (ws = null === Cs || void 0 === Cs ? void 0 : Cs.name) && void 0 !== ws ? ws : ""), Ts = (0, us.useRef)(Bs), hs = (0, us.useRef)(""), Ss = ss => {
-         Ts.current = ss, Hs(ss)
-       }, [ts, Rs] = (0, us.useState)(null !== (Gs = null === Cs || void 0 === Cs ? void 0 : Cs.description) && void 0 !== Gs ? Gs : ""), Ws = (0, us.useRef)(ts), Vs = (0, us.useRef)(""), Ls = ss => {
-         Ws.current = ss, Rs(ss)
-       }, [ps, vs] = (0, us.useState)(!1), {
-         loading: Ys,
-         error: as,
-         setError: fs,
-         onFiles: Ns
-       } = (0, Ps.c)((async ss => {
-         const ws = await (0, ks.loadPageShaderPackCompiler)();
-         if (!ws) return void fs(Ds("shaderPack:compilerUnavailable"));
- ... (11 more removed lines; see GitHub link above)
+         t: xr,
+         selectedLanguage: Vr
+       } = (0, Rr.v)(), {
+         subscription: gr,
+         loadFailed: nr,
+         busy: Er,
+         errorKey: Br,
+         change: Nr,
+         openManagePage: Ur
+       } = tW(or);
+       if (nr) return (0, Sr.jsx)("div", {
+         className: Zr()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", mr),
+         children: xr("store:subscriptionLoadFailed")
+       });
+       if (null === gr) return null;
+       const {
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L378-L403` → after: `L649-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L649-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L649-L656) · [Before (L378-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L378-L403)

```diff
-         className: "ShaderPackPublishForm",
-         children: [(0, ls.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: Cs ? Ds("shaderPackListing:uploadIntro", {
-             minutes: String(ns.G / 6e4)
-           }) : Ds("shaderPackListing:publishIntro")
-         }), (0, ls.jsx)(rs, {}), Xs && (0, ls.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: Ds("shaderPackListing:publishNeedsLogin")
-         }), (0, ls.jsx)(Ps.b, {
-           busy: Ys,
-           disabled: Ys || ps,
-           onFiles: ss => {
-             Os(null), Ns(ss)
-           }
-         }), zs && (0, ls.jsxs)("div", {
- ... (10 more removed lines; see GitHub link above)
+         className: Zr()("RankSubscriptionManage", mr),
+         children: [(0, Sr.jsxs)("div", {
+           className: "RankSubscriptionManageStatus SmallTextBold",
+           children: [xr(lr, {
+             date: Qr
+           }), zr.renews && null !== Kr && (0, NW.subscriptionsSold)() && (0, Sr.jsxs)(Sr.Fragment, {
+             children: [" \xb7 ", xr("store:pricePerMonth", {
+               price: (0, eW.f)(Kr)
```

#### 34. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L408-L475` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L659-L660) · [Before (L408-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L408-L475)

```diff
-         }), !Cs && (0, ls.jsxs)(ls.Fragment, {
-           children: [(0, ls.jsxs)("label", {
-             className: "ShaderPackPublishField",
-             children: [(0, ls.jsx)("span", {
-               children: Ds("general:name")
-             }), (0, ls.jsx)(os.c, {
-               className: "ShaderPackPublishInput",
-               defaultValue: Bs,
-               maxLength: ns.A,
-               onValueChange: Ss
-             }, Is), zs && ds && (0, ls.jsx)("span", {
-               className: "ShaderPackPublishHint",
-               children: Ds("shaderPackListing:nameTooShort", {
-                 min: String(ns.D)
-               })
-             })]
- ... (52 more removed lines; see GitHub link above)
+         }), ar && (0, Sr.jsxs)("div", {
+           className: "RankSubscriptionManageWarning SmallTextBold",
```

#### 35. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L477-L478` → after: `L662-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L662-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L662-L718) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L477-L478)

```diff
-             name: "upload"
-           }), " ", Ds(Cs ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
+             name: "triangle-exclamation"
+           }), " ", xr("store:paymentFailing", {
+             rank: Fr
+           })]
+         }), null !== Cr && null === Ar && (0, Sr.jsx)("div", {
+           className: "RankSubscriptionManageStatus SmallTextBold",
+           children: Cr
+         }), (0, Sr.jsxs)("div", {
+           className: "RankSubscriptionManageActions",
+           children: [null !== Ar && (0, Sr.jsx)(Xr.g, {
+             onClick: () => {
+               (0, wW.h)(Ar).catch((() => {}))
+             },
+             children: Cr
+           }), pr.manage && (0, Sr.jsx)(Xr.g, {
+             disabled: Er,
+ ... (41 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L486` → after: `L768-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L768-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L768-L772) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L486)

```diff
-         picked: Gs
+         subscribable: Wr,
+         days: or,
+         price: xr,
+         buying: Vr,
+         onBuyDays: Zr
```

#### 37. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L490-L491` → after: `L776-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L776-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L776-L807) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L490-L491)

```diff
-       } = (0, qs.B)(), {
-         validation: ns
+       } = (0, Rr.v)(), [gr, nr] = (0, mr.useState)(NW.subscriptionsSold), Er = Wr && gr;
+       return (0, Sr.jsxs)(Sr.Fragment, {
+         children: [Wr && (0, Sr.jsx)("div", {
+           className: "AccountSettingsSuperRankSubscribe",
+           children: (0, Sr.jsx)(TW.b, {
+             onOfferedChange: nr,
+             source: "accountSettings"
+           })
+         }), Er && (0, Sr.jsx)(uW.d, {
+           days: or,
+           price: xr,
+           disabled: Vr,
+           onClick: Zr
+         }), !Er && (0, Sr.jsxs)(Xr.n, {
+           className: "AccountSettingsSuperRankProlong",
+           loading: Vr,
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L493-L505` → after: `L809-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L809-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L809-L826) · [Before (L493-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L493-L505)

```diff
-       if (null === ns) return (0, ls.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: us("shaderPackListing:publishUnchecked")
-       });
-       if (!ns.ok) {
-         const {
-           forWarnings: ss,
-           errors: ws,
-           warnings: Gs
-         } = (0, Qs.d)(ns);
-         return (0, ls.jsxs)(ls.Fragment, {
-           children: [(0, ls.jsxs)("div", {
-             className: "ShaderPackPublishNote Error",
+       const {
+         t: or
+       } = (0, Rr.v)(), {
+         data: mr,
+         failed: xr
+       } = (0, qW.h)(iW.f, Wr);
+       return 0 === (null === mr || void 0 === mr ? void 0 : mr.length) || null === mr && !xr ? null : (0, Sr.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, Sr.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: or("paymentHistory:title")
+         }), null === mr && xr && (0, Sr.jsx)("div", {
+           className: "AccountSettingsPaymentHistoryError",
+           children: or("paymentHistory:loadFailed")
+         }), null !== mr && (0, Sr.jsx)("ul", {
+           className: "PaymentHistoryList",
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L507-L508` → after: `L828-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L828-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L828-L881) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L507-L508)

```diff
-               name: "triangle-exclamation"
-             }), " ", us(ss ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+               entry: rr
+             }), (0, Sr.jsxs)("div", {
+               className: "PaymentHistoryEntryText",
+               children: [(0, Sr.jsx)("div", {
+                 children: (0, PW.k)(or, rr)
+               }), (0, Sr.jsxs)("div", {
+                 className: "PaymentHistoryEntryDate",
+                 children: [new Date(rr.at).toLocaleDateString(), "number" === typeof rr.orderId && ` \xb7 ${or("paymentHistory:order",{orderId:rr.orderId})}`]
+               })]
+             })]
+           }, (0, iW.e)(rr))))
+         })]
+       })
+     }
+     var ro = or(4801),
+       Wo = or(1374),
+ ... (38 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L510-L517` → after: `L883-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L883-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L883-L893) · [Before (L510-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L510-L517)

```diff
-             diagnostics: ws,
-             more: ns.moreErrors,
-             t: us
-           }), (0, ls.jsx)(Us.d, {
-             className: "ShaderPackPublishNote Warning",
-             label: "shaderPack:notEveryBrowser",
-             diagnostics: Gs,
-             t: us
+             className: "DeleteAccountSubtitleLinks",
+             links: or.map((rr => {
+               let {
+                 store: Wr,
+                 managementUrl: or
+               } = rr;
+               return {
+                 ...Zo[Wr],
+                 url: or
+               }
+             }))
```

#### 41. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L542` → after: `L899-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L899-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L899-L926) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L542)

```diff
-     function rs() {
+     function go(rr) {
+       let {
+         deletion: Wr
+       } = rr;
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, Rr.v)(), xr = rr => null === rr ? "" : (0, Rr.d)(mr.code, Wr.message, rr, {
+         dateStyle: "medium"
+       });
+       return (0, Sr.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [or(Wr.message, {
+           date: xr(Wr.erasesAt),
+           until: xr(Wr.keptUntil),
+           reviewDate: xr(Wr.reviewAt)
+ ... (12 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L545-L556` → after: `L932-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L932-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L932-L1009) · [Before (L545-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L545-L556)

```diff
-       } = (0, qs.B)(), [ws, Gs] = ss("shaderPackListing:bloxdhubHelp", {
-         site: gs
-       }).split(gs);
-       return (0, ls.jsxs)("p", {
-         className: "ShaderPackPublishIntro",
-         children: [ws, (0, ls.jsx)("a", {
-           className: "ShaderPackPublishLink",
-           href: ns.i,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: ns.e
-         }), Gs]
+       } = (0, Rr.v)(), [Zr, dr] = (0, mr.useState)(!1), [gr, nr] = (0, mr.useState)(null), [Er, Br] = (0, mr.useState)(null), Nr = (0, mr.useRef)(Wr);
+       (0, mr.useEffect)((() => (Nr.current = Wr, () => {
+         Nr.current = !1
+       })), [Wr]);
+       const Ur = xr || Zr,
+         zr = Zr || xr && (null === Er || void 0 === Er ? void 0 : Er.account) === or.whamm;
+       return (0, Sr.jsxs)("div", {
+         className: "AccountSettingsDeleteAccountButtonContainer",
+         children: [(0, Sr.jsxs)(Xr.T, {
+           onClick: async function() {
+             if (!Zr) {
+               dr(!0);
+               try {
+                 const rr = await async function() {
+                   const [rr, Wr] = await Promise.all([QW(), Eo(or)]);
+                   if (!Nr.current) return Wo.b.ok();
+ ... (62 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L572` → after: `L1013-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1013-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L1013-L1035) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L572)

```diff
-     function Zs() {
+     function So(rr, Wr) {
+       return (0, cr.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : rr ? "auth:deleteAccountLossWarning" : Wr ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
+     }
+     async function Eo(rr) {
+       try {
+         const {
+           accountCreatedAt: Wr
+         } = await (0, DW.k)(ur.e.getPlayerProfile(rr, {
+           lowerCaseName: rr.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== Wr && Date.now() - Wr >= 7 * Tr.i
+       } catch (Wr) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Wr), !0
+       }
+     }
+     var Bo = or(4912),
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L575-L577` → after: `L1038-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1038-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L1038-L1043) · [Before (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L575-L577)

```diff
-       } = (0, cs.B)(), ws = (0, us.useNavigatePreserveSearch)();
-       return (0, Ks.d)(), (0, os.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
+       } = (0, Rr.v)(), {
+         data: mr,
+         failed: xr
+       } = (0, qW.h)(Bo.b, Wr), Vr = null === mr ? null : (0, Bo.d)(mr);
+       return (0, Sr.jsxs)("div", {
+         className: "SettingBox BlockedAndIgnoredPlayers",
```

#### 45. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L579-L580` → after: `L1045-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1045-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L1045-L1050) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L579-L580)

```diff
-           className: "ShaderPackPublishBack",
-           children: (0, os.jsx)(ns.d, {
+           className: "AccountSettingsLabel",
+           children: or("settingsMenu:blockedAndIgnoredPlayers")
+         }), null === Vr && !xr && (0, Sr.jsx)(Ar.d, {}), null === Vr && xr && (0, Sr.jsxs)("div", {
+           className: "BlockedAndIgnoredPlayersError",
+           children: [or("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Sr.jsx)(Xr.e, {
+             className: "SmallTextLight",
```

#### 46. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L582` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L1052) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L582)

```diff
-               ws(bs.U)
+               Bo.b.refresh()
```

#### 47. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L584-L593` → after: `L1054-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1054-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L1054-L1124) · [Before (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L584-L593)

```diff
-             children: ss("shaderPackListing:backToPacks")
-           })
-         }), (0, os.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: ss("shaderPackListing:publishTitle")
-         }), (0, os.jsx)(Es.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: ss => {
-             ws((0, bs.$)(ss.packId), {
-               replace: !0
+             children: or("general:tryAgain")
+           })]
+         }), 0 === (null === Vr || void 0 === Vr ? void 0 : Vr.length) && (0, Sr.jsx)("div", {
+           className: "BlockedAndIgnoredPlayersEmpty",
+           children: or("settingsMenu:noBlockedOrIgnoredPlayers")
+         }), null !== Vr && Vr.length > 0 && (0, Sr.jsx)("ul", {
+           className: "BlockedAndIgnoredPlayersList",
+           children: Vr.map((rr => {
+             let {
+               name: Wr,
+               exclusion: mr
+             } = rr;
+             const xr = Uo.g[mr];
+             return (0, Sr.jsxs)("li", {
+               className: "BlockedAndIgnoredPlayer",
+               children: [(0, Sr.jsx)("div", {
+ ... (55 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L595` → after: `L1126-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1126-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L1126-L1697) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L595)

```diff
-           }
+           },
+           children: [(0, Sr.jsx)(sr.k, {}), gr(mW.giftKey)]
+         }),
+         UW = (0, sr.o)(pr.getPlayerRanks(), jr),
+         zW = (0, sr.s)(pr.superRankInfo, jr),
+         DW = function() {
+           var rr;
+           return XW(RW.E, (null !== (rr = (0, SW.e)()) && void 0 !== rr ? rr : nW.k).settingsLine)
+         }(),
+         pW = (0, EW.c)(null !== zW && void 0 !== zW ? zW : jr, "superRankEnds:settingsLine"),
+         KW = rW.id !== Yr.v.id || (0, Tr.Ic)(pr.superRankInfo),
+         LW = KW && !UW && (0, Tr.Ic)(pr.superRankInfo) ? pr.superRankInfo : null,
+         lW = Or ? gr("general:timeLeft", {
+           time: Or
+         }) : !(KW && Br) && kr,
+         [QW, FW] = (0, mr.useState)(!1),
+ ... (556 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L599` → after: `L1701-L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L1701-L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/137.js#L1701-L15781) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/137.js#L599)

```diff
-   }
+     var Io = or(4187),
+       vo = or(2792),
+       Mo = or(1933),
+       Jo = or(37);
+     async function qo() {
+       return "dailyDropReminderAsked_" + (await br.userContextManager.getCurrentUserContext()).whamm
+     }
+ 
+     function Ho(rr) {
+       return async function(rr) {
+         if (rr.remindersOn || (0, wr.h)(wr.d.get("gameState"))) return null;
+         const Wr = await qo();
+         if (null !== Jo.g.getItem(Wr)) return null;
+         const [or, mr] = await Promise.all([(0, bo.g)().catch((rr => (console.error("Couldn't tell whether this device can take push notifications:", rr), null))), uo()]);
+         if (null === or && !mr) return null;
+         if (null !== or && ((0, vo.d)() || (0, bo.j)())) return null;
+ ... (14065 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (130 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138, 198];
+ export const ids = [138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L4-L6)

```diff
-   11499: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       default: () => iw
+   40486: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Ur,
+       d: () => Dr,
+       h: () => Er,
+       j: () => Kr,
+       k: () => Sr,
+       n: () => pr,
+       r: () => zr
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L54` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L14-L22) · [Before (L8-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L8-L54)

```diff
-     var us = Gs(1826),
-       ns = Gs(22),
-       cs = Gs(6538),
-       Es = Gs(67),
-       Ks = Gs(1730);
-     var bs = Gs(2309),
-       os = Gs(1817),
-       Zs = Gs(1618),
-       Us = Gs(1389),
-       Ps = Gs(11508),
-       xs = Gs(11514),
-       qs = Gs(11520),
-       ks = Gs(2710),
-       Qs = Gs(676),
-       Ms = Gs(1315),
-       ls = Gs(1383),
- ... (31 more removed lines; see GitHub link above)
+     var mr = or(37380),
+       xr = or(3976),
+       Vr = or(3978),
+       Zr = or(11231),
+       dr = or(1725),
+       Rr = or(40055),
+       gr = or(68),
+       Xr = or(79),
+       nr = or(1425);
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L57-L59` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L25-L28) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L57-L59)

```diff
-       (0, Es.useEffect)((() => {
-         ds.f.skipPlayWait()
-       }), [])
+       var rr;
+       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
+         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L64-L65` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L34) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L64-L65)

```diff
-         onApply: ws,
-         onSkip: Gs
+         show: or
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L67-L90` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L36-L44) · [Before (L67-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L67-L90)

```diff
-       const {
-         t: us
-       } = (0, Us.B)();
-       return sw(), (0, is.jsx)(as.g, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, is.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [us("customTexturePack:downloadPrompt"), (0, is.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: us("customTexturePack:authorWarning")
-           }), (0, is.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: us("customTexturePack:existingPackSaved")
-           })]
-         }),
- ... (8 more removed lines; see GitHub link above)
+       (0, dr.i)(xr.h, (0, xr.y)());
+       const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
+       return (0, gr.useEffect)((() => {
+         var rr;
+         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
+       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
+         showing: or,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L96-L97` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L56) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L96-L97)

```diff
-         onRetry: ws,
-         onSkip: Gs
+         placement: Wr = "bottom"
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L99-L109` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L58-L63) · [Before (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L99-L109)

```diff
-       return sw(), (0, is.jsx)(as.g, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: ws
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: Gs
+       const or = (0, gr.useRef)(null);
+       return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
+         ref: or,
+         id: `clientGameHud-${Wr}`,
+         style: {
+           display: "contents"
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L113-L127` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L67-L69) · [Before (L113-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L113-L127)

```diff
-     async function uw(ss, ws) {
-       let Gs = !1;
-       const us = Zs.NotificationProvider.showCustomPopup({
-           body: ws => ss((() => {
-             Gs = !0, ws()
-           }), ws),
-           disableExitButton: !0,
-           disablePressBackgroundToClose: !0
-         }),
-         ns = () => {
-           us.tearDownNotification()
-         };
-       return null === ws || void 0 === ws || ws.addEventListener("abort", ns, {
-         once: !0
-       }), await us.getResult(), null === ws || void 0 === ws || ws.removeEventListener("abort", ns), Gs && !(null !== ws && void 0 !== ws && ws.aborted)
+ 
+     function zr(rr) {
+       return (0, Rr.h)(Nr(rr))
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L131-L134` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L73-L78) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L131-L134)

```diff
-       return uw(((ss, ws) => (0, is.jsx)(Gw, {
-         onRetry: ss,
-         onSkip: ws
-       })), ss)
+       let {
+         children: Wr,
+         placement: or = "bottom"
+       } = rr;
+       const mr = zr(or);
+       return mr ? (0, Xr.createPortal)(Wr, mr) : null
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L138-L141` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L83-L92) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L138-L141)

```diff
-       return uw(((ss, ws) => (0, is.jsx)(ww, {
-         onApply: ss,
-         onSkip: ws
-       })))
+       const rr = (0, Rr.h)(pr);
+       return (0, nr.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === rr ? void 0 : {
+           "--top-hud-floor": `${rr}px`
+         },
+         children: (0, nr.jsx)(Ur, {
+           placement: "topCentre"
+         })
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L143-L147` → after: `L94-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L94-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L94-L106) · [Before (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L143-L147)

```diff
-     Ew.failed = (ss, ws) => (0, Xs.h)(ws) ? Promise.resolve(!1) : nw();
-     let Jw = {
-       wanted: !1
-     };
-     let Kw = null;
+   },
+   40712: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => nr,
+       i: () => Xr
+     });
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1733),
+       dr = or(1425);
+     const Rr = 200,
+       gr = 160;
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L149-L171` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L108-L109) · [Before (L149-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L149-L171)

```diff
-     function jw(ss) {
-       ss.setGamePackConfirm(Ew), Kw = ss
-     }
-     var bw = Gs(2643),
-       ow = Gs(41),
-       Zw = Gs(5600),
-       Uw = Gs(7326);
-     const Pw = 1e4;
-     async function xw(ss, ws) {
-       const Gs = await (0, Ns.d)(ws);
-       if (Gs) return {
-         pack: Gs,
-         key: ws
-       };
-       const us = await Ms.userContextManager.getCurrentUserContext(),
-         ns = (await Xs.e.getGame(us, ss, !0)).customTexturePackKey;
- ... (7 more removed lines; see GitHub link above)
+     function Xr() {
+       return window.matchMedia("(max-width: 900px)").matches
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L176-L179` → after: `L114-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L114-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L114-L119) · [Before (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L176-L179)

```diff
-         schematicId: ws,
-         texturePackKey: Gs,
-         fetched: us,
-         onClose: ns
+         side: Wr,
+         defaultSize: or,
+         covers: xr,
+         onClose: Xr,
+         className: nr,
+         children: Sr
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L181-L220` → after: `L121-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L121-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L121-L139) · [Before (L181-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L181-L220)

```diff
-       const [cs, Ks] = (0, Es.useState)("prompt"), [bs, os] = (0, Es.useState)(null), Zs = (0, bw.e)();
- 
-       function Us() {
-         ns()
-       }
-       return "prompt" === cs ? (0, is.jsx)(ww, {
-         onApply: async function() {
-           Ks("downloading");
-           try {
-             const ss = null !== us && void 0 !== us ? us : await xw(ws, Gs);
-             if (!Zs.current) return;
-             if (!ss) return void ns();
-             if ((0, ps.h)(ss.pack)) return void Ks("refused");
-             const cs = Ys.c.toJson(),
-               Es = Ys.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
-             if (Ys.c.setFromJson(ss.pack, "customGame"), await Ys.c.saveTemporaryTexturePack(ss.key), Zs.current) return void(0, gs.reloadBloxd)();
- ... (24 more removed lines; see GitHub link above)
+       const Er = (0, mr.useRef)(null),
+         [Br, Nr] = (0, mr.useState)(null),
+         [Ur, zr] = (0, mr.useState)(or);
+       Ur !== or && (zr(or), Nr(null));
+       const Dr = (0, mr.useRef)(null),
+         pr = "top" === Wr || "bottom" === Wr,
+         Kr = rr => pr ? rr.clientY : rr.clientX,
+         Lr = () => {
+           Dr.current = null
+         };
+       return (0, dr.jsxs)("div", {
+         ref: Er,
+         className: Vr()("ResizableSidePanel", Wr && `ResizableSidePanel-${Wr}`, nr, {
+           Covers: "always" === xr,
+           CoversWhenNarrow: "narrow" === xr,
+           Dragged: null !== Br
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L222-L231` → after: `L141-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L141-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L141-L178) · [Before (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L222-L231)

```diff
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: Us
-         }
-       }) : "refused" === cs ? (0, is.jsx)(as.g, {
-         icon: "face-worried",
-         title: "customTexturePack:cantApplyTitle",
-         subtitle: "customTexturePack:gamePackHasExternalUrls",
-         confirm: {
-           text: "general:continue",
+         children: [Sr, Wr && (0, dr.jsx)("div", {
+           className: "ResizableSidePanelHandle",
+           role: "separator",
+           "aria-orientation": pr ? "horizontal" : "vertical",
+           onPointerDown: rr => {
+             if (0 !== rr.button) return;
+             rr.preventDefault();
+             const Wr = Er.current,
+               or = Array.from(Wr.parentElement.children).reduce(((rr, or) => {
+                 const mr = getComputedStyle(or);
+                 if (or === Wr || "0" === mr.flexGrow) return rr;
+                 const xr = pr ? mr.minHeight : mr.minWidth,
+                   Vr = parseFloat(xr);
+                 "auto" === xr || xr.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${xr} isn't a length, so it may be squeezed`);
+                 const Zr = Math.max(gr, Vr || 0);
+                 return rr + Math.max(0, (rr => pr ? rr.clientHeight : rr.clientWidth)(or) - Zr)
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L234` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L211-L213) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L234)

```diff
-       }) : null
+       });
+     async function Rr() {
+       return null !== await Zr.refresh() ? Zr.get() : null === Zr.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await dr.ask(), Zr.get())
```

#### 18. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L236-L244` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L215-L223) · [Before (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L236-L244)

```diff
-     async function kw(ss, ws) {
-       await Ys.c.indexedDbValuesAreLoaded();
-       const Gs = await Ms.userContextManager.getCurrentUserContext(),
-         us = (0, Ws.o)(ss);
-       let ns;
-       try {
-         ns = await (0, Ns.e)(Gs, us)
-       } catch (os) {
-         return console.error("Failed to get game", os), void(null !== ws && void 0 !== ws && ws.aborted || (0, Xs.h)(os) || Ys.c.isUsingCustomGameTexturePack(us) || !await nw(ws) || await kw(ss, ws))
+   },
+   40698: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
+     });
+     var mr = or(40662);
+     class xr {
+       constructor(rr, Wr) {
+         this.accept = rr, this.popup = Wr, this.isAsking = !1, this.closePopup = null
```

#### 19. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L246-L252` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L225-L227) · [Before (L246-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L246-L252)

```diff
-       if (null !== ws && void 0 !== ws && ws.aborted) return;
-       const cs = ns.customTexturePackKey;
-       if (!cs) return void(Ys.c.isUsingTemporaryTexturePack() && ((0, gs.reloadBloxd)(), await new Promise((() => {}))));
-       if (Ys.c.isUsingTemporaryTexturePack() && Ys.c.getTemporaryTexturePackSource() === cs) return;
-       let Es;
-       if (!Ys.c.isUsingTemporaryTexturePack() && Ys.c.getId() === vs.r.CUSTOM) {
-         let ss, Gs;
+       async ask() {
+         if (this.isAsking) return !1;
+         this.isAsking = !0;
```

#### 20. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L254-L258` → after: `L229-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L229-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L229-L248) · [Before (L254-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L254-L258)

```diff
-           ss = await Promise.race([xw(us, cs), new Promise((ss => {
-             Gs = window.setTimeout(ss, Pw)
-           }))])
-         } catch (os) {
-           console.error("Failed to fetch the game's texture pack to compare", os)
+           var rr, Wr;
+           const [{
+             NotificationProvider: Vr
+           }, Zr] = await Promise.all([Promise.resolve().then((() => or(1604))), this.popup.notice()]), dr = Vr.showPromptPopup({
+             title: this.popup.title,
+             subtitle: Zr,
+             confirmText: this.popup.confirmText,
+             cancelText: null !== (rr = null === (Wr = this.popup.optOut) || void 0 === Wr ? void 0 : Wr.cancelText) && void 0 !== rr ? rr : "general:cancel",
+             neutral: void 0 !== this.popup.optOut,
+             disablePressBackgroundToClose: void 0 !== this.popup.optOut,
+             middleScreenPopupContainerClassName: mr.c
+           });
+           this.closePopup = dr.tearDownNotification;
+           const Rr = await dr.getResult();
+           if (!0 === Rr) this.accept();
+           else if (!1 === Rr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L260` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L250) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L260)

```diff
-           window.clearTimeout(Gs)
+           this.isAsking = !1, this.closePopup = null
```

#### 22. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L266-L295` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L253-L254) · [Before (L266-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L266-L295)

```diff
-       const Ks = Zs.NotificationProvider.showCustomPopup({
-           body: ss => (0, is.jsx)(qw, {
-             schematicId: us,
-             texturePackKey: cs,
-             fetched: Es,
-             onClose: ss
-           }),
-           disableExitButton: !0,
-           disablePressBackgroundToClose: !0
-         }),
-         bs = () => {
-           Ks.tearDownNotification()
-         };
-       null === ws || void 0 === ws || ws.addEventListener("abort", bs, {
-         once: !0
-       }), await Ks.getResult(), null === ws || void 0 === ws || ws.removeEventListener("abort", bs)
- ... (14 more removed lines; see GitHub link above)
+       close() {
+         return !!this.closePopup && (this.closePopup(), !0)
```

#### 23. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L298-L309` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L257-L267) · [Before (L298-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L298-L309)

```diff
-     var Ow = Gs(6607),
-       Iw = Gs(11561),
-       ew = Gs(1505),
-       Bw = Gs(2088),
-       Hw = Gs(987),
-       Tw = Gs(11569),
-       hw = Gs(1155),
-       Sw = Gs(11571),
-       tw = Gs(1795),
-       Rw = Gs(1181),
-       Ww = Gs(2956),
-       Vw = Gs(890);
+   },
+   40742: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       h: () => mr
+     });
+     const mr = {
+       key: "worldCode",
+       label: "World Code",
+       codeBlock: !1
+     };
```

#### 24. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L311-L312` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L269-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L269-L276) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L311-L312)

```diff
-     function Lw() {
-       !(0, Vw.f)("portrait_fov_v1") && (0, Rw.h)() && ((0, Vw.j)("portrait_fov_v1"), (0, Ww.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, tw.flushClientAnalyticsEvents)())
+     function xr(rr, Wr, or) {
+       return {
+         key: rr,
+         label: `Code block at ${Wr.join(", ")}`,
+         codeBlock: !0,
+         pos: Wr,
+         canChangePos: or
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L314` → after: `L278-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L278-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L278-L287) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L314)

```diff
-     var pw = Gs(1145);
+   },
+   40736: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => mr,
+       e: () => Vr,
+       g: () => Zr,
+       j: () => xr
+     });
+     const mr = "code block",
+       xr = "World Code/";
```

#### 26. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L316-L319` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L289-L290) · [Before (L316-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L316-L319)

```diff
-     function vw(ss, ws, Gs) {
-       let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ss.l)();
-       const ns = (0, Ss.h)((0, hs.b)(ss, ws), us);
-       return void 0 === Gs ? ns : (0, hs.r)(ns, Gs)
+     function Vr(rr) {
+       return rr.trim().toLowerCase().startsWith(xr.toLowerCase())
```

#### 27. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L322-L323` → after: `L293-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L293-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L293-L348) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L322-L323)

```diff
-     function Yw() {
-       bs.gameBridge.send("setLookSensitivity", (0, Sw.c)())
+     function Zr(rr) {
+       return rr.trim().slice(xr.length).replace(/^\.?\//, "")
+     }
+   },
+   40696: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Rr,
+       g: () => Xr
+     });
+     var mr = or(68),
+       xr = or(25),
+       Vr = or(37);
+     let Zr = null;
+     async function dr() {
+       var rr, Wr;
+       return Zr ??= Promise.resolve().then((() => or(1270))).then((rr => rr.userContextManager)), null !== (rr = null === (Wr = (await Zr).peekCurrentUserContextOwner()) || void 0 === Wr ? void 0 : Wr.whamm) && void 0 !== rr ? rr : null
+ ... (40 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L328-L333` → after: `L352-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L352-L355) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L328-L333)

```diff
-       return ks.b.setupDiscordLobby(ss, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: ss
-       }))).catch((ss => (console.error("Failed to setup discord lobby", ss), {
-         next: "back"
-       })))
+       return {
+         answer: rr.get(),
+         hasPlayer: null !== rr.getPlayer()
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L337-L347` → after: `L359-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L359-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L359-L395) · [Before (L337-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L337-L347)

```diff
-       switch (ss.next) {
-         case "joinWithContext":
-           return fw(ss.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
+       const [Wr, or] = (0, mr.useState)((() => gr(rr)));
+       return (0, mr.useEffect)((() => {
+         const Wr = rr.subscribe((() => {
+           or(gr(rr))
+         }));
+         return rr.refresh(), Wr
+       }), [rr]), Wr
+     }
+   },
+   40706: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       f: () => gr,
+       g: () => Xr,
+       h: () => Rr,
+       l: () => nr
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L352-L354` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L400) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L352-L354)

```diff
-       if (null === ss || void 0 === ss || !ss.isError()) return !1;
-       const ws = ss.asError();
-       return ws.code === Qs.p.REQUEST_TO_MATCHMAKING && !(0, Bw.b)(ws.debugResult.error)
+       return "boolean" === typeof rr ? rr : null
```

#### 31. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L358` → after: `L407-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L407-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L407-L411) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L358)

```diff
-       return !0 === (null === ss || void 0 === ss ? void 0 : ss.isError()) && !0 === ss.asError().debugResult.serverWaitEnded
+       const [Wr, or] = (0, mr.useState)(rr.get);
+       return (0, mr.useEffect)((() => {
+         const Wr = rr.subscribe(or);
+         return or(rr.get()), Wr
+       }), [rr]), [Wr, rr.set]
```

#### 32. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L360-L432` → after: `L413-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L413-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L413-L444) · [Before (L360-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L360-L432)

```diff
-     async function dw(ss, ws, Gs, us) {
-       const Es = (0, Ow.t)(ws);
-       async function Ks(ss, ws, Gs, Ks) {
-         if (Ks.aborted) return null;
-         null === ns.e.get("gameEntrySource") && (0, ns.p)("directPlayUrl"), Hw.B && (0, As.loadWasmPlay)().catch((() => {})), ns.e.set({
-           gameState: "findingLobby"
-         }), Cs.j.bo("loadingScreenState", "loadingPage:findingLobby");
-         const os = await Ms.userContextManager.getCurrentUserContext();
-         os.playerHasRank("admin") || bs.gameBridge.send("setRequestedReview", null), bs.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: ws,
-           discordContext: ss instanceof Rs.e ? ss.getSerialisableParams() : null
-         });
-         const Zs = ds.f.playInputAt();
-         (0, Cw.i)(null !== Zs && void 0 !== Zs ? Zs : performance.now()), us.fromTap = null !== Zs, us.mark("phase_join_started");
-         const Us = await async function(ss, ws, Gs, us, ns, Es, Ks) {
-           try {
- ... (57 more removed lines; see GitHub link above)
+   },
+   40662: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => mr
+     });
+     const mr = "CodeEditorPopup"
+   },
+   40708: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => gr,
+       f: () => Rr
+     });
+     var mr = or(1604),
+       xr = or(40688),
+       Vr = or(40706),
+       Zr = or(40662);
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L437-L463` → after: `L483-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L483-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L483-L494) · [Before (L437-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L437-L463)

```diff
-       const {
-         t: ss
-       } = (0, Us.B)(), ws = (0, os.useNavigatePreserveSearch)(), Gs = (0, us.p)(), ks = (0, us.y)(), ls = (0, Es.useRef)({
-         t: ss,
-         navigate: ws
-       });
-       ls.current = {
-         t: ss,
-         navigate: ws
-       };
-       const hs = (0, Es.useRef)("");
-       hs.current = Gs.pathname + Gs.search;
-       const {
-         gameState: Rs,
-         clientEscMenuOptions: Vs
-       } = (0, ns.t)(["gameState", "clientEscMenuOptions"]), ps = (0, Es.useRef)(null), vs = (0, Es.useRef)(!1), Ys = (0, Es.useRef)(!1), [as, fs] = (0, Es.useState)(0);
- ... (11 more removed lines; see GitHub link above)
+       return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
+     }
+ 
+     function nr() {
+       return new Promise(((rr, Wr) => {
+         const or = indexedDB.open(Vr, 1);
+         or.onupgradeneeded = () => {
+           const rr = or.result;
+           rr.objectStoreNames.contains(Zr) || rr.createObjectStore(Zr)
+         }, or.onsuccess = () => {
+           rr(or.result)
+         }, or.onerror = () => {
```

#### 34. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L465` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/138.js#L496) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/138.js#L465)

```diff
-           ss = !1, Jw.wanted = !1, null === (ws = Kw) || void 0 === ws || ws.setGamePackConfirm(null), Kw = null
+           Wr(null !== (rr = or.error) && void 0 !== rr ? rr : new Error("Failed to open directory sync IndexedDB"))
```
