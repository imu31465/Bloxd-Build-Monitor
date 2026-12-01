# Changed — Bundle Modifications Report (Part 005 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `5 / 73` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 7. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L78-L84` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L697-L699) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L78-L84)

```diff
-         Sx = Hx => {
-           if (Xx(), "inTap" === rx) {
-             if ("running" === xx.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Kx()
-           } else "afterPaint" === rx && (rx = "queued", (0, hx.b)(Hx.timeStamp, (() => {
-             rx = "inTap", Kx()
-           })))
+         Fe = {
+           capture: !0,
+           passive: !0
```

#### 8. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L86-L93` → after: `L701-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L701-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L701-L741) · [Before (L86-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L86-L93)

```diff
-       for (const hx of ["touchstart", "touchend"]) document.addEventListener(hx, tx, {
-         capture: !0,
-         signal: Ox.signal
-       });
-       for (const hx of cx.c) document.addEventListener(hx, Sx, {
-         capture: !0,
-         signal: Ox.signal
-       })
+       return document.addEventListener("focusin", fe, Fe), document.addEventListener("focusout", Ee, Fe), document.addEventListener("keydown", Qe, Fe), Pe(document.activeElement), () => {
+         document.removeEventListener("focusin", fe, Fe), document.removeEventListener("focusout", Ee, Fe), document.removeEventListener("keydown", Qe, Fe)
+       }
+     }
+     const Fe = new Map;
+ 
+     function ge(ee, Me) {
+       var Pe;
+       let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Fe.set(Be, (null !== (Pe = Fe.get(Be)) && void 0 !== Pe ? Pe : 0) & ~ee | Me & ee);
+       let Ee = 0;
+       for (const fe of Fe.values()) Ee |= fe;
+       return (0, fe.B)(ee, Ee & ee)
+     }
+   },
+   39405: (ee, Me, Pe) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L95-L122` → after: `L743-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L743-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/111.js#L743-L790) · [Before (L95-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/111.js#L95-L122)

```diff
-     let Ix = 0;
-     const jx = null === (rx = Jx._autoSuspend) || void 0 === rx ? void 0 : rx.bind(Kx.Howler);
- 
-     function Nx() {
-       Ax();
-       const {
-         ctx: xx,
-         masterGain: Hx
-       } = Jx;
-       return xx && Hx ? {
-         ctx: xx,
-         destination: Hx,
-         holdAwake: xx => {
-           var Hx, Ox;
-           (Ix += xx ? 1 : -1, xx) ? null === (Hx = Jx._autoResume) || void 0 === Hx || Hx.call(Jx): null === (Ox = Jx._autoSuspend) || void 0 === Ox || Ox.call(Jx)
-         },
- ... (12 more removed lines; see GitHub link above)
+     var Be = Pe(39405),
+       fe = Pe(10699);
+     const Ee = [],
+       Ne = [],
+       Qe = [],
+       Fe = [];
+     for (const Ue of Object.keys(fe.n))(0, Be.g)(Ue) ? Ee.push(Ue) : (0, Be.i)(Ue) && Ne.push(Ue), (0, Be.h)(Ue) && Qe.push(Ue), (Ue.includes(" Bed Head") || Ue.includes(" Strongbed Head")) && Fe.push(Ue);
+     const ge = {
+       leafBeds: Ee,
+       woolBeds: Ne,
+       strongBeds: Qe,
+       beds: [...Ee, ...Ne, ...Qe],
+       bedHeads: Fe,
+       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
+     }
+   },
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [111, 112];
+ export const ids = [112];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L7` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L4-L54) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L4-L7)

```diff
-   38787: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       countDecodesAs: () => ox,
-       decodedAudio: () => ix
+   5949: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       B: () => Be,
+       Bb: () => ye,
+       D: () => Ee,
+       Eb: () => Re,
+       G: () => re,
+       Ib: () => oe,
+       K: () => te,
+       L: () => ke,
+       Lb: () => ae,
+       M: () => ie,
+       Ob: () => Le,
+       Q: () => Ke,
+       Rb: () => qe,
+       U: () => Ue,
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9-L13` → after: `L56-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L56-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L56-L697) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L9-L13)

```diff
-     var rx = Ox(4337),
-       Kx = Ox(6030);
-     const hx = Kx.Howler,
-       cx = new Map;
-     let Jx = 0;
+     const Be = 32,
+       fe = 33.333333333333336,
+       Ee = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (626 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15-L19` → after: `L699-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L699-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L699-L809) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L15-L19)

```diff
-         song: 0,
-         sound: 0
-       },
-       Sx = new WeakMap,
-       Dx = new WeakSet;
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       Ue = 16,
+       Ke = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       ke = 3,
+       ie = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22-L25` → after: `L812-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L812-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L812-L947) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L22-L25)

```diff
-       return Sx.set(xx, Hx), xx
-     }
- 
-     function ix() {
+       return (ee | Me << 8) >>> 0
+     }
+ 
+     function Ge(ee) {
+       return 255 & ee
+     }
+ 
+     function Ve(ee) {
+       return ee >>> 8
+     }
+ 
+     function ye(ee) {
+       return ee + 3 & -4
+     }
+     const Le = 16777216,
+       Ce = 20;
+ ... (120 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L27-L29` → after: `L949-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L949-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L949-L957) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L27-L29)

```diff
-         bytes: Jx,
-         songsDecoded: tx.song,
-         soundsDecoded: tx.sound
+         status: ee[Be.D.Status],
+         lastError: ee[Be.D.LastError],
+         lastErrorDetail: ee[Be.D.LastErrorDetail],
+         errorCount: ee[Be.D.ErrorCount],
+         frameIndex: ee[Be.D.FrameIndex],
+         tickIndex: ee[Be.D.TickIndex],
+         renderPending: ee[Be.D.RenderPending],
+         firstView: ee[Be.D.FirstView],
+         chunksCancelled: ee[Be.D.ChunksCancelled]
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L34-L58` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L970-L981) · [Before (L34-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L34-L58)

```diff
-       if (Dx.has(xx)) return;
-       Dx.add(xx);
-       const Hx = 1 === xx.decodeAudioData.length,
-         Ox = xx.decodeAudioData.bind(xx);
-       xx.decodeAudioData = (xx, rx, Kx) => {
-         const Dx = xx => {
-           const Hx = hx._howls.filter((xx => "loaded" !== xx._state));
-           try {
-             null === rx || void 0 === rx || rx(xx)
-           } finally {
-             const Ox = Hx.find((xx => "loaded" === xx._state));
-             void 0 !== Ox && "string" === typeof Ox._src && function(xx, Hx, Ox) {
-               var rx;
-               Jx += Ox - (null !== (rx = cx.get(Hx)) && void 0 !== rx ? rx : 0), cx.set(Hx, Ox);
-               const Kx = Sx.get(xx);
-               void 0 !== Kx && tx[Kx]++
- ... (9 more removed lines; see GitHub link above)
+       return "none" !== ee
+     }
+ 
+     function Ee(ee, Me) {
+       if (!ee) return "none";
+       switch (Me) {
+         case Be.V.Drawn:
+           return "drawn";
+         case Be.V.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L60-L195` → after: `L983-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/112.js#L983-L987) · [Before (L60-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/112.js#L60-L195)

```diff
-     }(0, rx.i)(ix);
-     const Ix = Kx.Howl.prototype,
-       jx = Ix.init;
-     Ix.init = function(xx) {
-       return Kx.Howler.volume(), hx.ctx && Xx(hx.ctx), jx.call(this, xx)
-     };
-     const Nx = Ix.unload;
-     Ix.unload = function() {
-       const xx = this._src,
-         Hx = Nx.call(this);
-       if ("string" !== typeof xx) return Hx;
-       const Ox = cx.get(xx);
-       return void 0 !== Ox && function(xx) {
-         return !hx._howls.some((Hx => Hx._src === xx || "string" === typeof Hx._src && xx.indexOf(Hx._src) >= 0))
-       }(xx) && (cx.delete(xx), Jx -= Ox), Hx
-     }
- ... (120 more removed lines; see GitHub link above)
+     }
+ 
+     function Ne(ee) {
+       return "drawn" === ee
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [111, 112, 113];
+ export const ids = [113];
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4` → after: `L4-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L4-L183) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L4)

```diff
-   38787: (xx, Hx, Ox) => {
+   38830: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ue,
+       i: () => Qe,
+       k: () => ge,
+       m: () => Fe,
+       q: () => Ze
+     });
+     var Be = Pe(669),
+       fe = Pe(2047),
+       Ee = Pe(5949);
+     class Ne {
+       constructor(ee, Me) {
+         this.width = ee, this.TK = Me, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ee * Me)
+       }
+       push(ee) {
+ ... (164 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L6-L7` → after: `L185-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L185-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L185-L189) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L6-L7)

```diff
-       countDecodesAs: () => ox,
-       decodedAudio: () => ix
+       LOOK_DEBUG_HEADER: () => Ue,
+       endLookDebugTake: () => Re,
+       noteLookDroppedCopy: () => ue,
+       saveLookCapture: () => Ze,
+       startLookDebug: () => Oe
```

#### 4. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L9-L19` → after: `L191-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L191-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L191-L201) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L9-L19)

```diff
-     var rx = Ox(4337),
-       Kx = Ox(6030);
-     const hx = Kx.Howler,
-       cx = new Map;
-     let Jx = 0;
-     const tx = {
-         song: 0,
-         sound: 0
-       },
-       Sx = new WeakMap,
-       Dx = new WeakSet;
+     var Be = Pe(5949),
+       fe = Pe(4115),
+       Ee = Pe(2239);
+     const Ne = new Map(Object.entries(Be.k).map((ee => {
+       let [Me, Pe] = ee;
+       return [Pe, Me]
+     })));
+ 
+     function Qe(ee) {
+       return (0, Ee.F)(ee).toFixed(1)
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22-L31` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L204-L207) · [Before (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L22-L31)

```diff
-       return Sx.set(xx, Hx), xx
-     }
- 
-     function ix() {
-       return {
-         bytes: Jx,
-         songsDecoded: tx.song,
-         soundsDecoded: tx.sound
-       }
-     }
+       return `camera set by ${Ne.get(ee[Me+1])}: heading ${`${Qe(ee[Me+2])} -> ${Qe(ee[Me+4])}`} deg, pitch ${`${Qe(ee[Me+3])} -> ${Qe(ee[Me+5])}`} deg, at ${ee[Me].toFixed(1)} ms`
+     }
+     var ge = Pe(38830);
+     const Ue = 2;
```

#### 6. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L34-L50` → after: `L210-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L210-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L210-L250) · [Before (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L34-L50)

```diff
-       if (Dx.has(xx)) return;
-       Dx.add(xx);
-       const Hx = 1 === xx.decodeAudioData.length,
-         Ox = xx.decodeAudioData.bind(xx);
-       xx.decodeAudioData = (xx, rx, Kx) => {
-         const Dx = xx => {
-           const Hx = hx._howls.filter((xx => "loaded" !== xx._state));
-           try {
-             null === rx || void 0 === rx || rx(xx)
-           } finally {
-             const Ox = Hx.find((xx => "loaded" === xx._state));
-             void 0 !== Ox && "string" === typeof Ox._src && function(xx, Hx, Ox) {
-               var rx;
-               Jx += Ox - (null !== (rx = cx.get(Hx)) && void 0 !== rx ? rx : 0), cx.set(Hx, Ox);
-               const Kx = Sx.get(xx);
-               void 0 !== Kx && tx[Kx]++
- ... (1 more removed lines; see GitHub link above)
+       return Number.isFinite(ee) ? String(Math.round(10 * ee) / 10) : String(ee)
+     }
+ 
+     function ke(ee) {
+       return Number.isFinite(ee) ? ee.toFixed(1) : String(ee)
+     }
+     class ie {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.UW = 0, this.pastLimit = 0, this.lockSkips = 0, this.rO = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.UW > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       hasEvent() {
+         return this.UW > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L52-L100` → after: `L252-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L252-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L252-L333) · [Before (L52-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L52-L100)

```diff
-           return xx
-         };
-         if (!Hx) return Ox(xx, Dx, Kx);
-         const ox = Ox(xx).then(Dx);
-         return ox.catch((xx => {
-           null === Kx || void 0 === Kx || Kx(xx)
-         })), ox
-       }
-     }(0, rx.i)(ix);
-     const Ix = Kx.Howl.prototype,
-       jx = Ix.init;
-     Ix.init = function(xx) {
-       return Kx.Howler.volume(), hx.ctx && Xx(hx.ctx), jx.call(this, xx)
-     };
-     const Nx = Ix.unload;
-     Ix.unload = function() {
- ... (33 more removed lines; see GitHub link above)
+           Oe.looked++, Number.isFinite(fe) && (Oe.dtMin = Math.min(Oe.dtMin, fe), Oe.dtMax = Math.max(Oe.dtMax, fe), Oe.dtSum += fe, fe > 0 && (Oe.peakRate = Math.max(Oe.peakRate, Math.hypot(Qe, Fe) / fe))), Oe.raw[0] += Ee, Oe.raw[1] += Ne, Oe.turned[0] += Qe, Oe.turned[1] += Fe … [truncated]
+           const Re = Math.abs(Ee) > me || Math.abs(Ne) > me,
+             ue = `raw (${Ke(Ee)}, ${Ke(Ne)}) over ${ke(fe)} ms, limit ${Ke(me)}, filter v (${ie.toFixed(3)}, ${de.toFixed(3)}) px/ms, at ${ke(Be)} ms`;
+           Ue === ge.m.UW ? (Oe.UW++, ee.outlier(`spike put right: ${ue} -> turned (${Ke(Qe)}, ${Ke(Fe)})`)) : Re ? (Oe.pastLimit++, ee.outlier(`kept past limit: ${ue}`)) : fe > 50 && (Oe.longFrames++, ee.remote || ee.outlier(`long frame: ${ue}, turned in full`))
+         }, this.onMouseMove = ee => {
+           const Me = null !== document.pointerLockElement;
+           if (ge.q.mouseMove(ee, Me), !this.topicOn) return;
+           const Pe = this.tally,
+             {
+               movementX: Be,
+               movementY: fe
+             } = ee;
+           Pe.events++;
+           const Ee = Math.max(Math.abs(Be), Math.abs(fe));
+           Pe.eventMax = Math.max(Pe.eventMax, Ee), Ee >= 200 && (Pe.bigEvents++, this.eventOutlier(`big mousemove (${Be}, ${fe}) at ${ke(ee.timeStamp)} ms, lock ${Me?"Gg":"free"}`))
+         }, this.onLockChange = () => {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L102-L201` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L335-L337) · [Before (L102-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L102-L201)

```diff
-     function tx() {
-       var xx, Hx;
-       if (Jx.ctx || !Jx.usingWebAudio || "undefined" === typeof AudioContext || !(0, cx.i)()) return;
-       const Ox = navigator.audioSession;
-       let rx;
-       "auto" === (null === Ox || void 0 === Ox ? void 0 : Ox.type) && (Ox.type = "ambient");
-       try {
-         rx = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Kx = rx.createGain();
-       Kx.gain.setValueAtTime(Jx._muted ? 0 : null !== (xx = Jx._volume) && void 0 !== xx ? xx : 1, rx.currentTime), Kx.connect(rx.destination), Jx.ctx = rx, Jx.masterGain = Kx, null === (Hx = Jx._setup) || void 0 === Hx || Hx.call(Jx)
-     }
- ... (84 more removed lines; see GitHub link above)
+     function Oe(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return me ??= new de, me.start(ee, Me), me.record
```

#### 9. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L206-L252` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L342) · [Before (L206-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L206-L252)

```diff
-       (Jx.volume(), Jx.ctx && Jx.autoUnlock) && (null === (xx = Jx._unlockAudio) || void 0 === xx || xx.call(Jx))
-     }
-     jx && (Jx._autoSuspend = () => Ix > 0 ? Kx.Howler : jx())
-   },
-   38806: (xx, Hx, Ox) => {
-     function rx(xx, Hx) {
-       let {
-         afterJoin: Ox,
-         joining: rx,
-         idle: Kx,
-         fetchFile: hx,
-         rH: cx = () => !1
-       } = Hx;
-       const Jx = Hx => {
-         Hx >= xx.length || cx() || Ox((() => {
-           Kx((() => {
- ... (31 more removed lines; see GitHub link above)
+       null === (ee = me) || void 0 === ee || ee.endTake()
```

#### 10. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L256-L264` → after: `L346-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L346-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L346-L359) · [Before (L256-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L256-L264)

```diff
-       return null !== Kx
-     }
- 
-     function Jx(xx, Hx, Ox, hx) {
-       const cx = function(xx, Hx) {
-         return "randomCannon" === xx || "randomFirecracker" === xx ? "explosion" : xx.startsWith("gun") ? /_shot_|^headshot/.test(Hx) ? "combat" : null : xx.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Hx) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(xx, Hx);
-       if (null === cx || !Kx) return;
-       Ox * Ox + hx * hx >= rx && Kx(cx, Math.PI / 2 - Math.atan2(hx, Ox))
+       var ee;
+       null === (ee = me) || void 0 === ee || ee.droppedCopy()
+     }
+     async function Ze(ee) {
+       var Me;
+       null === (Me = me) || void 0 === Me || Me.takeRecords();
+       const {
+         clientHintsRead: Be,
+         debugDeviceLines: fe
+       } = await Pe.e(37).then((() => Pe(35959)));
+       await Be, ge.q.save({
+         ...ee,
+         device: fe()
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L267` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L362) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L267)

```diff
-   38813: (xx, Hx, Ox) => {
+   5949: (ee, Me, Pe) => {
```

#### 12. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L270` → after: `L388-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L388-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L388-L412) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L270)

```diff
-       e: () => ox
+       cb: () => me,
+       ec: () => pe,
+       fb: () => we,
+       g: () => ue,
+       hc: () => fe,
+       ib: () => Xe,
+       j: () => se,
+       jb: () => le,
+       k: () => Se,
+       kb: () => Je,
+       kc: () => he,
+       lb: () => Ge,
+       m: () => je,
+       n: () => de,
+       o: () => ve,
+       pb: () => ze,
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L272-L370` → after: `L414-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L414-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L414-L506) · [Before (L272-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L272-L370)

```diff
-     var rx = Ox(17),
-       Kx = Ox(38772),
-       hx = Ox(924),
-       cx = Ox(38816),
-       Jx = Ox(6030),
-       tx = Ox(279),
-       Sx = Ox(38806);
-     const Dx = {
-         afterJoin: xx => {
-           (0, hx.b)(rx.b.get("gameState"), xx)
-         },
-         joining: () => (0, hx.d)(rx.b.get("gameState")),
-         idle: tx.b
-       },
-       ox = function(xx) {
-         const Hx = new Set,
- ... (83 more removed lines; see GitHub link above)
+     const Be = 32,
+       fe = 33.333333333333336,
+       Ee = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (77 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L372-L514` → after: `L508-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L508-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/113.js#L508-L945) · [Before (L372-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/113.js#L372-L514)

```diff
-       Jx = .08,
-       tx = .1,
-       Sx = 30;
-     let Dx = null,
-       ox = !1,
-       ix = !1,
-       Xx = null;
- 
-     function Ix(xx) {
-       return Math.min(2e4, xx.sampleRate / 2)
-     }
- 
-     function jx(xx) {
-       if (xx === ix) return;
-       const {
-         ctx: Hx,
- ... (127 more removed lines; see GitHub link above)
+       Re = {
+         Edit: 0,
+         Sent: 1,
+         Done: 2,
+         Failed: 3,
+         Shown: 4,
+         Replaced: 5,
+         Emptied: 6
+       },
+       ue = 6,
+       Ze = 1,
+       Se = {
+         SetCamDir: 0,
+         Forced: 1,
+         ScriptedTake: 2,
+         ScriptedPose: 3,
+ ... (422 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L5-L9` → after: `L4-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/114.js#L4-L400) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/114.js#L5-L9)

```diff
-   6034: (xx, Hx, Ox) => {
-     var rx;
-     ! function() {
-       var Kx = function() {
-         this.init()
+   53276: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       DOCS_AGENT_PART_CHARS: () => yM.c,
+       DOCS_LLMS_FULL_TXT_PATH: () => yM.f,
+       DOCS_LLMS_TXT_PATH: () => yM.i,
+       DOCS_LLMS_TXT_URL: () => yM.j,
+       ROOT_LLMS_TXT_PATH: () => yM.k,
+       allGamemodeSettings: () => Be.d,
+       arcadeModeStaticConfig: () => me.e,
+       arenaStaticConfig: () => EM,
+       backroomsStaticConfig: () => fM.d,
+       battleBoxStaticConfig: () => gM,
+       bedwarsStaticConfig: () => oe.c,
+       bloxdAggregatorConfig: () => Qe.b,
+       bloxdPreprodAggregatorConfig: () => Fe.d,
+       bloxdStagingAggregatorConfig: () => ge.b,
+ ... (381 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L11-L891` → after: `L402-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L402-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/114.js#L402-L489) · [Before (L11-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/114.js#L11-L891)

```diff
-       Kx.prototype = {
-         init: function() {
-           var xx = this || hx;
-           return xx._counter = 1e3, xx._html5AudioPool = [], xx.html5PoolSize = 10, xx._codecs = {}, xx._howls = [], xx._muted = !1, xx._volume = 1, xx._canPlayEvent = "canplaythrough", xx._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, x … [truncated]
-         },
-         volume: function(xx) {
-           var Hx = this || hx;
-           if (xx = parseFloat(xx), Hx.ctx || Xx(), "undefined" !== typeof xx && xx >= 0 && xx <= 1) {
-             if (Hx._volume = xx, Hx._muted) return Hx;
-             Hx.usingWebAudio && Hx.masterGain.gain.setValueAtTime(xx, hx.ctx.currentTime);
-             for (var Ox = 0; Ox < Hx._howls.length; Ox++)
-               if (!Hx._howls[Ox]._webAudio)
-                 for (var rx = Hx._howls[Ox]._getSoundIds(), Kx = 0; Kx < rx.length; Kx++) {
-                   var cx = Hx._howls[Ox]._soundById(rx[Kx]);
-                   cx && cx._node && (cx._node.volume = cx._volume * xx)
-                 }
- ... (865 more removed lines; see GitHub link above)
+     var SM = Pe(1834),
+       rM = Pe(1845),
+       IM = Pe(4977),
+       DM = Pe(4993),
+       bM = Pe(1836),
+       vM = Pe(4985),
+       nM = Pe(1802),
+       AM = Pe(1860);
+ 
+     function aM(ee, Me, Pe) {
+       return `<${ee}><h2>${(0,nM.h)(Me)}</h2>${Pe}</${ee}>`
+     }
+ 
+     function oM(ee) {
+       return ee.map((ee => `<p>${(0,nM.h)(ee)}</p>`)).join("")
+     }
+ ... (72 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L893` → after: `L491-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L491-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/114.js#L491-L514) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/114.js#L893)

```diff
-     }()
+     }
+     const de = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+ 
+     function me(ee) {
+       const Me = de.exec(ee);
+       if (null === Me) return null;
+       const [, Pe = "", Be] = Me;
+       return void 0 === Be ? Ue(Pe) : Ke(Pe, Number(Be) - 1)
+     }
+ 
+     function Oe(ee) {
+       return `/docsHtml/${ge(ee)}.html`
+     }
+   },
+   39001: (ee, Me, Pe) => {
+     Pe.d(Me, {
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L2)

```diff
- export const ids = [115];
+ export const ids = [11, 14, 15, 17, 18, 20, 22, 24, 25, 28, 31, 115];
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L47` → after: `L5-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L5-L32) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L4-L47)

```diff
-   6048: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => Lx
-     });
-     var rx = Ox(64),
-       Kx = Ox(1857),
-       hx = Ox(409),
-       cx = Ox(1416),
-       Jx = Ox(1948),
-       tx = Ox(1452),
-       Sx = Ox(1881),
-       Dx = Ox(1824),
-       ox = Ox(3991);
-     const ix = {
-       retries: 2,
-       minTimeout: 2e3
- ... (28 more removed lines; see GitHub link above)
+   41848: (ee, Me, Pe) => {
+     var Be = {
+       "./bedwars/bedwarsClient": 41855,
+       "./bridgeBattle/bridgeBattleClient": 41943,
+       "./buildAFactory2/buildAFactory2Client": 41027,
+       "./classic/classicClient": 41945,
+       "./classic/smp2/smp2Client": 41948,
+       "./clutch/clutchClient": 41961,
+       "./containmentBreach/containmentBreachClient": 41970,
+       "./cooking/cookingClient": 42100,
+       "./defusal/defusalClient": 42104,
+       "./frontline/frontlineClient": 42113,
+       "./goalRush/goalRushClient": 42131,
+       "./greenville/greenvilleClient": 42133,
+       "./hideseek/hideseekClient": 42170,
+       "./luckyBedwars/luckyBedwarsClient": 42178,
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L50-L70` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L35) · [Before (L50-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L50-L70)

```diff
-       let {
-         icon: Hx,
-         label: Ox,
-         value: rx
-       } = xx;
-       return (0, Ex.jsxs)("div", {
-         className: "PlayerProfileStat",
-         children: [(0, Ex.jsx)(bx.e, {
-           name: Hx,
-           className: "PlayerProfileStatIcon"
-         }), (0, Ex.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, Ex.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
-             children: Ox
-           }), (0, Ex.jsx)("div", {
- ... (5 more removed lines; see GitHub link above)
+       return Ee(ee).then(Pe)
```

#### 4. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L74-L87` → after: `L39-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L39-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L39-L98) · [Before (L74-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L74-L87)

```diff
-       var Hx;
-       let {
-         profile: Ox
-       } = xx;
-       const {
-         t: rx,
-         selectedLanguage: Kx
-       } = (0, Ax.D)();
-       let cx = rx("homePage:profileUnknown");
-       if (Ox.lastOnline) {
-         const xx = (0, Ax.p)(Kx.code, "homePage:profileTimeAgo");
-         cx = rx("homePage:profileTimeAgo", {
-           time: (0, hx.ab)(xx, Ox.lastOnline, Date.now())
-         })
+       return Promise.resolve().then((() => {
+         if (!Pe.o(Be, ee)) {
+           var Me = new Error("Cannot find module '" + ee + "'");
+           throw Me.code = "MODULE_NOT_FOUND", Me
+         }
+         return Be[ee]
+       }))
+     }
+     fe.keys = () => Object.keys(Be), fe.resolve = Ee, fe.id = 41848, ee.exports = fe
+   },
+   41406: (ee, Me, Pe) => {
+     var Be = {
+       "./animator.ts": 39537,
+       "./autoRemoveMesh.ts": 41409,
+       "./autoRotate.js": 41377,
+       "./bullet.js": 41417,
+ ... (44 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L89-L115` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L100) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L89-L115)

```diff
-       let Jx = rx("homePage:profileUnknown");
-       Ox.accountCreatedAt && (Jx = new Date(Ox.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const tx = null !== (Hx = Ox.matchesPlayed) && void 0 !== Hx ? Hx : 0;
-       return (0, Ex.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [(0, Ex.jsx)(Ux, {
-           icon: "hourglass",
-           label: rx("homePage:profileTimePlayed"),
-           value: (0, sx.c)(Ox.totalPlayMinutes)
-         }), (0, Ex.jsx)(Ux, {
-           icon: "wifi",
-           label: rx("homePage:profileLastOnline"),
- ... (11 more removed lines; see GitHub link above)
+       return Be[ee]
```

#### 6. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L118-L177` → after: `L133-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L133-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L133-L215) · [Before (L118-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L118-L177)

```diff
-     function Lx() {
-       const {
-         t: xx
-       } = (0, Ax.D)(), Hx = (0, zx.useNavigatePreserveSearch)(), Ox = (0, Xx.i)(), {
-         playerName: Fx,
-         playerUrlName: dx
-       } = (0, Kx.C)(), sx = (0, Kx.x)(), Ux = (0, cx.d)(sx.pathname), Lx = Ux && ("urlId" in Ux ? `urlId:${Ux.urlId}` : `name:${Ux.lowerCaseName}`), Vx = (0, rx.useRef)(Lx);
-       Vx.current = Lx;
-       const {
-         userContext: wx,
-         isUserContextUpdating: Bx
-       } = (0, jx.b)(), Zx = (0, rx.useRef)(null), gx = (0, rx.useRef)(null), Cx = (0, rx.useRef)(null), kx = (0, rx.useRef)(!1), yx = (0, rx.useRef)((0, hx.hc)(Rx)), [vx, xH] = (0, rx.useState)((() => {
-         const xx = Ux && Yx.e.peek(wx, Ux);
-         return xx ? {
-           status: "loaded",
-           profile: xx,
- ... (44 more removed lines; see GitHub link above)
+     function ve(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
+       var ge, Ue = Re,
+         Ke = ue;
+       for (ge = 0; ge < 3; ge++) {
+         var ke = 0 === ge ? Pe : 1 === ge ? Be : fe;
+         Ue[ge] = ke + ee[Me + ge], Ke[ge] = ke + ee[Me + ge + 3]
+       }
+       if (Ee[0] < Ke[0] - Fe && Ne[0] > Ue[0] + Fe && Ee[1] < Ke[1] - Fe && Ne[1] > Ue[1] + Fe && Ee[2] < Ke[2] - Fe && Ne[2] > Ue[2] + Fe) return -1;
+       var ie = -1 / 0,
+         de = 1 / 0,
+         me = -1;
+       for (ge = 0; ge < 3; ge++) {
+         var Oe = Qe[ge];
+         if (0 !== Oe) {
+           var Se = Oe > 0 ? (Ue[ge] - Ne[ge]) / Oe : (Ke[ge] - Ee[ge]) / Oe,
+             re = Oe > 0 ? (Ke[ge] - Fe - Ee[ge]) / Oe : (Ue[ge] + Fe - Ne[ge]) / Oe;
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L186-L192` → after: `L218-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L218-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L218-L261) · [Before (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L186-L192)

```diff
-         }(wx, Ux).then((xx => {
-           rx || ("loaded" === xx.status && (Cx.current = wx, kx.current = !0), xH((Hx => "failed" === xx.status && Kx(Hx) ? Hx : {
-             ...xx,
-             playerKey: Lx
-           })))
-         })), () => {
-           rx = !0
+       return !1
+     }
+     var Ve = 1e8;
+ 
+     function ye(ee, Me, Pe, Re, ue, Ze) {
+       var Se = ge,
+         re = Ke,
+         Ie = ke,
+         De = de;
+       Le(Me, Pe), Ze || (Ze = Oe);
+       var ve = function(ee, Me, Pe, ge, Ke, ke) {
+         var de = Be,
+           Oe = Ee,
+           Re = Ne,
+           ue = Fe,
+           Ze = Ue,
+ ... (28 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L194-L208` → after: `L263-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L263-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L263-L326) · [Before (L194-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L194-L208)

```diff
-       }), [Bx, Lx, wx, HH]);
-       const KH = "loading" === vx.status || vx.playerKey === Lx || "loaded" === vx.status && !!Ux && "urlId" in Ux && vx.profile.urlId === Ux.urlId ? vx : {
-           status: "loading"
-         },
-         hH = "loaded" === KH.status ? KH.profile : null,
-         cH = "loading" === KH.status ? null : function(xx) {
-           if ("loaded" === xx.status) {
-             const {
-               profile: Hx
-             } = xx;
-             return (0, Sx.P)({
-               urlId: Hx.urlId,
-               name: Hx.player.name,
-               ranks: Hx.player.ranks,
-               socialLinks: Hx.socialLinks
+         for (Se += ve, De = 0; De < 3; De++) ge[De] += Pe[De], Ke[De] += Pe[De];
+         return Se
+       }(ee, Re, Se, re, Ie, Ze);
+       if (!ue) {
+         for (var Je = 0; Je < 3; Je++) De[Je] = Pe[Je] > 0 ? Ie[Je] - Me.max[Je] : re[Je] - Me.base[Je];
+         Me.translate(De)
+       }
+       return ve
+     }
+ 
+     function Le(ee, Me) {
+       for (var Pe = ge, Be = Ke, fe = ke, Ee = 0; Ee < 3; Ee++) Pe[Ee] = +Me[Ee], fe[Ee] = +ee.max[Ee], Be[Ee] = +ee.base[Ee];
+       for (var Ne = 0; Ne < 3; Ne++) {
+         if (!(Number.isFinite(Pe[Ne]) && Math.abs(Pe[Ne]) <= Ve)) throw Ce("dir", Pe, Ne);
+         if (!(Number.isFinite(Be[Ne]) && Math.abs(Be[Ne]) <= Ve)) throw Ce("base", Be, Ne);
+         if (!(Number.isFinite(fe[Ne]) && Math.abs(fe[Ne]) <= Ve)) throw Ce("max", fe, Ne)
+ ... (48 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L211-L246` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L329) · [Before (L211-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L211-L246)

```diff
-           return "notFound" === xx.status ? (0, Sx.Y)() : null
-         }(KH),
-         JH = null !== hH && void 0 !== hH && hH.urlId ? (0, cx.e)({
-           urlId: hH.urlId,
-           name: hH.player.name
-         }) : null;
-       (0, Ix.e)(JH);
-       const tH = null !== hH && void 0 !== hH && hH.player.cosmetics.profileEffect ? ux.h[hH.player.cosmetics.profileEffect] : void 0,
-         SH = null !== hH && !Bx && wx.getPlayerName().toLowerCase() === hH.player.name.toLowerCase(),
-         DH = (0, nx.e)(null === hH || void 0 === hH ? void 0 : hH.player.name),
-         oH = SH && wx.playerHasRank("youtuber");
-       gx.current = hH;
-       const iH = (0, rx.useCallback)((() => {
-           Ux && (Yx.e.invalidate(Ux), Yx.e.get(wx, Ux).then((xx => {
-             Vx.current === Lx && (kx.current = !0, xH({
-               status: "loaded",
- ... (20 more removed lines; see GitHub link above)
+           Fe = ge + 1
```

#### 10. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L248-L350` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L331-L363) · [Before (L248-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L248-L350)

```diff
-       }), [hH, XH]), (0, Ex.jsxs)("div", {
-         className: Gx()("PlayerProfile", {
-           PlayerProfilePortrait: Ox
-         }),
-         children: [cH && (0, Ex.jsx)(Jx.b, {
-           meta: cH
-         }), (0, Ex.jsxs)("div", {
-           className: "PlayerProfileBackgroundContainer",
-           children: [tH && (0, Ex.jsx)(tH, {}), !tH && (0, Ex.jsx)("div", {
-             className: "PlayerProfileBackground",
-             style: {
-               backgroundImage: `url(${yx.current})`
-             }
-           })]
-         }), (0, Ex.jsxs)("div", {
-           className: "PlayerProfileHeader",
- ... (87 more removed lines; see GitHub link above)
+         fe.push(...Ee.values()), Ee = Qe
+       }
+       return fe.push(...Ee.values()), fe.sort(((ee, Me) => ee.z0 - Me.z0 || ee.x0 - Me.x0)).map((ee => `x${Ne(ee.x0,ee.x1)} z${Ne(ee.z0,ee.z1)} ${ee.name}`))
+     }
+ 
+     function Fe(ee, Me, Pe, fe) {
+       let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Be;
+       const Fe = [ee[0] + Me - 1, ee[1] + Me - 1, ee[2] + Me - 1],
+         ge = null !== fe && fe.every(((Me, Pe) => Math.floor(Me) >= ee[Pe] && Math.floor(Me) <= Fe[Pe])),
+         Ue = [`The chunk from ${ee.join(" ")} to ${Fe.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== fe && Ue.push(`The player's feet are at ${fe.map(Math.floor).join(" ")}, ${ge?"in this chunk":"outside this chunk"}.`);
+       const Ke = [];
+       for (let Be = ee[1]; Be <= Fe[1]; Be++) {
+         const fe = Qe(ee, Me, Be, Pe).join("; "),
+           Ee = Ke[Ke.length - 1];
+         (null === Ee || void 0 === Ee ? void 0 : Ee.boxes) === fe ? Ee.to = Be : Ke.push({
+ ... (17 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L353` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L366) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L353)

```diff
-   6062: (xx, Hx, Ox) => {
+   42422: (ee, Me, Pe) => {
```

#### 12. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L355` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L368-L369) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L355)

```diff
-       b: () => Nx
+       d: () => Be,
+       h: () => fe
```

#### 13. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L357` → after: `L371-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L371-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L371-L381) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L357)

```diff
-     var rx = Ox(1271),
+     const Be = "The world isn't loaded, so no blocks can be seen.",
+       fe = "The world isn't loaded, so nothing in it can be seen."
+   },
+   41838: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Je
+     });
+     var Be = Pe(2047),
+       fe = Pe(1605),
+       Ee = Pe(59),
+       Ne = Pe(1251),
```

#### 14. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L359-L393` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L383-L386) · [Before (L359-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L359-L393)

```diff
-       hx = Ox(5723),
-       cx = Ox(1360),
-       Jx = Ox(1641),
-       tx = Ox(1778),
-       Sx = Ox(1824),
-       Dx = Ox(1662),
-       ox = Ox(3759),
-       ix = Ox(1484);
-     const Xx = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
-         icon: "tiktok",
- ... (19 more removed lines; see GitHub link above)
+       Fe = Pe(1702),
+       ge = Pe(105);
+     const Ue = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
+       Ke = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];
```

#### 15. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L396-L410` → after: `L389-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L389-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L389-L413) · [Before (L396-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L396-L410)

```diff
-       let {
-         platform: Hx
-       } = xx;
-       const Ox = "youtube" === Hx;
-       return (0, ix.jsxs)("span", {
-         className: Kx()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: Ox
-         }),
-         children: [Ox && (0, ix.jsx)(ox.d, {
-           variant: "white"
-         }), !Ox && (0, ix.jsx)(Jx.e, {
-           name: Xx[Hx].icon,
-           kit: "brands"
-         })]
-       })
+       return "webm" === ee ? Ue : Ke
+     }
+ 
+     function ie(ee) {
+       for (const Me of ee)
+         if ("undefined" !== typeof MediaRecorder && MediaRecorder.isTypeSupported(Me)) return Me;
+       return null
+     }
+ 
+     function de(ee) {
+       return null !== ie(ke(ee))
+     }
+     var me = Pe(1456);
+     const Oe = [{
+       id: "webm",
+       label: "WebM",
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L415-L419` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L418) · [Before (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L415-L419)

```diff
-         platform: Hx,
-         link: Ox,
-         editable: rx,
-         userContext: Kx,
-         onLinksUpdated: ox
+         cards: Me
```

#### 17. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L421-L478` → after: `L420-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L420-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L420-L427) · [Before (L421-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L421-L478)

```diff
-       const {
-         t: jx
-       } = (0, cx.D)(), Nx = Xx[Hx];
-       if (!Ox && !rx) return null;
- 
-       function Ax() {
-         var xx;
-         if (!Kx || !ox) return;
-         Dx.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: Nx.name
-             }
-           },
-           prefixText: hx.v[Hx],
- ... (42 more removed lines; see GitHub link above)
+       return (0, me.jsx)("div", {
+         className: "ReplayVideoExportOptionCards",
+         children: Me.map((ee => (0, me.jsxs)("div", {
+           className: "ReplayVideoExportOptionColumn",
+           children: [(0, me.jsx)("div", {
+             className: Qe()("ReplayVideoExportOptionCard", {
+               Selected: ee.selected,
+               Disabled: ee.disabled
```

#### 18. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L480-L481` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L429-L430) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L480-L481)

```diff
-             onClick: xx => {
-               xx.stopPropagation(), xx.preventDefault(), Ax()
+             onClick: () => {
+               ee.disabled || ee.onSelect()
```

#### 19. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L483-L484` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L432-L440) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L483-L484)

```diff
-             children: (0, ix.jsx)(Jx.e, {
-               name: "pen-to-square"
+             children: (0, me.jsxs)("div", {
+               className: "ReplayVideoExportOptionCardBody",
+               children: [(0, me.jsx)("div", {
+                 className: "ReplayVideoExportOptionCardLabel",
+                 children: ee.label
+               }), (0, me.jsx)("div", {
+                 className: "ReplayVideoExportOptionCardDescription",
+                 children: ee.description
+               })]
```

#### 20. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L486-L489` → after: `L442-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L442-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L442-L478) · [Before (L486-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L486-L489)

```diff
-           }), !rx && (0, ix.jsx)("span", {
-             className: "PlayerProfileSocialLinkArrow",
-             children: (0, ix.jsx)(Jx.e, {
-               name: "arrow-up-right-from-square"
+           }), ee.disabled && ee.disabledReason && (0, me.jsx)("div", {
+             className: "ReplayVideoExportOptionError SmallTextLight",
+             children: ee.disabledReason
+           })]
+         }, ee.id)))
+       })
+     }
+     const Ze = (0, Ee.memo)((function(ee) {
+       let {
+         hasPlaybackMark: Me,
+         canIncludeUi: Pe,
+         includeUiDisabledReason: Be,
+         selectionRef: fe,
+         closePopup: Ne
+       } = ee;
+       const Qe = de("webm") || de("mp4"),
+ ... (21 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L494-L513` → after: `L483-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L483-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L483-L560) · [Before (L494-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L494-L513)

```diff
-       return (0, ix.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: Nx.color
-         },
-         ...(0, tx.U)(),
-         onClick: () => {
-           Ax()
-         },
-         children: [(0, ix.jsx)(Ix, {
-           platform: Hx
-         }), (0, ix.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, ix.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
- ... (4 more removed lines; see GitHub link above)
+       const Se = Me ? "This will only play the range you've set.\nYou won't be able to cancel once it begins.\n\nDon't touch the mouse or keyboard until it finishes." : "This will play the whole recording from the start.\nYou won't be able to cancel once it begins.\n\nDon't touch … [truncated]
+         re = [{
+           id: "withoutUi",
+           label: "Without UI",
+           description: "Usually cleaner and sharper.",
+           selected: !ke,
+           disabled: !1,
+           disabledReason: null,
+           onSelect: () => {
+             ie(!1)
+           }
+         }, {
+           id: "withUi",
+           label: "With UI",
+           description: "Includes HUD elements. May look worse on some devices.",
+           selected: ke,
+ ... (62 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L525-L544` → after: `L612-L30657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L612-L30657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L612-L30657) · [Before (L525-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L525-L544)

```diff
-       let {
-         socialLinks: Hx,
-         editable: Ox = !1,
-         userContext: rx,
-         onLinksUpdated: Kx
-       } = xx;
-       if (!Ox && 0 === Hx.length) return null;
-       const cx = new Map(Hx.map((xx => [xx.platform, xx]))),
-         Jx = Ox ? hx.r : Hx.map((xx => xx.platform));
-       return (0, ix.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, ix.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: Jx.map((xx => (0, ix.jsx)(jx, {
-             platform: xx,
-             link: cx.get(xx),
- ... (4 more removed lines; see GitHub link above)
+       ee.holdInput(!1), (0, ae.h)(!1)
+     }
+     async function Je(ee) {
+       var Me, Pe;
+       if ((0, ae.e)() || oe) return;
+       const Ee = ee();
+       if (!Ee) return;
+       if (!(0, Se.h)()) return void fe.NotificationProvider.showAlertPopup({
+         title: "Video export failed",
+         subtitle: re.b.appCantSave.text
+       });
+       oe = !0;
+       let Ne = null;
+       const Qe = Ee.playbackMarkInTick,
+         {
+           canIncludeUi: Fe,
+ ... (30030 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L546` → after: `L30659-L40397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30659-L40397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L30659-L40397) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L546)

```diff
-       })
+       }
+       return Ee
+     }
+ 
+     function ke(ee, Me) {
+       const Pe = Be,
+         fe = Pe[0] / Ee,
+         Ne = Me * fe - ee[0] & Pe[0] - 1,
+         Qe = Math.min(fe, Pe[0] - Ne),
+         Fe = [{
+           lo: [Ne, 0, 0],
+           size: [Qe, Pe[1], Pe[2]]
+         }];
+       return Qe < fe && Fe.push({
+         lo: [0, 0, 0],
+         size: [fe - Qe, Pe[1], Pe[2]]
+ ... (9723 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L549-L550` → after: `L40400-L40436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R40400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L40400-L40436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/115.js#L40400-L40436) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/115.js#L549-L550)

```diff
-   6055: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   7852: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Be,
+       d: () => Ee,
+       e: () => Ne,
+       g: () => fe,
+       i: () => ge,
+       m: () => Ue,
+       n: () => Qe,
+       p: () => Fe
+     });
+     const Be = ["terrain", "liquid", "model", "sky"],
+       fe = "bloxdSkyLight",
+       Ee = "bloxdSky",
+       Ne = "bloxdDefaultSkyLight";
+ 
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/116.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/116.js#L4)

```diff
-   6067: (xx, Hx, Ox) => {
+   6016: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/116.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/116.js#L6)

```diff
-       default: () => ax
+       Howl: () => fe.Howl,
+       Howler: () => fe.Howler,
+       musicOutput: () => Ze,
+       readyAudioContext: () => Se,
+       whenAudioOutput: () => me
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L8-L40` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/116.js#L12-L15) · [Before (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/116.js#L8-L40)

```diff
-     var rx = Ox(1857),
-       Kx = Ox(64),
-       hx = Ox(1360),
-       cx = Ox(1289),
-       Jx = Ox(1281),
-       tx = Ox(2479),
-       Sx = Ox(1844),
-       Dx = Ox(1636),
-       ox = Ox(1273),
-       ix = Ox(17),
-       Xx = Ox(1778),
-       Ix = Ox(1641),
-       jx = Ox(3897),
-       Nx = Ox(1872),
-       Ax = Ox(1484);
-     const fx = [{
- ... (17 more removed lines; see GitHub link above)
+     var Be, fe = Pe(6021),
+       Ee = Pe(4887),
+       Ne = Pe(5662);
+     const Qe = fe.Howler;
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L44-L47` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/116.js#L119-L136) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/116.js#L44-L47)

```diff
-         t: xx
-       } = (0, hx.D)(), Hx = (0, Sx.useNavigatePreserveSearch)(), Ox = (0, rx.x)(), {
-         isUserContextUpdating: ax
-       } = (0, cx.b)(), Px = (0, tx.c)("studio"), zx = (0, Jx.i)(), Wx = (Yx = Ox.pathname).startsWith(Nx.s) ? null : Yx.startsWith(Tx.docs) ? "docs" : Yx.startsWith(Tx.leaderboard) ? "leaderboard" : "myGames";
+         ctx: ee,
+         masterGain: Me
+       } = Qe;
+       return ee && Me ? {
+         ctx: ee,
+         destination: Me,
+         holdAwake: ee => {
+           var Me, Pe;
+           (Re += ee ? 1 : -1, ee) ? null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe): null === (Pe = Qe._autoSuspend) || void 0 === Pe || Pe.call(Qe)
+         },
+         wake: () => {
+           var Me;
+           "running" !== ee.state && (null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe), ee.resume().catch((() => {})))
+         }
+       } : null
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L49-L112` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/116.js#L138) · [Before (L49-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/116.js#L49-L112)

```diff
-       const Fx = function(xx) {
-         if (!xx.startsWith(Nx.s)) return {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         };
-         const Hx = (0, Sx.getPreviousLocation)();
-         return {
-           title: "general:back",
-           icon: "arrow-left",
-           to: null !== Hx && Hx.startsWith(Tx.myGames) ? -1 : Tx.myGames
-         }
-       }(Ox.pathname);
-       return (0, Kx.useEffect)((() => {
-         ix.b.set({
-           gameState: "studio",
- ... (48 more removed lines; see GitHub link above)
+       (Qe.volume(), Qe.ctx && Qe.autoUnlock) && (null === (ee = Qe._unlockAudio) || void 0 === ee || ee.call(Qe))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/117.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/117.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41)

#### 1. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/117.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [117];
+ export const ids = [116, 117];
```

#### 2. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/117.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/117.js#L4-L6)

```diff
-   6084: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => ix
+   38862: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       countDecodesAs: () => Ke,
+       decodedAudio: () => ke
```

#### 3. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L8-L16` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/117.js#L9-L31) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/117.js#L8-L16)

```diff
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(1641),
-       cx = Ox(1636),
-       Jx = Ox(5085),
-       tx = Ox(142),
-       Sx = Ox(5132),
-       Dx = Ox(5116),
-       ox = Ox(1484);
+     var Be = Pe(4240),
+       fe = Pe(6016);
+     const Ee = fe.Howler,
+       Ne = new Map;
+     let Qe = 0;
+     const Fe = {
+         song: 0,
+         sound: 0
+       },
+       ge = new WeakMap,
+       Ue = new WeakSet;
+ 
+     function Ke(ee, Me) {
+       return ge.set(ee, Me), ee
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L19-L20` → after: `L34-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L34-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/117.js#L34-L193) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/117.js#L19-L20)

```diff
-       let {
-         game: Hx
+       if (Ue.has(ee)) return;
+       Ue.add(ee);
+       const Me = 1 === ee.decodeAudioData.length,
+         Pe = ee.decodeAudioData.bind(ee);
+       ee.decodeAudioData = (ee, Be, fe) => {
+         const Ue = ee => {
+           const Me = Ee._howls.filter((ee => "loaded" !== ee._state));
+           try {
+             null === Be || void 0 === Be || Be(ee)
+           } finally {
+             const Pe = Me.find((ee => "loaded" === ee._state));
+             void 0 !== Pe && "string" === typeof Pe._src && function(ee, Me, Pe) {
+               var Be;
+               Qe += Pe - (null !== (Be = Ne.get(Me)) && void 0 !== Be ? Be : 0), Ne.set(Me, Pe);
+               const fe = ge.get(ee);
+               void 0 !== fe && Fe[fe]++
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/117.js` (Changed code · before: `L22-L304` → after: `L195-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-eaff12dca693426c82f73addff4de1d45ddbce34803ddba03d6d28b20d2bca41) · [After (L195-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/117.js#L195-L214) · [Before (L22-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/117.js#L22-L304)

```diff
-       const Ox = (0, tx.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         rx = (0, Sx.f)(Hx, Ox),
-         ix = (0, Jx.e)(rx),
-         Xx = void 0 !== ix.blurhash;
-       return (0, ox.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [ix.isLoading && !Xx && (0, ox.jsx)(cx.c, {
-           loaderType: "Secondary"
-         }), !ix.failed && (null !== ix.src || Xx) && (0, ox.jsx)("div", {
-           className: Kx()("SchematicImage", Dx.h, {
-             SchematicImageFadeIn: ix.fadeIn && !Xx
-           }),
-           style: (0, Dx.g)(ix),
-           children: (0, ox.jsx)(Dx.c, {
-             image: ix
-           })
- ... (267 more removed lines; see GitHub link above)
+       return ee && Me ? {
+         ctx: ee,
+         destination: Me,
+         holdAwake: ee => {
+           var Me, Pe;
+           (Re += ee ? 1 : -1, ee) ? null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe): null === (Pe = Qe._autoSuspend) || void 0 === Pe || Pe.call(Qe)
+         },
+         wake: () => {
+           var Me;
+           "running" !== ee.state && (null === (Me = Qe._autoResume) || void 0 === Me || Me.call(Qe), ee.resume().catch((() => {})))
+         }
+       } : null
+     }
+ 
+     function Se() {
+       var ee;
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/118.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/118.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29)

#### 1. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L2)

```diff
- export const ids = [118];
+ export const ids = [116, 117, 118];
```

#### 2. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L4-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L4-L85) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L4)

```diff
-   6084: (xx, Hx, Ox) => {
+   38862: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       countDecodesAs: () => Ke,
+       decodedAudio: () => ke
+     });
+     var Be = Pe(4240),
+       fe = Pe(6016);
+     const Ee = fe.Howler,
+       Ne = new Map;
+     let Qe = 0;
+     const Fe = {
+         song: 0,
+         sound: 0
+       },
+       ge = new WeakMap,
+       Ue = new WeakSet;
+ ... (66 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L7-L16` → after: `L88-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L88-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L88-L132) · [Before (L7-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L7-L16)

```diff
-     });
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(1641),
-       cx = Ox(1636),
-       Jx = Ox(5085),
-       tx = Ox(142),
-       Sx = Ox(5132),
-       Dx = Ox(5116),
-       ox = Ox(1484);
+     })
+   },
+   6016: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       Howl: () => fe.Howl,
+       Howler: () => fe.Howler,
+       musicOutput: () => Ze,
+       readyAudioContext: () => Se,
+       whenAudioOutput: () => me
+     });
+     var Be, fe = Pe(6021),
+       Ee = Pe(4887),
+       Ne = Pe(5662);
+     const Qe = fe.Howler;
+ 
+     function Fe() {
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L20` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L231-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L231-L235) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L20)

```diff
-         game: Hx
+         afterJoin: Pe,
+         joining: Be,
+         idle: fe,
+         fetchFile: Ee,
+         Le: Ne = () => !1
```

#### 5. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L22-L43` → after: `L237-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L237-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L237-L334) · [Before (L22-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L22-L43)

```diff
-       const Ox = (0, tx.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         rx = (0, Sx.f)(Hx, Ox),
-         ix = (0, Jx.e)(rx),
-         Xx = void 0 !== ix.blurhash;
-       return (0, ox.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [ix.isLoading && !Xx && (0, ox.jsx)(cx.c, {
-           loaderType: "Secondary"
-         }), !ix.failed && (null !== ix.src || Xx) && (0, ox.jsx)("div", {
-           className: Kx()("SchematicImage", Dx.h, {
-             SchematicImageFadeIn: ix.fadeIn && !Xx
-           }),
-           style: (0, Dx.g)(ix),
-           children: (0, ox.jsx)(Dx.c, {
-             image: ix
-           })
- ... (6 more removed lines; see GitHub link above)
+       const Qe = Me => {
+         Me >= ee.length || Ne() || Pe((() => {
+           fe((() => {
+             Ne() || (Be() ? Qe(Me) : Ee(ee[Me]).catch((() => {})).finally((() => {
+               Qe(Me + 1)
+             })))
+           }))
+         }))
+       };
+       Qe(0)
+     }
+     Pe.d(Me, {
+       c: () => Be
+     })
+   },
+   38883: (ee, Me, Pe) => {
+ ... (82 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L45-L95` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L336-L342) · [Before (L45-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L45-L95)

```diff
-     }
-   },
-   7836: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => px
-     });
-     Ox(6077);
-     var rx = Ox(64),
-       Kx = Ox(1271),
-       hx = Ox.n(Kx),
-       cx = Ox(390),
-       Jx = Ox(1243),
-       tx = Ox(1399),
-       Sx = Ox(1230),
-       Dx = Ox(1360),
-       ox = Ox(1824),
- ... (35 more removed lines; see GitHub link above)
+   },
+   38875: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne,
+       f: () => fe,
+       j: () => Be
+     });
```

#### 7. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L98-L113` → after: `L345-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L345-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L345-L397) · [Before (L98-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L98-L113)

```diff
-       let {
-         position: Hx
-       } = xx;
-       const Ox = Yx.d[Hx];
-       return (0, ux.jsxs)("td", {
-         className: hx()("StudioLeaderboardPosition", {
-           StudioLeaderboardTopPosition: void 0 !== Ox,
-           [`StudioLeaderboardTopPosition${Hx}`]: void 0 !== Ox
-         }),
-         children: [void 0 !== Ox && (0, ux.jsx)("img", {
-           className: "StudioLeaderboardPositionItem",
-           src: Ox,
-           alt: ""
-         }), Hx]
-       })
-     }
+       return ee.replace(/[_\-\s]*\d+$/, "") || ee
+     }
+ 
+     function fe(ee, Me, Pe) {
+       return Pe <= 0 ? 0 : ee * Pe / Math.max(Me, Pe)
+     }
+ 
+     function Ee(ee, Me) {
+       const Pe = ee.getDurationMs();
+       return Pe > 0 ? ee.loudness * Math.max(0, 1 - (Me - ee.startMs) / Pe) : 0
+     }
+     class Ne {
+       constructor() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
+           Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
+         this.maxVoices = ee, this.maxPerGroup = Me, this.voices = []
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L116-L118` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L400-L404) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L116-L118)

```diff
-       let {
-         discoverability: Hx
-       } = xx;
+       return Math.min(2e4, ee.sampleRate / 2)
+     }
+ 
+     function Oe(ee) {
+       if (de = ee, ee === ke) return;
```

#### 9. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L120-L146` → after: `L406-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L406-L423) · [Before (L120-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L120-L146)

```diff
-         playsPerDay: Ox,
-         avgPlaytimeMinutes: Kx,
-         retention: hx
-       } = null === Hx ? sx : (0, ix.l)(Hx);
-       return (0, ux.jsxs)(rx.Fragment, {
-         children: [(0, ux.jsx)("td", {
-           children: null !== Ox ? (0, ix.d)(Ox) : "-"
-         }), (0, ux.jsx)("td", {
-           children: null !== Kx ? (0, ix.h)(Kx) : "-"
-         }), (0, ux.jsx)("td", {
-           children: null !== hx ? (0, ix.i)(hx) : "-"
-         })]
-       })
-     }
- 
-     function ex(xx) {
- ... (11 more removed lines; see GitHub link above)
+         ctx: Me,
+         masterGain: Pe
+       } = fe.Howler;
+       if (!Me || !Pe) return ke = !1, void((0, Be.o)("audio") && (0, Be.j)("audio", `water: no audio output yet, not muffled (${ee?"under":"out"})`));
+       ke = ee, null !== ie && (clearTimeout(ie), ie = null), Ue && Ue.context === Me && Ke || (Ue = Me.createBiquadFilter(), Ue.type = "lowpass", Ue.Q.value = Ne, Ke = !1);
+       const Oe = Ue.frequency,
+         Re = Me.currentTime;
+       if (Oe.cancelScheduledValues(Re), ee) return Ke ? Oe.setValueAtTime(Oe.value, Re) : (Oe.setValueAtTime(me(Me), Re), Ue.connect(Me.destination), Pe.connect(Ue), Ze(Pe, Me.destination), Ke = !0, (0, Be.o)("audio") && (0, Be.j)("audio", `water: low-pass in the graph (context $ … [truncated]
+       Oe.setValueAtTime(Oe.value, Re), Oe.exponentialRampToValueAtTime(me(Me), Re + Fe), ie = setTimeout(ue, 1e3 * Fe + ge)
+     }
+ 
+     function Re() {
+       de = !1, ke = !1, null !== ie && (clearTimeout(ie), ie = null), ue()
+     }
+ 
+     function ue() {
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/118.js` (Changed code · before: `L148-L485` → after: `L425-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-19660abfe2b7541efd5de050e4a7cb3af4dfccb740cd11aad4f156092ec8fd29) · [After (L425-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/118.js#L425-L535) · [Before (L148-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/118.js#L148-L485)

```diff
-         t: Ox
-       } = (0, Dx.D)(), Kx = (0, ax.useNavigatePreserveSearch)(), {
-         userContext: hx,
-         isUserContextUpdating: Yx
-       } = (0, Xx.b)(), sx = (0, zx.m)(), [px, Ex] = (0, Px.m)(), Rx = (Ux = px.get(bx), dx.some((xx => xx.scope === Ux)) ? Ux : Qx);
-       var Ux;
-       const qx = function(xx) {
-           return cx.T.includes(xx) ? xx : null
-         }(px.get(Mx)),
-         Lx = (0, Px.h)(px.get(Px.d)),
-         [Vx, wx] = (0, rx.useState)(null),
-         [Bx, Zx] = (0, rx.useState)(!1);
- 
-       function gx(xx) {
-         Ex((Hx => {
-           (0, Px.i)(Hx, bx, xx.scope === Qx ? null : xx.scope), (0, Px.i)(Hx, Mx, xx.category), (0, Px.k)(Hx, xx.page)
- ... (322 more removed lines; see GitHub link above)
+         masterGain: ee
+       } = fe.Howler, Me = Ue.context;
+       ee && ee.context === Me && (ee.connect(Me.destination), Ze(ee, Ue)), Ue.disconnect(), (0, Be.o)("audio") && (0, Be.j)("audio", "water: low-pass out of the graph")
+     }
+ 
+     function Ze(ee, Me) {
+       try {
+         ee.disconnect(Me)
+       } catch {}
+     }(0, fe.whenAudioOutput)((function() {
+       de && Oe(!0)
+     }))
+   },
+   38921: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ee,
+ ... (95 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L86` → after: `L5-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L5-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L5-L155) · [Before (L4-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L4-L86)

```diff
-   6084: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => ix
-     });
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(1641),
-       cx = Ox(1636),
-       Jx = Ox(5085),
-       tx = Ox(142),
-       Sx = Ox(5132),
-       Dx = Ox(5116),
-       ox = Ox(1484);
- 
-     function ix(xx) {
-       let {
- ... (67 more removed lines; see GitHub link above)
+   6021: (ee, Me, Pe) => {
+     var Be;
+     ! function() {
+       var fe = function() {
+         this.init()
+       };
+       fe.prototype = {
+         init: function() {
+           var ee = this || Ee;
+           return ee._counter = 1e3, ee._html5AudioPool = [], ee.html5PoolSize = 10, ee._codecs = {}, ee._howls = [], ee._muted = !1, ee._volume = 1, ee._canPlayEvent = "canplaythrough", ee._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, e … [truncated]
+         },
+         volume: function(ee) {
+           var Me = this || Ee;
+           if (ee = parseFloat(ee), Me.ctx || ie(), "undefined" !== typeof ee && ee >= 0 && ee <= 1) {
+             if (Me._volume = ee, Me._muted) return Me;
+             Me.usingWebAudio && Me.masterGain.gain.setValueAtTime(ee, Ee.ctx.currentTime);
+ ... (135 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L88-L111` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L157-L163) · [Before (L88-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L88-L111)

```diff
-           Wx(null), Fx(null), Kx(Hx), ux.current = Hx,
-             function(xx, Hx) {
-               const rx = xx.modelOverrides;
-               rx && Promise.all([Ox.e(238), Ox.e(237)]).then((() => Ox(36153))).then((Ox => {
-                 let {
-                   packDisplayName: Kx,
-                   refusedPackModels: hx,
-                   packModelSummary: cx
-                 } = Ox;
-                 const Jx = Kx(xx.metaData);
-                 Hx(cx(Jx, hx(Jx, rx, !1)))
-               })).catch((xx => {
-                 console.error("Checking the texture pack's models failed:", xx)
-               }))
-             }(Hx, (xx => {
-               ux.current === Hx && Fx(xx)
- ... (8 more removed lines; see GitHub link above)
+         },
+         _autoResume: function() {
+           var ee = this;
+           if (ee.ctx && "undefined" !== typeof ee.ctx.resume && Ee.usingWebAudio) return "running" === ee.state && "interrupted" !== ee.ctx.state && ee._suspendTimer ? (clearTimeout(ee._suspendTimer), ee._suspendTimer = null) : "suspended" === ee.state || "running" === ee.state & … [truncated]
+             ee.state = "running";
+             for (var Me = 0; Me < ee._howls.length; Me++) ee._howls[Me]._emit("resume")
+           })), ee._suspendTimer && (clearTimeout(ee._suspendTimer), ee._suspendTimer = null)) : "suspending" === ee.state && (ee._resumeAfterSuspend = !0), ee
```

#### 3. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L113-L180` → after: `L165-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L165-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L165-L228) · [Before (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L113-L180)

```diff
-       }
-       const {
-         getRootProps: Gx,
-         getInputProps: bx,
-         isDragActive: Mx,
-         open: Qx
-       } = (0, cx.b)({
-         onDrop: dx,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Nx
-       });
-       return (0, jx.jsxs)("div", {
-         className: "CustomTexturePackContainer",
-         children: [(0, jx.jsxs)("div", {
- ... (52 more removed lines; see GitHub link above)
+       };
+       var Ee = new fe,
+         Ne = function(ee) {
+           ee.src && 0 !== ee.src.length ? this.init(ee) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       Ne.prototype = {
+         init: function(ee) {
+           var Me = this;
+           return Ee.ctx || ie(), Me._autoplay = ee.autoplay || !1, Me._format = "string" !== typeof ee.format ? ee.format : [ee.format], Me._html5 = ee.html5 || !1, Me._muted = ee.mute || !1, Me._loop = ee.loop || !1, Me._pool = ee.pool || 5, Me._preload = "boolean" !== typeof ee … [truncated]
+             method: ee.xhr && ee.xhr.method ? ee.xhr.method : "GET",
+             headers: ee.xhr && ee.xhr.headers ? ee.xhr.headers : null,
+             withCredentials: !(!ee.xhr || !ee.xhr.withCredentials) && ee.xhr.withCredentials
+           }, Me._duration = 0, Me._state = "unloaded", Me._sounds = [], Me._endTimers = {}, Me._queue = [], Me._playLock = !1, Me._onend = ee.onend ? [{
+             PK: ee.onend
+           }] : [], Me._onfade = ee.onfade ? [{
+             PK: ee.onfade
+ ... (48 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L182-L222` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L230-L231) · [Before (L182-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L182-L222)

```diff
-           })]
-         })]
-       })
-     }
-   },
-   6252: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Dx,
-       g: () => Sx
-     });
-     var rx = Ox(64),
-       Kx = Ox(1778),
-       hx = Ox(1360),
-       cx = Ox(99),
-       Jx = Ox(4637),
-       tx = Ox(1484);
- ... (25 more removed lines; see GitHub link above)
+             if (Me) return ee._src = Me, ee._state = "loading", "https:" === window.location.protocol && "http:" === Me.slice(0, 5) && (ee._html5 = !0, ee._webAudio = !1), new Qe(ee), ee._webAudio && ge(ee), ee;
+             ee._emit("loaderror", null, "No codec support for selected audio sources.")
```

#### 5. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L224-L447` → after: `L233-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L233-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L233-L266) · [Before (L224-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L224-L447)

```diff
-         }), Sx() && (0, tx.jsx)(Kx.g, {
-           disabled: Hx,
-           onClick: Ox,
-           children: Dx("general:chooseFolder")
-         }), (0, tx.jsx)(Kx.g, {
-           disabled: Hx,
-           onClick: () => {
-             (0, Jx.h)(ox.current)
-           },
-           children: Dx("general:chooseZip")
-         })]
-       })
-     }
-   },
-   6192: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
- ... (208 more removed lines; see GitHub link above)
+         },
+         play: function(ee, Me) {
+           var Pe = this,
+             Be = null;
+           if ("number" === typeof ee) Be = ee, ee = null;
+           else {
+             if ("string" === typeof ee && "loaded" === Pe._state && !Pe._sprite[ee]) return null;
+             if ("undefined" === typeof ee && (ee = "__default", !Pe._playLock)) {
+               for (var fe = 0, Ne = 0; Ne < Pe._sounds.length; Ne++) Pe._sounds[Ne].rK && !Pe._sounds[Ne]._ended && (fe++, Be = Pe._sounds[Ne]._id);
+               1 === fe ? ee = null : Be = null
+             }
+           }
+           var Qe = Be ? Pe._soundById(Be) : Pe._inactiveSound();
+           if (!Qe) return null;
+           if (Be && !ee && (ee = Qe._sprite || "__default"), "loaded" !== Pe._state) {
+             Qe._sprite = ee, Qe._ended = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L449-L483` → after: `L268-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L268-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L268-L305) · [Before (L449-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L449-L483)

```diff
-         return Hx.addEventListener("touchstart", Kx, !0), Hx.addEventListener("touchend", Kx, !0), Hx.addEventListener("touchcancel", Kx, !0), window.addEventListener("blur", hx), document.addEventListener("mousedown", cx, !0), () => {
-           Hx.removeEventListener("touchstart", Kx, !0), Hx.removeEventListener("touchend", Kx, !0), Hx.removeEventListener("touchcancel", Kx, !0), window.removeEventListener("blur", hx), document.removeEventListener("mousedown", cx, !0), document.removeEventListener("mousemove",  … [truncated]
-         }
-       }), []);
-       const Mx = (0, rx.useRef)(!1);
-       return (0, ix.i)(Yx, {
-         adjust: xx => {
-           if (zx) return;
-           const rx = null !== Px && void 0 !== Px ? Px : Math.max(cx, Math.round((hx - Ox) / 20 / cx) * cx),
-             Kx = ux(Hx + xx * rx * (Sx ? -1 : 1));
-           Kx !== Hx && (null === Tx || void 0 === Tx || Tx(), Jx(Kx), null === ax || void 0 === ax || ax())
-         },
-         setFraction: xx => {
-           if (zx) return;
-           const rx = ux(Ox + (Sx ? 1 - xx : xx) * (hx - Ox));
-           rx !== Hx && (Mx.current || (Mx.current = !0, null === Tx || void 0 === Tx || Tx()), Jx(rx))
- ... (19 more removed lines; see GitHub link above)
+           if (!(ge >= ie)) {
+             var me = Qe._node;
+             if (Pe._webAudio) {
+               var Oe = function() {
+                 Pe._playLock = !1, de(), Pe._refreshBuffer(Qe);
+                 var ee = Qe._muted || Pe._muted ? 0 : Qe._volume;
+                 me.gain.setValueAtTime(ee, Ee.ctx.currentTime), Qe._playStart = Ee.ctx.currentTime, "undefined" === typeof me.bufferSource.start ? Qe._loop ? me.bufferSource.noteGrainOn(0, ge, 86400) : me.bufferSource.noteGrainOn(0, ge, Ue) : Qe._loop ? me.bufferSource.start(0, g … [truncated]
+                   Pe._emit("play", Qe._id), Pe._loadQueue()
+                 }), 0)
+               };
+               "running" === Ee.state && "interrupted" !== Ee.ctx.state ? Oe() : (Pe._playLock = !0, Pe.once("resume", Oe), Pe._clearTimer(Qe._id))
+             } else {
+               var Re = function() {
+                 me.currentTime = ge, me.muted = Qe._muted || Pe._muted || Ee._muted || me.muted, me.volume = Qe._volume * Ee.volume(), me.playbackRate = Qe._rate;
+                 try {
+                   var Be = me.play();
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L485-L497` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L307) · [Before (L485-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L485-L497)

```diff
-             Jx(ux(xx))
-           },
-           orientation: tx,
-           reverse: Sx,
-           tooltip: ox,
-           labels: Ix,
-           handleLabel: jx,
-           format: fx,
-           onChangeStart: () => {
-             null === Tx || void 0 === Tx || Tx(), null === Dx || void 0 === Dx || Dx(!0)
-           },
-           onChangeComplete: () => {
-             bx.current()
+             return Qe._id
```

#### 8. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L499-L588` → after: `L309-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L309-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L309-L356) · [Before (L499-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L499-L588)

```diff
-         })
-       })
-     }
-     async function Tx() {
-       const xx = Dx.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await xx.getResult() && (0, ox.reloadBloxd)()
-     }
- 
-     function ax(xx) {
- ... (74 more removed lines; see GitHub link above)
+           Pe._ended(Qe)
+         },
+         pause: function(ee) {
+           var Me = this;
+           if ("loaded" !== Me._state || Me._playLock) return Me._queue.push({
+             event: "pause",
+             action: function() {
+               Me.pause(ee)
+             }
+           }), Me;
+           for (var Pe = Me._getSoundIds(ee), Be = 0; Be < Pe.length; Be++) {
+             Me._clearTimer(Pe[Be]);
+             var fe = Me._soundById(Pe[Be]);
+             if (fe && !fe.rK && (fe._seek = Me.seek(Pe[Be]), fe._rateSeek = 0, fe.rK = !0, Me._stopFade(Pe[Be]), fe._node))
+               if (Me._webAudio) {
+                 if (!fe._node.bufferSource) continue;
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L590` → after: `L358-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L358-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L358-L632) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L590)

```diff
-           Nx(xx, !1)
+           for (var Be = Pe._getSoundIds(Me), fe = 0; fe < Be.length; fe++) {
+             var Ne = Pe._soundById(Be[fe]);
+             Ne && (Ne._muted = ee, Ne._interval && Pe._stopFade(Ne._id), Pe._webAudio && Ne._node ? Ne._node.gain.setValueAtTime(ee ? 0 : Ne._volume, Ee.ctx.currentTime) : Ne._node && (Ne._node.muted = !!Ee._muted || ee), Pe._emit("mute", Ne._id))
+           }
+           return Pe
+         },
+         volume: function() {
+           var ee, Me, Pe, Be = this,
+             fe = arguments;
+           if (0 === fe.length) return Be._volume;
+           if (1 === fe.length || 2 === fe.length && "undefined" === typeof fe[1] ? Be._getSoundIds().indexOf(fe[0]) >= 0 ? Me = parseInt(fe[0], 10) : ee = parseFloat(fe[0]) : fe.length >= 2 && (ee = parseFloat(fe[0]), Me = parseInt(fe[1], 10)), !("undefined" !== typeof ee && ee > … [truncated]
+           if ("loaded" !== Be._state || Be._playLock) return Be._queue.push({
+             event: "volume",
+             action: function() {
+               Be.volume.apply(Be, fe)
+             }
+ ... (259 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L592-L647` → after: `L634-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L634-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L634-L688) · [Before (L592-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L592-L647)

```diff
-       }(0, hx.useEffect)((() => {
-         tx.current = Sx.c.getId()
-       }), []);
-       const Tx = rx.c,
-         ax = [Tx, ...Object.values(Kx.p).filter((xx => xx !== Tx))];
-       return (0, jx.jsx)(jx.Fragment, {
-         children: (0, jx.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, jx.jsx)("div", {
-             className: "TexturePackList",
-             children: ax.map((xx => (0, jx.jsx)(Ax, {
-               id: xx,
-               isSelected: xx === Sx.c.getId(),
-               setSelected: fx
-             }, xx)))
-           }), Sx.c.getId() === Kx.p.CUSTOM && (0, jx.jsx)(ix.d, {
- ... (40 more removed lines; see GitHub link above)
+       };
+       var Qe = function(ee) {
+         this._parent = ee, this.init()
+       };
+       Qe.prototype = {
+         init: function() {
+           var ee = this,
+             Me = ee._parent;
+           return ee._muted = Me._muted, ee._loop = Me._loop, ee._volume = Me._volume, ee._rate = Me._rate, ee._seek = 0, ee.rK = !0, ee._ended = !0, ee._sprite = "__default", ee._id = ++Ee._counter, Me._sounds.push(ee), ee.create(), ee
+         },
+         create: function() {
+           var ee = this,
+             Me = ee._parent,
+             Pe = Ee._muted || ee._muted || ee._parent._muted ? 0 : ee._volume;
+           return Me._webAudio ? (ee._node = "undefined" === typeof Ee.ctx.createGain ? Ee.ctx.createGainNode() : Ee.ctx.createGain(), ee._node.gain.setValueAtTime(Pe, Ee.ctx.currentTime), ee._node.paused = !0, ee._node.connect(Ee.masterGain)) : Ee.noAudio || (ee._node = Ee._obtai … [truncated]
+         },
+ ... (39 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L649-L740` → after: `L690-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L690-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L690-L700) · [Before (L649-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L649-L740)

```diff
-         }), Dx && (0, jx.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, jx.jsx)(tx.c, {})
-         }), !Dx && ix && (0, jx.jsx)("div", {
-           className: "TexturePackName",
-           children: ix
-         }), !Dx && Ix && (0, jx.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: Ix
-         })]
-       })
-     }
-   },
-   6236: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Jx,
- ... (76 more removed lines; see GitHub link above)
+         },
+         Ue = function(ee) {
+           try {
+             ee.send()
+           } catch (Me) {
+             ee.onerror()
+           }
+         },
+         Ke = function(ee, Me) {
+           var Pe = function() {
+               Me._emit("loaderror", null, "Decoding audio data failed.")
```

#### 12. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L742-L743` → after: `L702-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L702-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L702-L717) · [Before (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L742-L743)

```diff
-             endDrag: () => {
-               Ox.current.endDrag()
+             Be = function(ee) {
+               ee && Me._sounds.length > 0 ? (Fe[Me._src] = ee, ke(Me, ee)) : Pe()
+             };
+           "undefined" !== typeof Promise && 1 === Ee.ctx.decodeAudioData.length ? Ee.ctx.decodeAudioData(ee).then(Be).catch(Pe) : Ee.ctx.decodeAudioData(ee, Be, Pe)
+         },
+         ke = function(ee, Me) {
+           Me && !ee._duration && (ee._duration = Me.duration), 0 === Object.keys(ee._sprite).length && (ee._sprite = {
+             __default: [0, 1e3 * ee._duration]
+           }), "loaded" !== ee._state && (ee._state = "loaded", ee._emit("load"), ee._loadQueue())
+         },
+         ie = function() {
+           if (Ee.usingWebAudio) {
+             try {
+               "undefined" !== typeof AudioContext ? Ee.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Ee.ctx = new webkitAudioContext : Ee.usingWebAudio = !1
+             } catch (fe) {
+               Ee.usingWebAudio = !1
```

#### 13. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L745-L839` → after: `L719-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L719-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L719-L725) · [Before (L745-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L745-L839)

```diff
-           })
-         }), [xx])
-       }
-   },
-   6239: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => rx.j,
-       i: () => Kx,
-       j: () => rx.m
-     });
-     var rx = Ox(6243);
-     const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
-       strict: xx,
-       program: Hx
-     })))))
-   },
- ... (79 more removed lines; see GitHub link above)
+             Ee.ctx || (Ee.usingWebAudio = !1);
+             var ee = /iP(hone|od|ad)/.test(Ee._navigator && Ee._navigator.platform),
+               Me = Ee._navigator && Ee._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
+               Pe = Me ? parseInt(Me[1], 10) : null;
+             if (ee && Pe && Pe < 9) {
+               var Be = /safari/.test(Ee._navigator && Ee._navigator.userAgent.toLowerCase());
+               Ee._navigator && !Be && (Ee.usingWebAudio = !1)
```

#### 14. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L841-L845` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L727) · [Before (L841-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L841-L845)

```diff
-             of xx) {
-             const xx = Xx(Ox);
-             if (null !== xx) return xx;
-             if (Hx.has(Ox)) return `The pack has two files at ${Ox}.`;
-             Hx.add(Ox)
+             Ee.usingWebAudio && (Ee.masterGain = "undefined" === typeof Ee.ctx.createGain ? Ee.ctx.createGainNode() : Ee.ctx.createGain(), Ee.masterGain.gain.setValueAtTime(Ee._muted ? 0 : Ee._volume, Ee.ctx.currentTime), Ee.masterGain.connect(Ee.ctx.destination)), Ee._setup()
```

#### 15. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L847-L865` → after: `L729-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L729-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L729-L733) · [Before (L847-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L847-L865)

```diff
-           return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
-         }(Hx) ?? Hx
-     }
- 
-     function Dx(xx) {
-       const Hx = {};
-       for (const Ox of xx) Hx[Ox.path] = Ox.source;
-       return Hx
-     }
- 
-     function ox(xx, Hx) {
-       return xx < Hx ? -1 : xx > Hx ? 1 : 0
-     }
- 
-     function ix(xx) {
-       const Hx = new TextEncoder;
- ... (3 more removed lines; see GitHub link above)
+         };
+       void 0 === (Be = function() {
+         return {
+           Howler: Ee,
+           Howl: Ne
```

#### 16. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L867-L938` → after: `L735-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L735-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L735-L782) · [Before (L867-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L867-L938)

```diff
-         of xx) Ox += Hx.encode(rx).byteLength;
-       return Ox
-     }
- 
-     function Xx(xx) {
-       if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
-       if (xx.length > tx) return `A file path is over ${tx} characters.`;
-       if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
-       return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
-     }
-     const Ix = /^(.*)\[rot\[([1-4])$/;
- 
-     function jx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const rx = new Map;
-       Hx.forEach(((xx, Hx) => {
- ... (56 more removed lines; see GitHub link above)
+       }.apply(Me, [])) || (ee.exports = Be), Me.Howler = Ee, Me.Howl = Ne, "undefined" !== typeof Pe.g ? (Pe.g.HowlerGlobal = fe, Pe.g.Howler = Ee, Pe.g.Howl = Ne, Pe.g.Sound = Qe) : "undefined" !== typeof window && (window.HowlerGlobal = fe, window.Howler = Ee, window.Howl = Ne, … [truncated]
+     }(),
+     function() {
+       var ee;
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ee) {
+         var Me = this;
+         if (!Me.ctx || !Me.ctx.listener) return Me;
+         for (var Pe = Me._howls.length - 1; Pe >= 0; Pe--) Me._howls[Pe].stereo(ee);
+         return Me
+       }, HowlerGlobal.prototype.pos = function(ee, Me, Pe) {
+         var Be = this;
+         return Be.ctx && Be.ctx.listener ? (Me = "number" !== typeof Me ? Be._pos[1] : Me, Pe = "number" !== typeof Pe ? Be._pos[2] : Pe, "number" !== typeof ee ? Be._pos : (Be._pos = [ee, Me, Pe], "undefined" !== typeof Be.ctx.listener.positionX ? (Be.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(ee, Me, Pe, Be, fe, Ee) {
+         var Ne = this;
+         if (!Ne.ctx || !Ne.ctx.listener) return Ne;
+         var Qe = Ne._orientation;
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L940-L971` → after: `L784-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L784-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L784-L809) · [Before (L940-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L940-L971)

```diff
-         const Ox = Sx.get(jx),
-           Kx = xx?.root ?? Ix;
-         if (Ox !== Kx && Xx.set(Kx, {
-             name: Kx,
-             texture: Ox,
-             kind: "frame"
-           }), xx) {
-           const Hx = hx.get(xx.root);
-           ox[jx] = {
-             id: Hx,
-             rotation: xx.rotation
-           }, ix.set(Ox, Hx), Xx.set(Ix, {
-             name: Ix,
-             texture: Ox,
-             kind: "rotation"
-           })
- ... (16 more removed lines; see GitHub link above)
+         for (var Ee = Be._getSoundIds(Pe), Ne = 0; Ne < Ee.length; Ne++) {
+           var Qe = Be._soundById(Ee[Ne]);
+           if (Qe) {
+             if ("number" !== typeof ee) return Qe._stereo;
+             Qe._stereo = ee, Qe._pos = [ee, 0, 0], Qe._node && (Qe._pannerAttr.panningModel = "equalpower", Qe._panner && Qe._panner.pan || Me(Qe, fe), "spatial" === fe ? "undefined" !== typeof Qe._panner.positionX ? (Qe._panner.positionX.setValueAtTime(ee, Howler.ctx.currentTime … [truncated]
+           }
+         }
+         return Be
+       }, Howl.prototype.pos = function(ee, Pe, Be, fe) {
+         var Ee = this;
+         if (!Ee._webAudio) return Ee;
+         if ("loaded" !== Ee._state) return Ee._queue.push({
+           event: "pos",
+           action: function() {
+             Ee.pos(ee, Pe, Be, fe)
+           }
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L973-L975` → after: `L811-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L811-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L811-L891) · [Before (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L973-L975)

```diff
-         })),
-         aliases: [...Xx.values()],
-         layers: ox
+         }
+         return Ee
+       }, Howl.prototype.orientation = function(ee, Pe, Be, fe) {
+         var Ee = this;
+         if (!Ee._webAudio) return Ee;
+         if ("loaded" !== Ee._state) return Ee._queue.push({
+           event: "orientation",
+           action: function() {
+             Ee.orientation(ee, Pe, Be, fe)
+           }
+         }), Ee;
+         if (Pe = "number" !== typeof Pe ? Ee._orientation[1] : Pe, Be = "number" !== typeof Be ? Ee._orientation[2] : Be, "undefined" === typeof fe) {
+           if ("number" !== typeof ee) return Ee._orientation;
+           Ee._orientation = [ee, Pe, Be]
+         }
+         for (var Ne = Ee._getSoundIds(fe), Qe = 0; Qe < Ne.length; Qe++) {
+ ... (65 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L977` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/119.js#L893) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/119.js#L977)

```diff
-     }
+     }()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L254` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L4) · [Before (L4-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L4-L254)

```diff
-   7812: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => fx
-     });
-     var rx = Ox(64),
-       Kx = Ox(1778),
-       hx = Ox(1824),
-       cx = Ox(5068),
-       Jx = Ox(1289),
-       tx = Ox(1636),
-       Sx = Ox(1672),
-       Dx = Ox(1641),
-       ox = Ox(1271),
-       ix = Ox.n(ox),
-       Xx = Ox(7809),
-       Ix = Ox(1484);
- ... (235 more removed lines; see GitHub link above)
+   6034: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L258-L369` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L8-L35) · [Before (L258-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L258-L369)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1857),
-       hx = Ox(1271),
-       cx = Ox.n(hx),
-       Jx = Ox(1243),
-       tx = Ox(1399),
-       Sx = Ox(1235),
-       Dx = Ox(409),
-       ox = Ox(1881),
-       ix = Ox(1230),
-       Xx = Ox(1360),
-       Ix = Ox(1289),
-       jx = Ox(390),
-       Nx = Ox(1824),
-       Ax = Ox(17),
-       fx = Ox(2318),
- ... (96 more removed lines; see GitHub link above)
+     var Be = Pe(1780),
+       fe = Pe(59),
+       Ee = Pe(1355),
+       Ne = Pe(1272),
+       Qe = Pe(1266),
+       Fe = Pe(2448),
+       ge = Pe(1769),
+       Ue = Pe(1576),
+       Ke = Pe(1260),
+       ke = Pe(24),
+       ie = Pe(1702),
+       de = Pe(1585),
+       me = Pe(3814),
+       Oe = Pe(1799),
+       Re = Pe(1456);
+     const ue = [{
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L371-L378` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L37-L39) · [Before (L371-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L371-L378)

```diff
-         minute: {
-           stepMinutes: 1,
-           untilMinutes: 20
-         },
-         fiveMinutes: {
-           stepMinutes: 5,
-           untilMinutes: 60
-         }
+         myGames: "/studio",
+         leaderboard: "/studio/leaderboard",
+         docs: "/studio/docs"
```

#### 4. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L381-L478` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L42) · [Before (L381-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L381-L478)

```diff
-     function px(xx, Hx) {
-       const Ox = Ox => xx.percentiles[Hx.indexOf(Ox)];
-       return {
-         count: xx.count,
-         playerCount: xx.playerCount,
-         sum: xx.sum,
-         min: xx.min,
-         max: xx.max,
-         p25: Ox(.25),
-         median: Ox(.5),
-         p75: Ox(.75),
-         p90: Ox(.9)
-       }
-     }
-     var Ex = Ox(5150),
-       Rx = Ox(6272),
- ... (82 more removed lines; see GitHub link above)
+     function Se() {
```

#### 5. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L481-L494` → after: `L45-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L45-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L45-L59) · [Before (L481-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L481-L494)

```diff
-       } = (0, Xx.D)();
-       return (0, bx.jsx)(DH, {
-         small: !0,
-         icon: "download",
-         label: Kx("Export Data"),
-         disabled: rx,
-         onClick: () => {
-           const xx = Ox().map((xx => xx.map(hH).join(","))).join("\r\n");
-           (0, SH.downloadBlob)(new Blob([`${oH}${xx}`], {
-             type: "text/csv;charset=utf-8"
-           }), function(xx) {
-             const Hx = xx.map(tH).filter((xx => "" !== xx)).join(" - ");
-             return `${""===Hx?"export":Hx}.csv`
-           }(Hx))
+       } = (0, Ee.A)(), Me = (0, ge.useNavigatePreserveSearch)(), Pe = (0, Be.r)(), {
+         isUserContextUpdating: Se
+       } = (0, Ne.c)(), re = (0, Fe.e)("studio"), Ie = (0, Qe.i)(), De = (be = Pe.pathname).startsWith(Oe.z) ? null : be.startsWith(Ze.docs) ? "docs" : be.startsWith(Ze.leaderboard) ? "leaderboard" : "myGames";
+       var be;
+       const ve = function(ee) {
+         if (!ee.startsWith(Oe.z)) return {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         };
+         const Me = (0, ge.getPreviousLocation)();
+         return {
+           title: "general:back",
+           icon: "arrow-left",
+           to: null !== Me && Me.startsWith(Ze.myGames) ? -1 : Ze.myGames
```

#### 6. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L496-L542` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L61-L71) · [Before (L496-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L496-L542)

```diff
-       })
-     }
-     const XH = {
-       hour: "2-digit",
-       minute: "2-digit",
-       hourCycle: "h23"
-     };
- 
-     function IH(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       return new Date(xx).toLocaleDateString(void 0, {
-         day: "numeric",
-         month: "short",
-         timeZone: Hx ? "UTC" : void 0
-       })
-     }
- ... (31 more removed lines; see GitHub link above)
+       }(Pe.pathname);
+       return (0, fe.useEffect)((() => {
+         ke.d.set({
+           gameState: "studio",
+           openEverythingMenuName: null
+         })
+       }), []), (0, Re.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [re && (0, Re.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, Re.jsx)(me.e, {})
```

#### 7. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L544-L745` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L73) · [Before (L544-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L544-L745)

```diff
-           className: "StudioStatsChartTooltipSub SmallTextLight",
-           children: [hx("studio:comparisonPercentile20"), ": ", cx(Jx[0])]
-         })]
-       }) : (0, bx.jsxs)("div", {
-         className: "StudioStatsChartTooltipSub SmallTextLight",
-         children: [Ox, ": ", cx(Hx.comparisonValue)]
-       })
-     }
- 
-     function aH(xx, Hx, Ox) {
-       return Ox ? [`${Hx}: ${xx("studio:comparisonPercentile20")}`, `${Hx}: ${xx("studio:comparisonPercentile50")}`, `${Hx}: ${xx("studio:comparisonPercentile80")}`] : [Hx]
-     }
- 
-     function PH(xx, Hx) {
-       var Ox, rx, Kx, hx, cx, Jx;
-       return Hx ? [null !== (Ox = null === (rx = xx.comparisonBand) || void 0 === rx ? void 0 : rx[0]) && void 0 !== Ox ? Ox : null, null !== (Kx = xx.comparisonValue) && void 0 !== Kx ? Kx : null, null !== (hx = null === (cx = xx.comparisonBand) || void 0 === cx ? void 0 : cx[1] … [truncated]
- ... (186 more removed lines; see GitHub link above)
+           className: "StudioLayoutRight",
```

#### 8. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L747-L750` → after: `L75-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L75-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L75-L99) · [Before (L747-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L747-L750)

```diff
-             className: "StudioStatsChartTitle",
-             children: [Hx, (0, bx.jsx)(Ux.c, {
-               hoverInfo: Ox,
-               placement: "top"
+             className: "StudioTop",
+             children: [(0, Re.jsx)(Ke.d, {
+               show: !0,
+               socialBarIsDocked: re
+             }), (0, Re.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, Re.jsx)(ie.e, {
+                 icon: ve.icon,
+                 onClick: () => {
+                   Me(ve.to)
+                 },
+                 children: ee(ve.title)
+               }), (0, Re.jsx)("div", {
+                 className: "StudioNavTabs",
+                 children: ue.map((Pe => (0, Re.jsxs)(ie.S, {
+                   active: De === Pe.id,
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L752-L776` → after: `L101-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L101-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/120.js#L101-L108) · [Before (L752-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/120.js#L752-L776)

```diff
-           }), void 0 !== Jx && (0, bx.jsx)("div", {
-             className: "StudioStatsChartHeaderActions",
-             children: Jx
-           })]
-         }), void 0 !== tx && (0, bx.jsx)("div", {
-           className: "StudioStatsChartFilters",
-           children: tx
-         }), "loading" === Kx && (0, bx.jsx)("div", {
-           className: "StudioStatsChartPlaceholder",
-           children: (0, bx.jsx)(Px.c, {})
-         }), "error" === Kx && (0, bx.jsx)("div", {
-           className: "StudioStatsChartPlaceholder SmallTextLight",
-           children: Nx("studio:statsUnavailable")
-         }), "ready" === Kx && !hx && (0, bx.jsx)("div", {
-           className: "StudioStatsChartPlaceholder SmallTextLight",
-           children: Nx("studio:noDataForRange")
- ... (9 more removed lines; see GitHub link above)
+           }), (0, Re.jsxs)("main", {
+             className: "StudioBottom",
+             children: [Se && (0, Re.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, Re.jsx)(Ue.d, {})
+             }), !Se && (0, Re.jsx)("div", {
+               className: "StudioContent",
+               children: (0, Re.jsx)(Be.d, {})
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   6113: (xx, Hx, Ox) => {
+   6053: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L6-L8)

```diff
-       c: () => ox,
-       g: () => Dx,
-       k: () => ix
+       b: () => ke
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L10-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L8) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L10-L12)

```diff
-     Ox(6115);
-     var rx = Ox(1360),
-       Kx = Ox(1271),
+     var Be = Pe(1251),
```

#### 4. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L14-L17` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L10-L16) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L14-L17)

```diff
-       cx = Ox(1672),
-       Jx = (Ox(64), Ox(5416)),
-       tx = Ox(1641),
-       Sx = Ox(1484);
+       Ee = Pe(1585),
+       Ne = Pe(1576),
+       Qe = Pe(4969),
+       Fe = Pe(151),
+       ge = Pe(5024),
+       Ue = Pe(5001),
+       Ke = Pe(1456);
```

#### 5. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L21-L26` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L20) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L21-L26)

```diff
-         children: Hx,
-         label: Ox,
-         className: Kx,
-         circleInfoText: Jx,
-         disabled: Dx,
-         onLabelClick: ox
+         game: Me
```

#### 6. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L28-L38` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L22-L25) · [Before (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L28-L38)

```diff
-       const {
-         t: ix
-       } = (0, rx.D)(), Xx = (0, Sx.jsxs)("div", {
-         className: hx()("Label", {
-           ClickableLabel: void 0 !== ox
-         }),
-         onClick: ox,
-         children: [ix(Ox), Jx && (0, Sx.jsx)(tx.e, {
-           name: "circle-info"
-         })]
-       });
+       const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Be = (0, ge.g)(Me, Pe),
+         ke = (0, Qe.f)(Be),
+         ie = void 0 !== ke.blurhash;
```

#### 7. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L40-L47` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L27-L32) · [Before (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L40-L47)

```diff
-         className: hx()("LabeledInput", {
-           [Kx]: Kx,
-           DisabledLabelInput: Dx
-         }),
-         children: [Jx && (0, Sx.jsx)(cx.e, {
-           tooltipInner: (0, Sx.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: ix(Jx)
+         className: "SchematicImageContainer",
+         children: [ke.isLoading && !ie && (0, Ke.jsx)(Ne.d, {
+           loaderType: "Secondary"
+         }), !ke.failed && (null !== ke.src || ie) && (0, Ke.jsx)("div", {
+           className: fe()("SchematicImage", Ue.h, {
+             SchematicImageFadeIn: ke.fadeIn && !ie
```

#### 8. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L49-L166` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L34-L41) · [Before (L49-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L49-L166)

```diff
-           children: Xx
-         }), !Jx && Xx, Hx]
-       })
-     }
- 
-     function ox(xx) {
-       let {
-         checked: Hx,
-         setChecked: Ox,
-         disabled: rx = !1
-       } = xx;
-       return (0, Sx.jsx)("div", {
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
-         "aria-disabled": rx || void 0,
-         onClick: xx => {
- ... (102 more removed lines; see GitHub link above)
+           style: (0, Ue.f)(ke),
+           children: (0, Ke.jsx)(Ue.d, {
+             image: ke
+           })
+         }), ke.failed && (0, Ke.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, Ke.jsx)(Ee.c, {
+             name: "face-dizzy"
```

#### 9. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L247-L250` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L47-L49) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L247-L250)

```diff
-   6128: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => ax,
-       f: () => Px
+   6038: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => ve
```

#### 10. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L252-L253` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L51-L53) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L252-L253)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1271),
+     Pe(6046);
+     var Be = Pe(59),
+       fe = Pe(1251),
```

#### 11. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L255-L344` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L55-L72) · [Before (L255-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L255-L344)

```diff
-       cx = Ox(83),
-       Jx = Ox(3246),
-       tx = Ox(1360),
-       Sx = Ox(6113),
-       Dx = Ox(1641),
-       ox = Ox(1665),
-       ix = Ox(1778),
-       Xx = Ox(5664),
-       Ix = Ox(6137),
-       jx = Ox(1484);
- 
-     function Nx(xx) {
-       return (0, cx.createPortal)((0, jx.jsx)(ox.b, {
-         ...xx
-       }), document.body)
-     }
- ... (74 more removed lines; see GitHub link above)
+       Ne = Pe(340),
+       Qe = Pe(1223),
+       Fe = Pe(1394),
+       ge = Pe(1355),
+       Ue = Pe(1272),
+       Ke = Pe(1754),
+       ke = Pe(6053),
+       ie = Pe(1702),
+       de = Pe(6061),
+       me = Pe(1576),
+       Oe = Pe(1769),
+       Re = Pe(5616),
+       ue = Pe(1585),
+       Ze = Pe(1203),
+       Se = Pe(3688),
+       re = Pe(6068),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L349` → after: `L77-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L77-L81) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L349)

```diff
-       } = (0, tx.D)(), [Hx, Ox] = (0, rx.useState)(!1);
+       } = (0, ge.A)(), Me = (0, Oe.useNavigatePreserveSearch)(), Pe = (0, Se.n)(), fe = (0, Be.useMemo)((() => [...Ze.d].sort(((Me, Be) => {
+         var fe, Ee;
+         const Ne = (null !== (fe = (0, Se.b)(Be, Pe)) && void 0 !== fe ? fe : 0) - (null !== (Ee = (0, Se.b)(Me, Pe)) && void 0 !== Ee ? Ee : 0);
+         return 0 !== Ne ? Ne : (0, Ie.v)(Me, ee).localeCompare((0, Ie.v)(Be, ee))
+       }))), [Pe, ee]);
```

#### 13. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L440-L652` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L84-L87) · [Before (L440-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L440-L652)

```diff
-           className: "ManageStackedFieldLabel",
-           children: Hx
-         }), rx, Ox && (0, ax.jsx)("div", {
-           className: "ManageStackedFieldCaption",
-           children: Ox
-         })]
-       })
-     }
- 
-     function Wx(xx) {
-       let {
-         label: Hx,
-         caption: Ox,
-         disabled: rx,
-         children: Kx
-       } = xx;
- ... (197 more removed lines; see GitHub link above)
+           className: "StudioPageHeader",
+           children: (0, De.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: ee("studio:firstPartyGames")
```

#### 14. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L654-L929` → after: `L89-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L89-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L89-L104) · [Before (L654-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L654-L929)

```diff
-         })]
-       })
-     }
-     var Fx = Ox(6126),
-       ux = Ox(1920),
-       dx = Ox(1824),
-       Gx = Ox(5068),
-       bx = Ox(1289),
-       Mx = Ox(6084),
-       Qx = Ox(6155),
-       mx = Ox(1781),
-       sx = Ox(6146),
-       nx = Ox(6137);
-     const lx = 50,
-       ex = .3;
-     async function px(xx) {
- ... (260 more removed lines; see GitHub link above)
+         }), (0, De.jsx)(de.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: ee("general:game")
+           }, {
+             key: "ccu",
+             header: ee("studio:metricCcu")
+           }],
+           rows: fe,
+           getRowKey: ee => ee,
+           renderRow: Be => {
+             var fe;
+             return (0, De.jsxs)("tr", {
+               onClick: () => {
+                 Me((0, Ie.x)((0, Qe.g)(Be, !0)))
```

#### 15. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L931-L1112` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L106-L114) · [Before (L931-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L931-L1112)

```diff
-               onThumbnailReady: async (xx, Hx, Ox) => {
-                 await hx(xx, Hx, Ox), Ix(!0), Tx.current = setTimeout(Kx, qx)
-               }
-             })]
-           }), (0, ax.jsxs)("div", {
-             className: "ThumbnailUploadPolicy",
-             children: [(0, ax.jsx)("h3", {
-               className: "ThumbnailUploadPolicyTitle",
-               children: cx("thumbnail:uploadPolicy")
-             }), (0, ax.jsx)(nx.b, {
-               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
-               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
-             }), (0, ax.jsxs)("label", {
-               className: Xx()("ThumbnailUploadCheckbox Policy", {
-                 ValidationError: Ax && !jx
-               }),
- ... (166 more removed lines; see GitHub link above)
+               children: [(0, De.jsx)("td", {
+                 children: (0, De.jsx)(re.g, {
+                   thumbnail: (0, De.jsx)(re.e, {
+                     game: Be
+                   }),
+                   name: (0, Ie.v)(Be, ee)
+                 })
+               }), (0, De.jsx)("td", {
+                 children: (0, Fe.F)(null !== (fe = (0, Se.b)(Be, Pe)) && void 0 !== fe ? fe : 0)
```

#### 16. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1114-L1117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L116-L117) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1114-L1117)

```diff
-             }, xx)))
-           }), (0, ax.jsxs)("div", {
-             children: [null !== hx.example && null === rx.reason && `${Kx(hx.example)} `, Kx(hx.fix)]
-           })]
+             })
+           }
```

#### 17. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1123-L1142` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L122) · [Before (L1123-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1123-L1142)

```diff
-     function yx(xx) {
-       return null !== xx.preview ? xx.preview : xx.approved ? `${kx.clientSideServerUrls.s3Url}/${(0,ux.d)(xx.id)}` : null
-     }
- 
-     function vx(xx) {
-       return null !== xx.pendingKey ? {
-         pendingKey: xx.pendingKey
-       } : {
-         thumbnailId: xx.id
-       }
-     }
- 
-     function xH(xx) {
-       var Hx, Ox;
-       let {
-         schematicData: cx,
- ... (4 more removed lines; see GitHub link above)
+     function ve() {
```

#### 18. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1145` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L125) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1145)

```diff
-       } = (0, Jx.D)(), {
+       } = (0, ge.A)(), Me = (0, Oe.useNavigatePreserveSearch)(), {
```

#### 19. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1148-L1177` → after: `L128-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L128-L143) · [Before (L1148-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1148-L1177)

```diff
-       } = (0, bx.b)(), Ax = (0, Gx.d)(), [fx, Tx] = (0, rx.useState)([]), [Px, zx] = (0, rx.useState)([]), [Wx, Yx] = (0, rx.useState)(!0), [Fx, ux] = (0, rx.useState)(!1), [Qx, mx] = (0, rx.useState)(null !== (Hx = cx.customThumbnailId) && void 0 !== Hx ? Hx : null), [sx, nx] =  … [truncated]
- 
-       function qx(xx, Hx) {
-         Rx.current && (clearTimeout(Rx.current), Rx.current = null), nx(xx), null !== xx && Hx && (Rx.current = setTimeout((() => {
-           nx(null), Rx.current = null
-         }), 5e3))
-       }(0, rx.useEffect)((() => () => {
-         clearTimeout(Ex.current), clearTimeout(Rx.current)
-       }), []);
-       const wx = (0, rx.useCallback)((() => {
-         Yx(!0), dx.b.getOwnedThumbnails(jx).then((xx => {
-           const Hx = [],
-             Ox = [];
-           for (const rx of xx.thumbnails) rx.rejection ? Hx.push({
-             thumbnail: rx,
-             rejection: rx.rejection
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Ue.c)(), {
+         isCreating: Ze,
+         create: Se
+       } = (0, Re.g)(), [ve, ne] = (0, Be.useState)(null), [Ae, ae] = (0, Be.useState)(null), [oe, we] = (0, Be.useState)(!1);
+       (0, Be.useEffect)((() => {
+         fe || (we(!1), Ke.e.getPublishedGamePreviews(Pe, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: [],
+           upAndComing: !1
+         }).then((ee => {
```

#### 20. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1179-L1195` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L145-L147) · [Before (L1179-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1179-L1195)

```diff
-             text: Ix("thumbnail:uploadedAwaitingModeration"),
-             type: "success"
-           }, !0), wx()
-         }))
-       }
- 
-       function Zx() {
-         ex.current = Date.now(), Ex.current = null;
-         const xx = px.current;
-         px.current = null, qx({
-           text: Ix("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), dx.b.setSchematicThumbnail(jx, cx.schematicId, xx).then((() => {
-           Ax.current && (qx({
-             text: Ix("thumbnail:thumbnailUpdated"),
-             type: "success"
- ... (1 more removed lines; see GitHub link above)
+             ...ee,
+             results: (0, Ne.nb)(ee.results)
+           })
```

#### 21. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1197-L1217` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L149-L161) · [Before (L1197-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1197-L1217)

```diff
-           Ax.current && (qx({
-             text: xx.errorMessageForUser ? Ix(xx.errorMessageForUser, xx.errorMessageTranslationParams) : Ix("thumbnail:failedToSetThumbnail"),
-             type: "error"
-           }, !0), mx(lx.current))
-         }))
-       }
- 
-       function Cx(xx) {
-         mx(xx), px.current = xx;
-         const Hx = Date.now() - ex.current;
-         Hx >= 1e3 ? Zx() : (qx({
-           text: Ix("thumbnail:settingThumbnail"),
-           type: "info"
-         }, !1), Ex.current || (Ex.current = setTimeout((() => {
-           Zx()
-         }), 1e3 - Hx)))
- ... (5 more removed lines; see GitHub link above)
+           console.error("Failed to get owned published games", ee), we(!0)
+         })), Ke.e.getOwnedUnpublishedGames(Pe).then((ee => {
+           ae(ee)
+         })).catch((ee => {
+           console.error("Failed to get owned unpublished games", ee), we(!0)
+         })))
+       }), [fe, Pe]);
+       const Je = null !== ve && null !== Ae ? [...ve.results, ...Ae] : [],
+         Xe = !oe && (null === ve || null === Ae),
+         le = !Xe && !oe && 0 === Je.length,
+         Ge = !fe && Pe.playerHasRank("developer");
+       return (0, De.jsxs)("div", {
+         className: "StudioPage StudioGameList",
```

#### 22. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1219-L1222` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L163-L172) · [Before (L1219-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1219-L1222)

```diff
-           className: "SectionTitle",
-           children: [Ix("thumbnail:gameThumbnail"), sx && (0, ax.jsx)("span", {
-             className: Xx()("ThumbnailActionMsg", `ThumbnailActionMsg--${sx.type}`),
-             children: sx.text
+           className: "StudioPageHeader",
+           children: [(0, De.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: ee("studio:myGames")
+           }), (0, De.jsxs)(ie.o, {
+             onClick: Se,
+             loading: Ze,
+             children: [(0, De.jsx)(ue.c, {
+               name: "plus"
+             }), " ", ee("homePage:createCustomGame")]
```

#### 23. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1224-L1325` → after: `L174-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L174-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L174-L204) · [Before (L1224-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1224-L1325)

```diff
-         }), (0, ax.jsxs)("div", {
-           className: "SectionBody",
-           children: [Px.length > 0 && (0, ax.jsx)(gx, {
-             rejectedThumbnails: Px,
-             isAcknowledging: Fx,
-             onAcknowledge: async function() {
-               ux(!0);
-               const xx = await Promise.allSettled(Px.map((xx => {
-                 let {
-                   thumbnail: Hx
-                 } = xx;
-                 return dx.b.deleteSchematicThumbnail(jx, vx(Hx))
-               })));
-               if (!Ax.current) return;
-               ux(!1);
-               const Hx = xx.filter((xx => "rejected" === xx.status));
- ... (86 more removed lines; see GitHub link above)
+         }), Xe && (0, De.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, De.jsx)(me.d, {})
+         }), oe && (0, De.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: ee("studio:failedToLoadGames")
+         }), le && (0, De.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: ee("studio:noGamesYet")
+         }), !Xe && !oe && !le && (0, De.jsx)(de.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: ee("general:game")
+           }, {
+             key: "status",
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1327-L1350` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L206-L207) · [Before (L1327-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1327-L1350)

```diff
-                 ox && function(xx) {
-                   let {
-                     schematicId: Hx,
-                     ownedThumbnailCount: Ox,
-                     onThumbnailReady: rx,
-                     onClose: hx
-                   } = xx;
-                   Kx.NotificationProvider.showCustomPopup({
-                     body: xx => (0, ax.jsx)(Lx, {
-                       schematicId: Hx,
-                       ownedThumbnailCount: Ox,
-                       onClose: xx,
-                       onThumbnailReady: rx
-                     }),
-                     middleScreenPopupClassName: "SchematicThumbnailPopup",
-                     onClose: hx,
- ... (8 more removed lines; see GitHub link above)
+                 var ee;
+                 ee = Pe.schematicId, Me((0, Ie.x)((0, Qe.d)(ee)))
```

#### 25. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1352-L1356` → after: `L209-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L209-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L209-L227) · [Before (L1352-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1352-L1356)

```diff
-               children: [(0, ax.jsx)(Dx.e, {
-                 name: "plus"
-               }), (0, ax.jsx)("div", {
-                 className: "ThumbnailGridItemLabel",
-                 children: Ix("thumbnail:uploadThumbnail")
+               children: [(0, De.jsx)("td", {
+                 children: (0, De.jsx)(re.g, {
+                   thumbnail: (0, De.jsx)(ke.b, {
+                     game: Pe
+                   }),
+                   name: Pe.name
+                 })
+               }), (0, De.jsx)("td", {
+                 children: (0, De.jsx)("span", {
+                   className: Ee()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === Be,
+                     StudioGameListStatusChipTakenDown: "takenDown" === Be
+                   }),
+                   children: (0, Ie.c)(ee, Be)
+                 })
+               }), (0, De.jsx)("td", {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1411-L1423` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L230-L231) · [Before (L1411-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1411-L1423)

```diff
-           }), Object.values(HH.p).map((xx => (0, ax.jsx)(rH.h, {
-             id: xx,
-             isSelected: xx === tx,
-             setSelected: fx,
-             disabled: !Nx
-           }, xx)))]
-         }), tx === HH.p.CUSTOM && (0, ax.jsx)(KH.d, {
-           folderName: Dx,
-           onTexturePackUpdated: fx,
-           disabled: !Nx,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
+           }
+         }), Ge && (0, De.jsx)(be, {})]
```

#### 27. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1426` → after: `L234-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L234-L241) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1426)

```diff
-     var cH = Ox(6266);
+   },
+   6068: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne,
+       g: () => Ee
+     });
+     var Be = Pe(1799),
+       fe = Pe(1456);
```

#### 28. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1431-L1433` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L245-L246) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1431-L1433)

```diff
-         gameCategory: Ox,
-         setGameCategory: rx,
-         disabled: Kx
+         thumbnail: Me,
+         name: Pe
```

#### 29. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1437-L1621` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L249-L255) · [Before (L1437-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1437-L1621)

```diff
-         className: "GameCategoryPicker",
-         children: [(0, ax.jsx)(Ax.g, {
-           label: "worldBuilder:gameCategoryGroup",
-           className: "GameCategoryGroup",
-           disabled: Kx,
-           children: (0, ax.jsx)(fx.e, {
-             options: Ix.V.map((xx => ({
-               value: xx,
-               label: Ix.U[xx]
-             }))),
-             value: cx,
-             onChange: xx => {
-               xx.value !== cx && rx(Ix.R[xx.value][0])
-             }
-           })
-         }), (0, ax.jsx)(Ax.g, {
- ... (169 more removed lines; see GitHub link above)
+         className: "StudioTableGameCell",
+         children: [(0, fe.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: Me
+         }), (0, fe.jsx)("span", {
+           className: "StudioTableGameName",
+           children: Pe
```

#### 30. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1628-L1631` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L262) · [Before (L1628-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1628-L1631)

```diff
-         schematic: Hx,
-         onSchematicUpdate: Ox,
-         onClose: rx,
-         inSourceWorld: hx
+         game: Me
```

#### 31. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1633-L1642` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L264-L267) · [Before (L1633-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1633-L1642)

```diff
-       Kx.NotificationProvider.showCustomPopup({
-         body: xx => (0, ax.jsx)(oH, {
-           schematic: Hx,
-           onSchematicUpdate: Ox,
-           onClose: xx,
-           inSourceWorld: hx
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: rx,
-         unlockPointerKey: "schematicPagePopup"
+       return (0, fe.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, Be.r)(Me),
+         alt: ""
```

#### 32. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1646` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L271) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1646)

```diff
-   6126: (xx, Hx, Ox) => {
+   6061: (ee, Me, Pe) => {
```

#### 33. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1648` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L273) · [Before (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1648)

```diff
-       e: () => Xx
+       c: () => Qe
```

#### 34. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1650` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L275-L276) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1650)

```diff
-     var rx = Ox(1271),
+     var Be = Pe(59),
+       fe = Pe(1251),
```

#### 35. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1652-L1659` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L278) · [Before (L1652-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1652-L1659)

```diff
-       hx = Ox(1360),
-       cx = Ox(1641),
-       Jx = Ox(1778),
-       tx = Ox(1672),
-       Sx = Ox(1636),
-       Dx = Ox(6128),
-       ox = Ox(6146),
-       ix = Ox(1484);
+       Ne = Pe(1456);
```

#### 36. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1663-L1665` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L282-L286) · [Before (L1663-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1663-L1665)

```diff
-         editor: Hx,
-         className: Ox,
-         publishRefusal: rx = null
+         columns: Me,
+         rows: Pe,
+         getRowKey: fe,
+         renderRow: Qe,
+         className: Fe
```

#### 37. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1667-L1695` → after: `L288-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L288-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L288-L294) · [Before (L1667-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1667-L1695)

```diff
-       const {
-         t: Xx
-       } = (0, hx.D)(), {
-         schematicData: Ix,
-         formEnabled: jx,
-         publishFormEnabled: Nx,
-         publishSuspendedUntil: Ax
-       } = Hx, fx = !jx || !Nx, Tx = (0, ox.k)();
-       return (0, ix.jsxs)("div", {
-         className: Kx()("PublishButtonContainer", Ox),
-         children: [Hx.canEditSourceWorld && (0, ix.jsxs)(Jx.g, {
-           onClick: Hx.editSourceWorld,
-           disabled: fx,
-           children: [(0, ix.jsx)(cx.e, {
-             name: "edit"
-           }), " ", Xx("worldBuilder:editSourceWorld")]
- ... (13 more removed lines; see GitHub link above)
+       return (0, Ne.jsxs)("table", {
+         className: Ee()("Table", Fe),
+         children: [(0, Ne.jsx)("thead", {
+           children: (0, Ne.jsx)("tr", {
+             children: Me.map((ee => (0, Ne.jsx)("th", {
+               children: ee.header
+             }, ee.key)))
```

#### 38. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1697-L1725` → after: `L296-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L296-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L296-L299) · [Before (L1697-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1697-L1725)

```diff
-         }), !0 === Ix.gamePublished && (0, ix.jsxs)(ix.Fragment, {
-           children: [(0, ix.jsx)(tx.e, {
-             tooltipInner: (0, ix.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: Xx("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, ix.jsxs)(Jx.M, {
-               onClick: Hx.unpublishSchematic,
-               disabled: fx,
-               children: [(0, ix.jsx)(cx.e, {
-                 name: "rocket-launch"
-               }), " ", Xx("worldBuilder:unpublishAsGame"), " ", (0, ix.jsx)(cx.e, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, ix.jsxs)(Jx.g, {
- ... (13 more removed lines; see GitHub link above)
+         }), (0, Ne.jsx)("tbody", {
+           children: Pe.map(((ee, Me) => (0, Ne.jsx)(Be.Fragment, {
+             children: Qe(ee, Me)
+           }, fe(ee))))
```

#### 39. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L1730-L1977` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/121.js#L304) · [Before (L1730-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/121.js#L1730-L1977)

```diff
-   6185: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Kx
-     });
-     var rx = Ox(1373);
-     async function Kx(xx) {
-       const Hx = await fetch(`${rx.clientSideServerUrls.s3Url}/${xx}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === Hx.status || 403 === Hx.status) return null;
-       if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
-       return await Hx.json()
-     }
-   },
- ... (232 more removed lines; see GitHub link above)
+   6046: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L4)

```diff
-   38711: (xx, Hx, Ox) => {
+   6053: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L6)

```diff
-       e: () => tx
+       b: () => ke
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L8)

```diff
-     var rx = Ox(1271),
+     var Be = Pe(1251),
```

#### 4. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L10-L25` → after: `L10-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L10-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L10-L105) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L10-L25)

```diff
-       hx = Ox(64),
-       cx = Ox(5664),
-       Jx = Ox(1484);
- 
-     function tx(xx) {
-       let {
-         locked: Hx,
-         children: Ox
-       } = xx;
-       const rx = (0, hx.useRef)(null),
-         tx = (0, cx.d)(rx, "y");
-       return (0, Jx.jsx)("div", {
-         ref: rx,
-         className: Kx()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: tx.before,
-           CreateCustomLobbyBodyMoreBelow: tx.after
+       Ee = Pe(1585),
+       Ne = Pe(1576),
+       Qe = Pe(4969),
+       Fe = Pe(151),
+       ge = Pe(5024),
+       Ue = Pe(5001),
+       Ke = Pe(1456);
+ 
+     function ke(ee) {
+       let {
+         game: Me
+       } = ee;
+       const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Be = (0, ge.g)(Me, Pe),
+         ke = (0, Qe.f)(Be),
+         ie = void 0 !== ke.blurhash;
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L27-L76` → after: `L107-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L107-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L107-L146) · [Before (L27-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L27-L76)

```diff
-         "data-pad-ignore": Hx || void 0,
-         children: Ox
-       })
-     }
-   },
-   38890: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       showFirstWorldSetupPopup: () => jx
-     });
-     Ox(6115), Ox(38699);
-     var rx = Ox(5712),
-       Kx = Ox(64),
-       hx = Ox(5676),
-       cx = Ox(1360),
-       Jx = Ox(1662),
-       tx = Ox(38711),
- ... (34 more removed lines; see GitHub link above)
+         children: [void 0 !== Pe && (0, ne.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Pe,
+           alt: ""
+         }), Me]
+       })
+     }
+ 
+     function Ve(ee) {
+       let {
+         discoverability: Me
+       } = ee;
+       const {
+         playsPerDay: Pe,
+         avgPlaytimeMinutes: fe,
+         retention: Ee
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L79` → after: `L149-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L149-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L149-L168) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L79)

```diff
-       } = (0, cx.D)(), [Tx, ax] = (0, Kx.useState)(rx.s), [Px, zx] = (0, Kx.useState)(!1), [Wx, Yx] = (0, Kx.useState)(""), Fx = (0, ox.d)();
+       } = (0, Ue.A)(), fe = (0, Se.useNavigatePreserveSearch)(), {
+         userContext: Ee,
+         isUserContextUpdating: be
+       } = (0, ie.c)(), le = (0, Ie.n)(), [Le, Ce] = (0, re.o)(), We = (Ye = Le.get(oe), Ae.some((ee => ee.scope === Ye)) ? Ye : Je);
+       var Ye;
+       const Te = function(ee) {
+           return Ne.db.includes(ee) ? ee : null
+         }(Le.get(we)),
+         xe = (0, re.h)(Le.get(re.d)),
+         [He, qe] = (0, Be.useState)(null),
+         [ze, pe] = (0, Be.useState)(!1);
+ 
+       function ce(ee) {
+         Ce((Me => {
+           (0, re.j)(Me, oe, ee.scope === Je ? null : ee.scope), (0, re.j)(Me, we, ee.category), (0, re.n)(Me, ee.page)
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L81-L93` → after: `L170-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L170-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L170-L205) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L81-L93)

```diff
-         (0, Xx.q)()
-       }), []);
-       const ux = xx => ({
-         isEnabled: () => Tx.plugins[xx],
-         aY: Hx => {
-           (0, Xx.j)({
-             plugin: xx,
-             enabled: Hx
-           }), ax({
-             ...Tx,
-             plugins: {
-               ...Tx.plugins,
-               [xx]: Hx
+         if (be) return;
+         let ee = !1;
+         return qe(null), pe(!1), Ke.e.getPublishedGamePreviews(Ee, {
+           searchQuery: null,
+           pageNumber: xe,
+           pageSize: ae,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Te ? [Te] : [],
+           upAndComing: !1,
+           dormantGames: he,
+           sortByEngagementScore: !0,
+           firstPartyGameNames: se ? ge.d : void 0,
+           includeOwners: !0
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L95-L97` → after: `L207-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L207-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L207-L250) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L95-L97)

```diff
-           })
-         }
-       });
+           }), [Fe, Me]), fe
+         }(te, Ee, je),
+         MM = null !== te ? function(ee, Me, Pe, Be, fe) {
+           return ee.map(((ee, Ee) => {
+             var Ne;
+             const Fe = Be + Ee + 1;
+             if ("customGame" === ee.type) {
+               const Me = ee.preview;
+               return {
+                 key: Me.schematicId,
+                 position: Fe,
+                 thumbnail: (0, ne.jsx)(de.b, {
+                   game: Me
+                 }),
+                 name: Me.name,
+                 owner: ee.owner,
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L99` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L252) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L99)

```diff
-         className: "CreateCustomLobby",
+         className: "StudioPage StudioLeaderboard",
```

#### 10. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L101-L143` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L254-L257) · [Before (L101-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L101-L143)

```diff
-           className: "CreateCustomLobbyTitleContainer",
-           children: (0, Ix.jsx)("div", {
-             className: "CreateCustomLobbyTitle",
-             children: fx("homePage:myWorld")
-           })
-         }), (0, Ix.jsx)(tx.e, {
-           locked: Px,
-           children: (0, Ix.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, Ix.jsx)(ix.c, {
-               value: Tx.defaultGamemode,
-               onChange: xx => {
-                 (0, rx.u)(xx) && xx !== Tx.defaultGamemode && ((0, Xx.j)({
-                   defaultGamemode: xx
-                 }), ax({
-                   ...Tx,
- ... (27 more removed lines; see GitHub link above)
+           className: "StudioPageHeader",
+           children: (0, ne.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Pe("studio:leaderboard")
```

#### 11. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L146-L150` → after: `L260-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L260-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L260-L273) · [Before (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L146-L150)

```diff
-           className: "CreateCustomLobbyFooter",
-           children: [(0, Ix.jsx)(Dx.l, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
-             loading: Px,
+           className: "StudioLeaderboardBanner",
+           children: [!he && (0, ne.jsx)("div", {
+             children: Pe("studio:leaderboardBanner")
+           }), he && (0, ne.jsx)("div", {
+             children: Pe("studio:leaderboardDormantBanner")
+           }), (0, ne.jsx)("div", {
+             children: Pe("studio:leaderboardMetricsBanner", {
+               days: Xe
+             })
+           })]
+         }), je && (0, ne.jsx)("div", {
+           className: "StudioLeaderboardScopes",
+           children: Ae.map((ee => (0, ne.jsx)(Oe.S, {
+             active: We === ee.scope,
```

#### 12. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L152-L159` → after: `L275-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L275-L279) · [Before (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L152-L159)

```diff
-               Hx.requested = !0, zx(!0), Jx(!0), Yx(""), (0, Xx.m)(Tx), hx.d.createPersonalWorld(Tx).then((xx => {
-                 Jx(!1);
-                 const rx = jx(xx);
-                 !Hx.closed && Fx.current ? (Ox(), Ax(xx)) : rx || (0, Xx.f)()
-               }), (xx => {
-                 if (console.error("Failed to create personal world:", xx), Jx(!1), Hx.requested = !1, Hx.closed || !Fx.current) return (0, Xx.f)(), void Nx(xx);
-                 Yx(xx.message), zx(!1)
-               }))
+               ce({
+                 scope: ee.scope,
+                 category: Te,
+                 page: 1
+               })
```

#### 13. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L161-L165` → after: `L281-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L281-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L281-L393) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L161-L165)

```diff
-             children: fx("general:play")
-           }), Wx && (0, Ix.jsx)("div", {
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: Wx
-           })]
+             children: Pe(ee.title)
+           }, ee.scope)))
+         }), (0, ne.jsxs)("div", {
+           className: "StudioLeaderboardCategories",
+           children: [(0, ne.jsx)(Oe.S, {
+             active: null === Te,
+             onClick: () => {
+               ce({
+                 scope: We,
+                 category: null,
+                 page: 1
+               })
+             },
+             children: Pe("studio:leaderboardAllCategories")
+           }), Ne.db.map((ee => (0, ne.jsx)(Oe.S, {
+             active: Te === ee,
+ ... (97 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L170` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L398) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L170)

```diff
-   6122: (xx, Hx, Ox) => {
+   6068: (ee, Me, Pe) => {
```

#### 15. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L172-L273` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L400) · [Before (L172-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L172-L273)

```diff
-       e: () => Sx
-     });
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(5712),
-       cx = Ox(1360),
-       Jx = Ox(1484);
-     const tx = [...hx.h, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
- 
-     function Sx(xx) {
-       const {
-         disabled: Hx,
-         hideWrapper: Ox
-       } = xx, {
-         t: rx
-       } = (0, cx.D)(), Sx = xx.advancedMode ? tx.map((Hx => [Hx, xx.callbacks[Hx]])) : hx.h.map((Hx => [Hx, xx.callbacks[Hx]])), ox = (0, Jx.jsx)("div", {
- ... (86 more removed lines; see GitHub link above)
+       e: () => Ne,
```

#### 16. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L276-L277` → after: `L403-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L403-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L403-L449) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L276-L277)

```diff
-     Ox(64);
-     var rx = Ox(1271),
+     var Be = Pe(1799),
+       fe = Pe(1456);
+ 
+     function Ee(ee) {
+       let {
+         thumbnail: Me,
+         name: Pe
+       } = ee;
+       return (0, fe.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, fe.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: Me
+         }), (0, fe.jsx)("span", {
+           className: "StudioTableGameName",
+           children: Pe
+ ... (31 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L279-L316` → after: `L451-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L451-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L451-L472) · [Before (L279-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L279-L316)

```diff
-       hx = Ox(5712),
-       cx = Ox(390),
-       Jx = Ox(1360),
-       tx = Ox(1484);
- 
-     function Sx(xx) {
-       let {
-         value: Hx,
-         onChange: Ox,
-         showAll: rx,
-         disabled: Sx = !1
-       } = xx;
-       const {
-         t: Dx
-       } = (0, Jx.D)();
-       return (0, tx.jsxs)("div", {
- ... (22 more removed lines; see GitHub link above)
+       Ne = Pe(1456);
+ 
+     function Qe(ee) {
+       let {
+         columns: Me,
+         rows: Pe,
+         getRowKey: fe,
+         renderRow: Qe,
+         className: Fe
+       } = ee;
+       return (0, Ne.jsxs)("table", {
+         className: Ee()("Table", Fe),
+         children: [(0, Ne.jsx)("thead", {
+           children: (0, Ne.jsx)("tr", {
+             children: Me.map((ee => (0, Ne.jsx)("th", {
+               children: ee.header
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L320-L361` → after: `L476-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L476-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/122.js#L476-L486) · [Before (L320-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/122.js#L320-L361)

```diff
- 
-     function Dx(xx) {
-       let {
-         mapTypes: Hx,
-         value: Ox,
-         onChange: rx,
-         showAll: Sx,
-         disabled: Dx = !1,
-         children: ox
-       } = xx;
-       const {
-         t: ix
-       } = (0, Jx.D)();
-       return (0, tx.jsxs)("div", {
-         className: Kx()("BloxdForm MapTypeForm", {
-           BasicOptions: !Sx
- ... (26 more removed lines; see GitHub link above)
+   },
+   6046: () => {},
+   7585: ee => {
+     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   7587: ee => {
+     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+   },
+   7591: ee => {
+     ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L4-L19)

```diff
-   6177: (xx, Hx) => {
-     Hx.d = function(xx, Hx) {
-       if (xx && Hx) {
-         var Ox = Array.isArray(Hx) ? Hx : Hx.split(","),
-           rx = xx.name || "",
-           Kx = (xx.type || "").toLowerCase(),
-           hx = Kx.replace(/\/.*$/, "");
-         return Ox.some((function(xx) {
-           var Hx = xx.trim().toLowerCase();
-           return "." === Hx.charAt(0) ? rx.toLowerCase().endsWith(Hx) : Hx.endsWith("/*") ? hx === Hx.replace(/\/.*$/, "") : Kx === Hx
-         }))
-       }
-       return !0
-     }
-   },
-   6155: (xx, Hx, Ox) => {
+   6053: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L23-L53` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L8-L16) · [Before (L23-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L23-L53)

```diff
-     var rx = Ox(64),
-       Kx = Ox(6157),
-       hx = Ox.n(Kx);
- 
-     function cx(xx, Hx, Ox, rx) {
-       return new(Ox || (Ox = Promise))((function(Kx, hx) {
-         function cx(xx) {
-           try {
-             tx(rx.next(xx))
-           } catch (Hx) {
-             hx(Hx)
-           }
-         }
- 
-         function Jx(xx) {
-           try {
- ... (15 more removed lines; see GitHub link above)
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(1585),
+       Ne = Pe(1576),
+       Qe = Pe(4969),
+       Fe = Pe(151),
+       ge = Pe(5024),
+       Ue = Pe(5001),
+       Ke = Pe(1456);
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L55-L128` → after: `L18-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L18-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L18-L44) · [Before (L55-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L55-L128)

```diff
-     function Jx(xx, Hx) {
-       var Ox, rx, Kx, hx, cx = {
-         label: 0,
-         sent: function() {
-           if (1 & Kx[0]) throw Kx[1];
-           return Kx[1]
-         },
-         trys: [],
-         ops: []
-       };
-       return hx = {
-         next: Jx(0),
-         throw: Jx(1),
-         return: Jx(2)
-       }, "function" === typeof Symbol && (hx[Symbol.iterator] = function() {
-         return this
- ... (58 more removed lines; see GitHub link above)
+     function ke(ee) {
+       let {
+         game: Me
+       } = ee;
+       const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         Be = (0, ge.g)(Me, Pe),
+         ke = (0, Qe.f)(Be),
+         ie = void 0 !== ke.blurhash;
+       return (0, Ke.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [ke.isLoading && !ie && (0, Ke.jsx)(Ne.d, {
+           loaderType: "Secondary"
+         }), !ke.failed && (null !== ke.src || ie) && (0, Ke.jsx)("div", {
+           className: fe()("SchematicImage", Ue.h, {
+             SchematicImageFadeIn: ke.fadeIn && !ie
+           }),
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L130` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L46-L63) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L130)

```diff
-     Object.create;
+   },
+   6195: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Oe
+     });
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(6122),
+       Qe = Pe(1576),
+       Fe = Pe(1355),
+       ge = Pe(4603),
+       Ue = Pe(4751),
+       Ke = Pe(1585),
+       ke = Pe(4612),
+       ie = Pe(6197),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L132-L144` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L65-L77) · [Before (L132-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L132-L144)

```diff
-     function tx(xx, Hx) {
-       var Ox = "function" === typeof Symbol && xx[Symbol.iterator];
-       if (!Ox) return xx;
-       var rx, Kx, hx = Ox.call(xx),
-         cx = [];
-       try {
-         for (;
-           (void 0 === Hx || Hx-- > 0) && !(rx = hx.next()).done;) cx.push(rx.value)
-       } catch (Jx) {
-         Kx = {
-           error: Jx
-         }
-       } finally {
+     function Oe(ee) {
+       let {
+         folderName: Me,
+         onTexturePackUpdated: fe,
+         disabled: Oe = !1,
+         maxFileSizeMb: Re,
+         packOwner: ue
+       } = ee;
+       const {
+         t: Ze
+       } = (0, Fe.A)(), [Se, re] = (0, Be.useState)(!1), [Ie, De] = (0, Be.useState)(null), [be, ve] = (0, Be.useState)(null), ne = (0, Be.useRef)(null);
+       async function Ae(ee) {
+         re(!0);
```

#### 6. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L146` → after: `L79-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L79-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L79-L109) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L146)

```diff
-           rx && !rx.done && (Ox = hx.return) && Ox.call(hx)
+           const Me = await (0, ge.o)(ee);
+           if ("customGame" === ue && (0, Ue.k)(Me)) return void De(Ze(Ue.b));
+           if (void 0 !== Re) {
+             const ee = JSON.stringify(Me).length / 1048576;
+             if (ee > Re) return void De(Ze("customTexturePack:packTooBig", {
+               size: ee.toFixed(1),
+               max: Re
+             }))
+           }
+           De(null), ve(null), fe(Me), ne.current = Me,
+             function(ee, Me) {
+               const Be = ee.modelOverrides;
+               Be && Promise.all([Pe.e(248), Pe.e(247)]).then((() => Pe(36315))).then((Pe => {
+                 let {
+                   packDisplayName: fe,
+                   refusedPackModels: Ee,
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L148` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L111) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L148)

```diff
-           if (Kx) throw Kx.error
+           re(!1)
```

#### 8. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L151-L273` → after: `L114-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L114-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L114-L184) · [Before (L151-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L151-L273)

```diff
-       return cx
-     }
- 
-     function Sx(xx, Hx, Ox) {
-       if (Ox || 2 === arguments.length)
-         for (var rx, Kx = 0, hx = Hx.length; Kx < hx; Kx++) !rx && Kx in Hx || (rx || (rx = Array.prototype.slice.call(Hx, 0, Kx)), rx[Kx] = Hx[Kx]);
-       return xx.concat(rx || Array.prototype.slice.call(Hx))
-     }
-     Object.create;
-     "function" === typeof SuppressedError && SuppressedError;
-     var Dx = new Map([
-       ["aac", "audio/aac"],
-       ["abw", "application/x-abiword"],
-       ["arc", "application/x-freearc"],
-       ["avif", "image/avif"],
-       ["avi", "video/x-msvideo"],
- ... (107 more removed lines; see GitHub link above)
+       const {
+         getRootProps: ae,
+         getInputProps: oe,
+         isDragActive: we,
+         open: Je
+       } = (0, Ne.e)({
+         onDrop: Ae,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Oe
+       });
+       return (0, me.jsxs)("div", {
+         className: "CustomTexturePackContainer",
+         children: [(0, me.jsxs)("div", {
+           className: "CustomTextureWarning",
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L276-L279` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L199-L200) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L276-L279)

```diff
-     function Ix(xx) {
-       return fx(xx.target.files).map((function(xx) {
-         return ox(xx)
-       }))
+     function ge() {
+       return !(0, Ne.isMobile)()
```

#### 10. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L283-L313` → after: `L204-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L204-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L204-L222) · [Before (L283-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L283-L313)

```diff
-       return cx(this, void 0, void 0, (function() {
-         return Jx(this, (function(Hx) {
-           switch (Hx.label) {
-             case 0:
-               return [4, Promise.all(xx.map((function(xx) {
-                 return xx.getFile()
-               })))];
-             case 1:
-               return [2, Hx.sent().map((function(xx) {
-                 return ox(xx)
-               }))]
-           }
-         }))
-       }))
-     }
- 
- ... (15 more removed lines; see GitHub link above)
+       let {
+         disabled: Me,
+         openFolderPicker: Pe,
+         onFiles: Ne
+       } = ee;
+       const {
+         t: Ue
+       } = (0, Ee.A)(), Ke = (0, Be.useRef)(null);
+       return (0, Fe.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Fe.jsx)("input", {
+           ref: Ke,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L315-L316` → after: `L224-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L224-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L224-L235) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L315-L316)

```diff
-         }))
-       }))
+         }), ge() && (0, Fe.jsx)(fe.h, {
+           disabled: Me,
+           onClick: Pe,
+           children: Ue("general:chooseFolder")
+         }), (0, Fe.jsx)(fe.h, {
+           disabled: Me,
+           onClick: () => {
+             (0, Qe.g)(Ke.current)
+           },
+           children: Ue("general:chooseZip")
+         })]
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L320-L322` → after: `L258-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L258-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L258-L301) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L320-L322)

```diff
-       return xx.filter((function(xx) {
-         return -1 === ix.indexOf(xx.name)
-       }))
+       let {
+         label: Me,
+         onClick: Pe,
+         checked: Be,
+         circleInfoText: fe,
+         className: Qe,
+         disabled: Fe,
+         note: Ue
+       } = ee;
+       return (0, ie.jsxs)("div", {
+         "aria-disabled": Fe || void 0,
+         "data-pad-focusable": !0,
+         className: ge()("SettingBox CheckboxContainer", {
+           [Qe]: Qe,
+           SettingBoxDisabled: Fe
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L326-L331` → after: `L305-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L305-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L305-L372) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L326-L331)

```diff
-       if (null === xx) return [];
-       for (var Hx = [], Ox = 0; Ox < xx.length; Ox++) {
-         var rx = xx[Ox];
-         Hx.push(rx)
-       }
-       return Hx
+       let {
+         name: Me,
+         onChange: Pe,
+         min: fe,
+         max: Ee,
+         step: Qe,
+         initValue: Fe,
+         circleInfoText: Ue,
+         format: Ke,
+         className: ke,
+         padStep: de,
+         disabled: me = !1,
+         selectableMax: Oe,
+         cappedNote: Re,
+         note: Ze,
+         onChangeComplete: Se,
+ ... (52 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L335-L337` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L377-L378) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L335-L337)

```diff
-       if ("function" !== typeof xx.webkitGetAsEntry) return Px(xx);
-       var Hx = xx.webkitGetAsEntry();
-       return Hx && Hx.isDirectory ? Wx(Hx) : Px(xx)
+       var Me;
+       return (null !== (Me = String(ee).split(".")[1]) && void 0 !== Me ? Me : "").length
```

#### 15. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L341-L343` → after: `L382-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L382-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L382-L500) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L341-L343)

```diff
-       return xx.reduce((function(xx, Hx) {
-         return Sx(Sx([], tx(xx), !1), tx(Array.isArray(Hx) ? ax(Hx) : [Hx]), !1)
-       }), [])
+       let {
+         value: Me,
+         min: Pe,
+         max: Ee,
+         step: Ne,
+         onChange: Qe,
+         orientation: Fe,
+         reverse: ge,
+         setIsChanging: Ue,
+         tooltip: Ke,
+         labels: de,
+         handleLabel: me,
+         format: ue,
+         onChangeStart: Ze,
+         onChangeComplete: Se,
+         padStep: re,
+ ... (103 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L345-L350` → after: `L502-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L502-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L502-L511) · [Before (L345-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L345-L350)

```diff
- 
-     function Px(xx) {
-       var Hx = xx.getAsFile();
-       if (!Hx) return Promise.reject("".concat(xx, " is not a File"));
-       var Ox = ox(Hx);
-       return Promise.resolve(Ox)
+     async function Ze() {
+       const ee = Ue.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
+       });
+       !0 === await ee.getResult() && (0, Ke.reloadBloxd)()
```

#### 17. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L354-L358` → after: `L515-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L515-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L515-L536) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L354-L358)

```diff
-       return cx(this, void 0, void 0, (function() {
-         return Jx(this, (function(Hx) {
-           return [2, xx.isDirectory ? Wx(xx) : Yx(xx)]
-         }))
-       }))
+       let {
+         label: Me,
+         options: Pe,
+         value: Be,
+         onChange: fe,
+         circleInfoText: Ee
+       } = ee;
+       return (0, ie.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, ie.jsxs)("div", {
+           className: "SliderText",
+           children: [Me, Ee && (0, ie.jsx)(Ne.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Ee
+           })]
+         }), (0, ie.jsx)(Qe.d, {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L362-L391` → after: `L559-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L559-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L559-L571) · [Before (L362-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L362-L391)

```diff
-       var Hx = xx.createReader();
-       return new Promise((function(xx, Ox) {
-         var rx = [];
-         ! function Kx() {
-           var hx = this;
-           Hx.readEntries((function(Hx) {
-             return cx(hx, void 0, void 0, (function() {
-               var hx, cx, tx;
-               return Jx(this, (function(Jx) {
-                 switch (Jx.label) {
-                   case 0:
-                     if (Hx.length) return [3, 5];
-                     Jx.label = 1;
-                   case 1:
-                     return Jx.trys.push([1, 3, , 4]), [4, Promise.all(rx)];
-                   case 2:
- ... (14 more removed lines; see GitHub link above)
+       var Me;
+       let {
+         setApplySettingsCallback: Pe
+       } = ee;
+       const [, Ne] = (0, Ee.useReducer)((ee => ee + 1), 0), Qe = (0, Ee.useRef)(!1), Fe = (0, Ee.useRef)(null);
+ 
+       function Oe(ee, Me) {
+         ge.e.setFromJson(ee, "player");
+         const Be = ge.e.saveTexturePack();
+         if (ie.E) {
+           const ee = ge.e.toJson();
+           Be.then((Me => {
+             Me && (0, de.d)(ee)
```

#### 19. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L393-L429` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L573-L574) · [Before (L393-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L393-L429)

```diff
-         }()
-       }))
-     }
- 
-     function Yx(xx) {
-       return cx(this, void 0, void 0, (function() {
-         return Jx(this, (function(Hx) {
-           return [2, new Promise((function(Hx, Ox) {
-             xx.file((function(Ox) {
-               var rx = ox(Ox, xx.fullPath);
-               Hx(rx)
-             }), (function(xx) {
-               Ox(xx)
-             }))
-           }))]
-         }))
- ... (21 more removed lines; see GitHub link above)
+         } else Qe.current ||= Me, Fe.current !== ge.e.getId() || ge.e.getId() === fe.o.CUSTOM && Qe.current ? Pe((() => Ke.k)) : Pe(null);
+         Ne()
```

#### 20. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L431` → after: `L576-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L576-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L576-L615) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L431)

```diff
-       return Ox
+       async function ue(ee) {
+         if (ge.e.getId() !== ee.metaData.id) {
+           if (ge.e.getId() === fe.o.CUSTOM && ge.e.getFromFolderName()) {
+             const ee = Ue.NotificationProvider.showPromptPopup({
+               title: "settingsMenu:loseChangesTitle",
+               subtitle: "settingsMenu:loseChangesSubtitle",
+               confirmText: "general:continue",
+               destructive: !0,
+               confirmTooltip: "",
+               cancelText: "general:cancel",
+               cancelTooltip: ""
+             });
+             if (!0 !== await ee.getResult()) return
+           }
+           Oe(ee, !1)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L435-L440` → after: `L619-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L619-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L619-L631) · [Before (L435-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L435-L440)

```diff
-       for (var Hx = 1; Hx < arguments.length; Hx++) {
-         var Ox = null != arguments[Hx] ? arguments[Hx] : {};
-         Hx % 2 ? dx(Object(Ox), !0).forEach((function(Hx) {
-           bx(xx, Hx, Ox[Hx])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : dx(Object(Ox)).forEach((function(Hx) {
-           Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
+       let {
+         id: Me,
+         isSelected: Pe,
+         setSelected: Ne,
+         disabled: ge = !1
+       } = ee;
+       const [Ue, Ke] = (0, Ee.useState)(!0), [ke, ie] = (0, Ee.useState)(""), [de, Oe] = (0, Ee.useState)(""), [Re, ue] = (0, Ee.useState)(""), Ze = (0, Ee.useRef)({});
+       return (0, Ee.useEffect)((() => {
+         (0, Be.m)(Me).then((ee => {
+           var Me;
+           ee && (Ze.current = ee, Ke(!1), ie(Ze.current.metaData.name), Oe(Ze.current.metaData.author), ue(null !== (Me = Ze.current.metaData.previewImage) && void 0 !== Me ? Me : ""))
+         })).catch((ee => {
+           console.warn(`Failed to fetch texture pack ${Me}`, ee)
```

#### 22. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L442-L472` → after: `L633-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L633-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L633-L647) · [Before (L442-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L442-L472)

```diff
-       }
-       return xx
-     }
- 
-     function bx(xx, Hx, Ox) {
-       return Hx in xx ? Object.defineProperty(xx, Hx, {
-         value: Ox,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : xx[Hx] = Ox, xx
-     }
- 
-     function Mx(xx, Hx) {
-       return function(xx) {
-         if (Array.isArray(xx)) return xx
- ... (15 more removed lines; see GitHub link above)
+       }), [Me]), (0, me.jsxs)("div", {
+         "data-pad-focusable": !0,
+         "aria-disabled": ge || void 0,
+         className: Qe()("TexturePack", {
+           Selected: Pe,
+           Custom: Me === fe.o.CUSTOM,
+           Disabled: ge
+         }),
+         onClick: () => {
+           Ue || ge || Ne(Ze.current)
+         },
+         children: [(0, me.jsx)("div", {
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: Re ? `url(${Re})` : void 0
```

#### 23. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L474-L492` → after: `L649-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L649-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L649-L659) · [Before (L474-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L474-L492)

```diff
-         }
-         return hx
-       }(xx, Hx) || Qx(xx, Hx) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function Qx(xx, Hx) {
-       if (xx) {
-         if ("string" === typeof xx) return mx(xx, Hx);
-         var Ox = Object.prototype.toString.call(xx).slice(8, -1);
-         return "Object" === Ox && xx.constructor && (Ox = xx.constructor.name), "Map" === Ox || "Set" === Ox ? Array.from(xx) : "Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox) ? mx(xx, Hx) : void 0
-       }
-     }
- 
-     function mx(xx, Hx) {
- ... (3 more removed lines; see GitHub link above)
+         }), Ue && (0, me.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, me.jsx)(Fe.d, {})
+         }), !Ue && ke && (0, me.jsx)("div", {
+           className: "TexturePackName",
+           children: ke
+         }), !Ue && de && (0, me.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: de
+         })]
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L494-L521` → after: `L661-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L661-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L661-L669) · [Before (L494-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L494-L521)

```diff
-     var sx = "file-invalid-type",
-       nx = "file-too-large",
-       lx = "file-too-small",
-       ex = "too-many-files",
-       px = function(xx) {
-         xx = Array.isArray(xx) && 1 === xx.length ? xx[0] : xx;
-         var Hx = Array.isArray(xx) ? "one of ".concat(xx.join(", ")) : xx;
-         return {
-           code: sx,
-           message: "File type must be ".concat(Hx)
-         }
-       },
-       Ex = function(xx) {
-         return {
-           code: nx,
-           message: "File is larger than ".concat(xx, " ").concat(1 === xx ? "byte" : "bytes")
- ... (12 more removed lines; see GitHub link above)
+   },
+   6197: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe,
+       c: () => Ne,
+       d: () => Ee
+     });
+     var Be = Pe(4060);
+     const fe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];
```

#### 25. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L524-L536` → after: `L672-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L672-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L672-L675) · [Before (L524-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L524-L536)

```diff
-       var Ox = "application/x-moz-file" === xx.type || (0, Fx.d)(xx, Hx);
-       return [Ox, Ox ? null : px(Hx)]
-     }
- 
-     function Lx(xx, Hx, Ox) {
-       if (Vx(xx.size))
-         if (Vx(Hx) && Vx(Ox)) {
-           if (xx.size > Ox) return [!1, Ex(Ox)];
-           if (xx.size < Hx) return [!1, Rx(Hx)]
-         } else {
-           if (Vx(Hx) && xx.size < Hx) return [!1, Rx(Hx)];
-           if (Vx(Ox) && xx.size > Ox) return [!1, Ex(Ox)]
-         } return [!0, null]
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Be = {};
+       for (const fe in Pe) Be[fe] = `\0${fe}\0`;
+       return ee(Me, Be).replace(/\0(\w+)\0/g, ((ee, Me) => Pe[Me]))
```

#### 26. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L540` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L679) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L540)

```diff
-       return void 0 !== xx && null !== xx
+       return null === ee.file ? null : ee.line > 0 ? `${ee.file}:${ee.line}` : ee.file
```

#### 27. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L544` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L683-L686) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L544)

```diff
-       return "function" === typeof xx.isPropagationStopped ? xx.isPropagationStopped() : "undefined" !== typeof xx.cancelBubble && xx.cancelBubble
+       const Me = new Map(ee.map((ee => [Fe(ee).join("."), ee])));
+       if (0 === Me.size) return [];
+       const Pe = Ue([...Me.values()]);
+       return 0 === Pe[0].length ? [] : Pe
```

#### 28. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L548-L550` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L690) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L548-L550)

```diff
-       return xx.dataTransfer ? Array.prototype.some.call(xx.dataTransfer.types, (function(xx) {
-         return "Files" === xx || "application/x-moz-file" === xx
-       })) : !!xx.target && !!xx.target.files
+       return fe.map((Me => Me(ee)))
```

#### 29. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L554-L563` → after: `L695-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L695-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L695-L703) · [Before (L554-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L554-L563)

```diff
-       xx.preventDefault()
-     }
- 
-     function gx() {
-       for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-       return function(xx) {
-         for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
-         return Hx.some((function(Hx) {
-           return !wx(xx) && Hx && Hx.apply(void 0, [xx].concat(rx)), wx(xx)
-         }))
+       const Me = fe.map((Me => new Set(ee.map(Me)))),
+         Pe = Me.reduce(((ee, Me) => ee * Me.size), 1),
+         Be = Me.every(((ee, Me) => 1 === ee.size || ee.size === ge[Me]));
+       if (Pe === ee.length && Be) return [fe.filter(((ee, Pe) => 1 === Me[Pe].size)).map((Me => Me(ee[0])))];
+       let Ee = null;
+       for (let Ne = 0; Ne < fe.length; Ne++) {
+         if (1 === Me[Ne].size) continue;
+         const Pe = Ke(ee, fe[Ne]).flatMap(Ue);
+         (null === Ee || Pe.length < Ee.length) && (Ee = Pe)
```

#### 30. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L565-L612` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L705) · [Before (L565-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L565-L612)

```diff
-     }
- 
-     function Cx(xx) {
-       return "audio/*" === xx || "video/*" === xx || "image/*" === xx || "text/*" === xx || /\w+\/[-+.\w]+/g.test(xx)
-     }
- 
-     function kx(xx) {
-       return /^.*\.[\w]+$/.test(xx)
-     }
-     var yx = ["children"],
-       vx = ["open"],
-       xH = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       HH = ["refKey", "onChange", "onClick"];
- 
-     function OH(xx) {
-       return function(xx) {
- ... (32 more removed lines; see GitHub link above)
+       return Ee
```

#### 31. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L616-L619` → after: `L709-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L709-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L709-L713) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L616-L619)

```diff
-       if (xx) {
-         if ("string" === typeof xx) return hH(xx, Hx);
-         var Ox = Object.prototype.toString.call(xx).slice(8, -1);
-         return "Object" === Ox && xx.constructor && (Ox = xx.constructor.name), "Map" === Ox || "Set" === Ox ? Array.from(xx) : "Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox) ? hH(xx, Hx) : void 0
+       const Pe = new Map;
+       for (const fe of ee) {
+         var Be;
+         const ee = Me(fe);
+         Pe.set(ee, [...null !== (Be = Pe.get(ee)) && void 0 !== Be ? Be : [], fe])
```

#### 32. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L622` → after: `L717-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L717-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L717-L749) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L622)

```diff
- 
+   },
+   6189: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee,
+       g: () => Ne
+     });
+     var Be = Pe(59);
+     const fe = new WeakMap,
+       Ee = ee => {
+         var Me;
+         const Pe = ee.closest("[data-pad-slider]");
+         return Pe && null !== (Me = fe.get(Pe)) && void 0 !== Me ? Me : null
+       },
+       Ne = (ee, Me) => {
+         const Pe = (0, Be.useRef)(Me);
+         Pe.current = Me, (0, Be.useEffect)((() => {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L624-L626` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L751) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L624-L626)

```diff
-       (null == Hx || Hx > xx.length) && (Hx = xx.length);
-       for (var Ox = 0, rx = new Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
-       return rx
+       return Ne(ee, Me)
```

#### 34. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L630-L637` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L755) · [Before (L630-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L630-L637)

```diff
-       var Ox = Object.keys(xx);
-       if (Object.getOwnPropertySymbols) {
-         var rx = Object.getOwnPropertySymbols(xx);
-         Hx && (rx = rx.filter((function(Hx) {
-           return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
-         }))), Ox.push.apply(Ox, rx)
-       }
-       return Ox
+       return Ne(Ee(ee), Ee(Me))
```

#### 35. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L641-L647` → after: `L759-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L759-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L759-L768) · [Before (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L641-L647)

```diff
-       for (var Hx = 1; Hx < arguments.length; Hx++) {
-         var Ox = null != arguments[Hx] ? arguments[Hx] : {};
-         Hx % 2 ? cH(Object(Ox), !0).forEach((function(Hx) {
-           tH(xx, Hx, Ox[Hx])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : cH(Object(Ox)).forEach((function(Hx) {
-           Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
-         }))
+       var Me, Pe, Be, fe, Ee;
+       return {
+         textureOverrides: null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {},
+         modelOverrides: null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {},
+         skyBoxes: null !== (Be = ee.skyBoxes) && void 0 !== Be ? Be : {},
+         customCss: null !== (fe = ee.customCss) && void 0 !== fe ? fe : {
+           fontFaces: [],
+           classStyles: {}
+         },
+         animations: null !== (Ee = ee.animations) && void 0 !== Ee ? Ee : {}
```

#### 36. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L662-L1076` → after: `L773-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L773-L778) · [Before (L662-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L662-L1076)

```diff
-       if (null == xx) return {};
-       var Ox, rx, Kx = function(xx, Hx) {
-         if (null == xx) return {};
-         var Ox, rx, Kx = {},
-           hx = Object.keys(xx);
-         for (rx = 0; rx < hx.length; rx++) Ox = hx[rx], Hx.indexOf(Ox) >= 0 || (Kx[Ox] = xx[Ox]);
-         return Kx
-       }(xx, Hx);
-       if (Object.getOwnPropertySymbols) {
-         var hx = Object.getOwnPropertySymbols(xx);
-         for (rx = 0; rx < hx.length; rx++) Ox = hx[rx], Hx.indexOf(Ox) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Ox) && (Kx[Ox] = xx[Ox])
-       }
-       return Kx
-     }
-     var DH = (0, rx.forwardRef)((function(xx, Hx) {
-       var Ox = xx.children,
- ... (399 more removed lines; see GitHub link above)
+       if (ee === Me) return !0;
+       if ("object" !== typeof ee || "object" !== typeof Me || null === ee || null === Me || Array.isArray(ee) !== Array.isArray(Me)) return !1;
+       const Pe = ee,
+         Be = Me,
+         fe = Object.keys(Pe);
+       return fe.length === Object.keys(Be).length && fe.every((ee => Object.prototype.hasOwnProperty.call(Be, ee) && Ne(Pe[ee], Be[ee])))
```

#### 37. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1079-L1111` → after: `L794-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L794-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L794-L796) · [Before (L1079-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L1079-L1111)

```diff
-     function IH(xx, Hx) {
-       switch (Hx.type) {
-         case "focus":
-           return JH(JH({}, xx), {}, {
-             WU: !0
-           });
-         case "blur":
-           return JH(JH({}, xx), {}, {
-             WU: !1
-           });
-         case "openDialog":
-           return JH(JH({}, iH), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return JH(JH({}, xx), {}, {
- ... (17 more removed lines; see GitHub link above)
+     function Ne(ee) {
+       Ee = {
+         pack: ee.metaData.id === Be.b ? null : ee
```

#### 38. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L1115` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/123.js#L800-L802) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/123.js#L1115)

```diff
-     function jH() {}
+     function Qe(ee) {
+       return !(null === Ee || !(0, fe.e)(Ee.pack, ee)) && (Ee = null, !0)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4-L35` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L4-L17) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L4-L35)

```diff
-   6203: (xx, Hx, Ox) => {
-     function rx(xx) {
-       return rx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, rx(xx)
-     }
-     Object.defineProperty(Hx, "__esModule", {
-       value: !0
-     }), Hx.default = void 0;
-     var Kx = ox(Ox(1271)),
-       hx = function(xx, Hx) {
-         if (!Hx && xx && xx.__esModule) return xx;
-         if (null === xx || "object" !== rx(xx) && "function" !== typeof xx) return {
-           default: xx
- ... (16 more removed lines; see GitHub link above)
+   6094: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ke,
+       e: () => Ue,
+       g: () => ke
+     });
+     Pe(6098);
+     var Be = Pe(1355),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(1617),
+       Qe = (Pe(59), Pe(5298)),
+       Fe = Pe(1585),
+       ge = Pe(1456);
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L38-L43` → after: `L20-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L20-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L20-L51) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var Hx = new WeakMap,
-         Ox = new WeakMap;
-       return (Dx = function(xx) {
-         return xx ? Ox : Hx
-       })(xx)
+       let {
+         children: Me,
+         label: Pe,
+         className: fe,
+         circleInfoText: Qe,
+         disabled: Ue,
+         onLabelClick: Ke
+       } = ee;
+       const {
+         t: ke
+       } = (0, Be.A)(), ie = (0, ge.jsxs)("div", {
+         className: Ee()("Label", {
+           ClickableLabel: void 0 !== Ke
+         }),
+         onClick: Ke,
+         children: [ke(Pe), Qe && (0, ge.jsx)(Fe.c, {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L47-L49` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L55-L74) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L47-L49)

```diff
-       return xx && xx.__esModule ? xx : {
-         default: xx
-       }
+       let {
+         checked: Me,
+         setChecked: Pe,
+         disabled: Be = !1
+       } = ee;
+       return (0, ge.jsx)("div", {
+         className: "OtherInput ClickableOtherInput",
+         "data-pad-focusable": !0,
+         "aria-disabled": Be || void 0,
+         onClick: ee => {
+           Be || Pe(!Me)
+         },
+         children: (0, ge.jsx)(Qe.b, {
+           checked: Me,
+           onChange: ee => {
+             Pe(ee.target.checked)
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L52-L88` → after: `L77-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L77-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L77-L88) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L52-L88)

```diff
-     function ix(xx, Hx) {
-       var Ox = "undefined" !== typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
-       if (!Ox) {
-         if (Array.isArray(xx) || (Ox = function(xx, Hx) {
-             if (!xx) return;
-             if ("string" === typeof xx) return Xx(xx, Hx);
-             var Ox = Object.prototype.toString.call(xx).slice(8, -1);
-             "Object" === Ox && xx.constructor && (Ox = xx.constructor.name);
-             if ("Map" === Ox || "Set" === Ox) return Array.from(xx);
-             if ("Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox)) return Xx(xx, Hx)
-           }(xx)) || Hx && xx && "number" === typeof xx.length) {
-           Ox && (xx = Ox);
-           var rx = 0,
-             Kx = function() {};
-           return {
-             s: Kx,
- ... (21 more removed lines; see GitHub link above)
+     function ke(ee) {
+       let {
+         checked: Me,
+         setChecked: Pe,
+         disabled: Be
+       } = ee;
+       return (0, ge.jsx)("div", {
+         className: Ee()("SwitchContainer", {
+           SwitchContainerDisabled: Be
+         }),
+         onClick: () => {
+           Be || Pe(!Me)
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L90-L92` → after: `L90-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L90-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L90-L145) · [Before (L90-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L90-L92)

```diff
-         n: function() {
-           var xx = Ox.next();
-           return cx = xx.done, xx
+         children: (0, ge.jsx)(Qe.b, {
+           className: "SwitchCheckbox",
+           checked: Me,
+           onChange: ee => {
+             Pe(ee.target.checked)
+           },
+           disabled: !!Be
+         })
+       })
+     }
+   },
+   6104: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => ge
+     });
+     var Be = Pe(1251),
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L94-L95` → after: `L147-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L147-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L147-L160) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L94-L95)

```diff
-         e: function(xx) {
-           Jx = !0, hx = xx
+         disabled: Ee
+       } = ee;
+       const {
+         t: Fe
+       } = (0, Ne.A)(), ge = Pe();
+       return (0, Qe.jsxs)("div", {
+         className: fe()("PluginCard", {
+           PluginCardEnabled: ge,
+           PluginCardDisabledForm: Ee
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": Ee || void 0,
+         onClick: () => {
+           Ee || Be(!ge)
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L97-L103` → after: `L162-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L162-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L162-L199) · [Before (L97-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L97-L103)

```diff
-         f: function() {
-           try {
-             cx || null == Ox.return || Ox.return()
-           } finally {
-             if (Jx) throw hx
-           }
-         }
+         children: [(0, Qe.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, Qe.jsx)("img", {
+             src: `/textures/games/classic/customGames/${Me}.png`,
+             alt: Me
+           })
+         }), (0, Qe.jsxs)("div", {
+           className: "PluginCardBody",
+           children: [(0, Qe.jsx)("div", {
+             className: "PluginCardTitle",
+             children: Fe(Ke[Me])
+           }), (0, Qe.jsx)("div", {
+             className: "PluginCardDescription",
+             children: Fe(ke[Me])
+           })]
+         }), (0, Qe.jsx)("span", {
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L107-L110` → after: `L230-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L230-L244) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L107-L110)

```diff
-     function Xx(xx, Hx) {
-       (null == Hx || Hx > xx.length) && (Hx = xx.length);
-       for (var Ox = 0, rx = new Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
-       return rx
+     function ge(ee) {
+       let {
+         allowed: Me,
+         notAllowed: Pe
+       } = ee;
+       return (0, Qe.jsxs)("ul", {
+         className: "PolicyList",
+         children: [Me.map((ee => (0, Qe.jsx)(Fe, {
+           textKey: ee,
+           allowed: !0
+         }, ee))), Pe.map((ee => (0, Qe.jsx)(Fe, {
+           textKey: ee,
+           allowed: !1
+         }, ee)))]
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L113-L117` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L266-L269) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L113-L117)

```diff
-     function Ix(xx, Hx) {
-       for (var Ox = 0; Ox < Hx.length; Ox++) {
-         var rx = Hx[Ox];
-         rx.enumerable = rx.enumerable || !1, rx.configurable = !0, "value" in rx && (rx.writable = !0), Object.defineProperty(xx, rx.key, rx)
-       }
+     function Oe(ee) {
+       return (0, Ne.createPortal)((0, me.jsx)(Ke.e, {
+         ...ee
+       }), document.body)
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L120-L123` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L274-L295) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L120-L123)

```diff
-     function jx(xx, Hx) {
-       return jx = Object.setPrototypeOf || function(xx, Hx) {
-         return xx.__proto__ = Hx, xx
-       }, jx(xx, Hx)
+     function Ze(ee) {
+       let {
+         onScrolledToEnd: Me
+       } = ee;
+       const Pe = (0, Be.useRef)(null),
+         {
+           after: fe
+         } = (0, ie.b)(Pe, "y");
+       return (0, Be.useEffect)((() => {
+         fe || null === Me || void 0 === Me || Me()
+       }), [fe, Me]), (0, me.jsx)("div", {
+         ref: Pe,
+         className: Ee()("PublishingPolicyRows", {
+           PublishingPolicyRowsMoreBelow: fe
+         }),
+         tabIndex: 0,
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L127-L148` → after: `L299-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L299-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L299-L343) · [Before (L127-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L127-L148)

```diff
-       var Hx = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (xx) {
-           return !1
-         }
-       }();
-       return function() {
-         var Ox, Kx = fx(xx);
-         if (Hx) {
-           var hx = fx(this).constructor;
-           Ox = Reflect.construct(Kx, arguments, hx)
-         } else Ox = Kx.apply(this, arguments);
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onAnswer: Me
+       } = ee;
+       const [Pe, fe] = (0, Be.useState)(!1), [Ee, Ne] = (0, Be.useState)(!1), Qe = (0, Be.useCallback)((() => {
+         Ne(!0)
+       }), []);
+       return (0, me.jsx)(Oe, {
+         close: () => {
+           Me(!1)
+         },
+         disableExitButton: !0,
+         body: (0, me.jsxs)(Ke.j, {
+           className: "PublishingPolicyPopup",
+           title: "worldBuilder:publishingPolicy",
+           padStartsOn: "content",
+           confirm: {
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L152-L153` → after: `L399-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L399-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L399-L428) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L152-L153)

```diff
-       if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return xx
+       let {
+         icon: Me,
+         title: Pe,
+         disabled: Be,
+         children: fe
+       } = ee;
+       return (0, Se.jsxs)("div", {
+         className: ie()("ManageCard", {
+           ManageCardDisabled: Be
+         }),
+         children: [(0, Se.jsxs)("div", {
+           className: "ManageCardHead",
+           children: [(0, Se.jsx)("div", {
+             className: "ManageCardIcon",
+             children: (0, Se.jsx)(Ue.c, {
+               name: Me
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L157-L183` → after: `L432-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L432-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L432-L513) · [Before (L157-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L157-L183)

```diff
-       return fx = Object.setPrototypeOf ? Object.getPrototypeOf : function(xx) {
-         return xx.__proto__ || Object.getPrototypeOf(xx)
-       }, fx(xx)
-     }
- 
-     function Tx(xx, Hx, Ox) {
-       return Hx in xx ? Object.defineProperty(xx, Hx, {
-         value: Ox,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : xx[Hx] = Ox, xx
-     }
-     var ax = {
-         orientation: {
-           horizontal: {
- ... (11 more removed lines; see GitHub link above)
+       let {
+         label: Me,
+         caption: Pe,
+         children: Be
+       } = ee;
+       return (0, Se.jsxs)("div", {
+         className: "ManageStackedField",
+         children: [(0, Se.jsx)("div", {
+           className: "ManageStackedFieldLabel",
+           children: Me
+         }), Be, Pe && (0, Se.jsx)("div", {
+           className: "ManageStackedFieldCaption",
+           children: Pe
+         })]
+       })
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L185-L198` → after: `L515-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L515-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L515-L697) · [Before (L185-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L185-L198)

```diff
-       },
-       Px = function(xx) {
-         ! function(xx, Hx) {
-           if ("function" !== typeof Hx && null !== Hx) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(xx, "prototype", {
-             value: Object.create(Hx && Hx.prototype, {
-               constructor: {
-                 value: xx,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), Hx && jx(xx, Hx)
+       };
+       return (0, Se.jsxs)(Se.Fragment, {
+         children: [!1 === Be.schematicContainsSpawnBlock && (0, Se.jsx)("div", {
+           className: "ManageWarningBanner",
+           children: Fe("worldBuilder:mustContainSpawnBlock")
+         }), (0, Se.jsxs)("div", {
+           className: "ManageSettingsGrid",
+           children: [(0, Se.jsxs)(re, {
+             icon: "globe",
+             title: Fe("worldBuilder:worldRulesSection"),
+             disabled: !Ne,
+             children: [(0, Se.jsx)(De, {
+               label: Fe("classic:defaultGamemode"),
+               caption: Fe("classic:defaultGamemodeDescription"),
+               disabled: ge,
+               children: (0, Se.jsx)(ue.c, {
+ ... (167 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L200` → after: `L699-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L699-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L699-L706) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L200)

```diff
-         var Hx, Ox, rx, hx = Nx(cx);
+       if (Math.ceil(.75 * fe.length) > Be) throw new We;
+       return {
+         base64Jpg: fe,
+         heavilyCompressed: Ee < ye
+       }
+     }
+     class Ce extends Error {}
+     class We extends Error {}
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L202-L217` → after: `L708-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L708-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L708-L795) · [Before (L202-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L202-L217)

```diff
-         function cx(xx, Hx) {
-           var Ox;
-           return function(xx, Hx) {
-             if (!(xx instanceof Hx)) throw new TypeError("Cannot call a class as a function")
-           }(this, cx), Tx(Ax(Ox = hx.call(this, xx, Hx)), "handleFormat", (function(xx) {
-             var Hx = Ox.props.format;
-             return Hx ? Hx(xx) : xx
-           })), Tx(Ax(Ox), "handleUpdate", (function() {
-             if (Ox.slider) {
-               var xx = Ox.props.orientation,
-                 Hx = (0, tx.capitalize)(ax.orientation[xx].dimension),
-                 rx = Ox.slider["offset".concat(Hx)],
-                 Kx = Ox.handle["offset".concat(Hx)];
-               Ox.setState({
-                 limit: rx - Kx,
-                 grab: Kx / 2
+     function Ye(ee) {
+       var Me;
+       let {
+         schematicId: Pe,
+         hasReadUploadPolicy: fe,
+         onPolicyValidationError: Fe,
+         onThumbnailReady: ge
+       } = ee;
+       const {
+         t: ke
+       } = (0, Qe.A)(), [de, me] = (0, Be.useState)(null), [Oe, Re] = (0, Be.useState)(""), [ue, Ze] = (0, Be.useState)(""), [re, Ie] = (0, Be.useState)(!0), [De, be] = (0, Be.useState)(!1), ve = (0, Be.useRef)(!1), [ne, Ae] = (0, Be.useState)(null), [ae, oe] = (0, Be.useState)(!1 … [truncated]
+         getRootProps: Ge,
+         getInputProps: Ve,
+         isDragActive: ye
+       } = (0, Je.e)({
+         accept: {
+ ... (72 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L220-L352` → after: `L829-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L829-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L829-L841) · [Before (L220-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L220-L352)

```diff
-           })), Tx(Ax(Ox), "handleStart", (function(xx) {
-             var Hx = Ox.props.onChangeStart;
-             document.addEventListener("mousemove", Ox.handleDrag), document.addEventListener("mouseup", Ox.handleEnd), Ox.setState({
-               active: !0
-             }, (function() {
-               Hx && Hx(xx)
-             }))
-           })), Tx(Ax(Ox), "handleDrag", (function(xx) {
-             xx.stopPropagation();
-             var Hx = Ox.props.onChange,
-               rx = xx.target,
-               Kx = rx.className,
-               hx = rx.classList,
-               cx = rx.dataset;
-             if (Hx && "rangeslider__labels" !== Kx) {
-               var Jx = Ox.position(xx);
- ... (117 more removed lines; see GitHub link above)
+           }), ke("thumbnail:setAsThumbnailOnceApproved")]
+         }), ae && (0, Se.jsx)("div", {
+           className: "ThumbnailUploadWarning",
+           children: ke("thumbnail:heavyCompressionWarning")
+         }), ne && (0, Se.jsx)("div", {
+           className: "ThumbnailUploadError",
+           children: ne
+         }), (0, Se.jsx)(Ee.o, {
+           disabled: De,
+           className: "ThumbnailUploadButton",
+           onClick: async () => {
+             if (Xe(!0), !ve.current && de && He && fe) {
+               ve.current = !0, be(!0), Ae(null);
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L354-L368` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L843) · [Before (L354-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L354-L368)

```diff
-                 for (dx.s(); !(ux = dx.n()).done;) {
-                   var Gx = ux.value,
-                     bx = this.getPositionFromValue(Gx),
-                     Mx = this.coordinates(bx),
-                     Qx = Tx({}, Nx, "".concat(Mx.label, "px"));
-                   Yx.push((0, Sx.jsx)("li", {
-                     className: (0, Kx.default)("rangeslider__label-item"),
-                     "data-value": Gx,
-                     onMouseDown: this.handleDrag,
-                     onTouchStart: this.handleStart,
-                     onTouchEnd: this.handleEnd,
-                     style: Qx,
-                     children: this.props.labels[Gx]
-                   }, Gx))
-                 }
+                 await ge(de.base64Jpg, xe, re ? Pe : null)
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L370` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L845) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L370)

```diff
-                 dx.e(mx)
+                 Ae(ee.errorMessageForUser ? ke(ee.errorMessageForUser, ee.errorMessageTranslationParams) : ke("thumbnail:failedToUploadImage"))
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L372` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L847) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L372)

```diff
-                 dx.f()
+                 ve.current = !1, be(!1)
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L374-L377` → after: `L849-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L849-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L849-L929) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L374-L377)

```diff
-             }
-             return (0, Sx.jsxs)("div", {
-               ref: function(Hx) {
-                 xx.slider = Hx
+             } else fe || Fe()
+           },
+           children: ke(De ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
+         })]
+       })
+     }
+     const Te = 2e3;
+ 
+     function xe(ee) {
+       let {
+         schematicId: Me,
+         ownedThumbnailCount: Pe,
+         onClose: fe,
+         onThumbnailReady: Ee
+       } = ee;
+       const {
+ ... (65 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L379-L465` → after: `L931-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L931-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L931-L960) · [Before (L379-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L379-L465)

```diff
-               className: (0, Kx.default)("rangeslider", "rangeslider-".concat(rx), {
-                 "rangeslider-reverse": Jx
-               }, hx),
-               onMouseDown: this.handleDrag,
-               onMouseUp: this.handleEnd,
-               onTouchStart: this.handleStart,
-               onTouchEnd: this.handleEnd,
-               "aria-valuemin": Dx,
-               "aria-valuemax": ox,
-               "aria-valuenow": Ox,
-               "aria-orientation": rx,
-               children: [(0, Sx.jsx)("div", {
-                 className: "rangeslider__fill",
-                 style: Px
-               }), (0, Sx.jsxs)("div", {
-                 ref: function(Hx) {
- ... (71 more removed lines; see GitHub link above)
+               onThumbnailReady: async (ee, Me, Pe) => {
+                 await Ee(ee, Me, Pe), de(!0), Ze.current = setTimeout(fe, Te)
+               }
+             })]
+           }), (0, Se.jsxs)("div", {
+             className: "ThumbnailUploadPolicy",
+             children: [(0, Se.jsx)("h3", {
+               className: "ThumbnailUploadPolicyTitle",
+               children: Ne("thumbnail:uploadPolicy")
+             }), (0, Se.jsx)(Ge.e, {
+               allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
+               notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
+             }), (0, Se.jsxs)("label", {
+               className: ie()("ThumbnailUploadCheckbox Policy", {
+                 ValidationError: Re && !me
+               }),
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L471` → after: `L963-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L963-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L963-L1069) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L471)

```diff
-     function Kx() {}
+     function He(ee) {
+       let {
+         imageUrl: Me,
+         thumbnailName: Pe,
+         onClose: Be
+       } = ee;
+       const {
+         t: fe
+       } = (0, Qe.A)();
+       return (0, Se.jsxs)("div", {
+         className: "ThumbnailDeleteConfirm",
+         children: [(0, Se.jsx)("div", {
+           className: "ThumbnailDeleteConfirmTitle",
+           children: fe("thumbnail:deleteThumbnail")
+         }), (0, Se.jsxs)("div", {
+           className: "ThumbnailDeleteConfirmImageContainer",
+ ... (91 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L473-L478` → after: `L1071-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1071-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1071-L1076) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L473-L478)

```diff
-     function hx() {}
-     hx.resetWarningCache = Kx, xx.exports = function() {
-       function xx(xx, Hx, Ox, Kx, hx, cx) {
-         if (cx !== rx) {
-           var Jx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Jx.name = "Invariant Violation", Jx
+     function je(ee) {
+       var Me;
+       let {
+         rejected: {
+           thumbnail: Pe,
+           rejection: Be
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L483` → after: `L1186-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1186-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1186-L1201) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L483)

```diff
-         return xx
+         ye.current = Date.now(), Ce.current = null;
+         const ee = Le.current;
+         Le.current = null, Te({
+           text: de("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), Ae.e.setSchematicThumbnail(me, Ne.schematicId, ee).then((() => {
+           Re.current && (Te({
+             text: de("thumbnail:thumbnailUpdated"),
+             type: "success"
+           }, !0), Ve.current = ee, ge("customThumbnailId", ee), ge("customThumbnailBlurhash", void 0), ge("customThumbnailVariants", void 0))
+         })).catch((ee => {
+           Re.current && (Te({
+             text: ee.errorMessageForUser ? de(ee.errorMessageForUser, ee.errorMessageTranslationParams) : de("thumbnail:failedToSetThumbnail"),
+             type: "error"
+           }, !0), Xe(Ve.current))
+         }))
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L485-L509` → after: `L1203-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1203-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1203-L1361) · [Before (L485-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L485-L509)

```diff
-       xx.isRequired = xx;
-       var Ox = {
-         array: xx,
-         bigint: xx,
-         bool: xx,
-         func: xx,
-         number: xx,
-         object: xx,
-         string: xx,
-         symbol: xx,
-         any: xx,
-         arrayOf: Hx,
-         element: xx,
-         elementType: xx,
-         instanceOf: Hx,
-         node: xx,
- ... (9 more removed lines; see GitHub link above)
+ 
+       function je(ee) {
+         Xe(ee), Le.current = ee;
+         const Me = Date.now() - ye.current;
+         Me >= 1e3 ? pe() : (Te({
+           text: de("thumbnail:settingThumbnail"),
+           type: "info"
+         }, !1), Ce.current || (Ce.current = setTimeout((() => {
+           pe()
+         }), 1e3 - Me)))
+       }
+       return (0, Be.useEffect)((() => {
+         !1 === Oe && qe()
+       }), [Oe, qe]), (0, Se.jsxs)("div", {
+         className: "BloxdForm ThumbnailSection",
+         children: [(0, Se.jsxs)("div", {
+ ... (143 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L511-L537` → after: `L1363-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1363-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1363-L1405) · [Before (L511-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L511-L537)

```diff
-   },
-   6157: (xx, Hx, Ox) => {
-     xx.exports = Ox(6162)()
-   },
-   6171: xx => {
-     xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   6210: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => Yx
-     });
-     var rx = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function xx(xx, Hx) {
-           var Ox = -1;
- ... (11 more removed lines; see GitHub link above)
+     var MM = Pe(2535),
+       PM = Pe(6149),
+       BM = Pe(6157),
+       fM = Pe(6195);
+ 
+     function EM(ee) {
+       let {
+         schematicData: Me,
+         setTexturePack: Pe,
+         initializeTexturePack: fe,
+         publishFormEnabled: Ee
+       } = ee;
+       const {
+         t: Ne
+       } = (0, Qe.A)(), [Fe, ge] = (0, Be.useState)(null), [Ue, Ke] = (0, Be.useState)(null), [ke, de] = (0, Be.useState)(!1), me = (0, ae.b)(), Oe = Ee && !ke, Re = Me.customTexturePackKey;
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L539-L583` → after: `L1407-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1407-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1407-L1426) · [Before (L539-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L539-L583)

```diff
-             enumerable: !0,
-             configurable: !0
-           }), Hx.prototype.get = function(Hx) {
-             var Ox = xx(this.__entries__, Hx),
-               rx = this.__entries__[Ox];
-             return rx && rx[1]
-           }, Hx.prototype.set = function(Hx, Ox) {
-             var rx = xx(this.__entries__, Hx);
-             ~rx ? this.__entries__[rx][1] = Ox : this.__entries__.push([Hx, Ox])
-           }, Hx.prototype.delete = function(Hx) {
-             var Ox = this.__entries__,
-               rx = xx(Ox, Hx);
-             ~rx && Ox.splice(rx, 1)
-           }, Hx.prototype.has = function(Hx) {
-             return !!~xx(this.__entries__, Hx)
-           }, Hx.prototype.clear = function() {
- ... (29 more removed lines; see GitHub link above)
+             children: (0, Se.jsx)("div", {
+               className: "TexturePackName",
+               children: "No Override"
+             })
+           }), Object.values(MM.o).map((ee => (0, Se.jsx)(BM.g, {
+             id: ee,
+             isSelected: ee === Fe,
+             setSelected: ue,
+             disabled: !Oe
+           }, ee)))]
+         }), Fe === MM.o.CUSTOM && (0, Se.jsx)(fM.b, {
+           folderName: Ue,
+           onTexturePackUpdated: ue,
+           disabled: !Oe,
+           maxFileSizeMb: 25,
+           packOwner: "customGame"
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L585-L586` → after: `L1428-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1428-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1428-L1449) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L585-L586)

```diff
-             function Jx() {
-               cx(hx)
+     function QM(ee) {
+       var Me;
+       let {
+         gameCategory: Pe,
+         setGameCategory: Be,
+         disabled: fe
+       } = ee;
+       const Ne = null !== (Me = (0, de.xb)(Pe)) && void 0 !== Me ? Me : "other";
+       return (0, Se.jsxs)("div", {
+         className: "GameCategoryPicker",
+         children: [(0, Se.jsx)(Re.e, {
+           label: "worldBuilder:gameCategoryGroup",
+           className: "GameCategoryGroup",
+           disabled: fe,
+           children: (0, Se.jsx)(ue.c, {
+             options: de.jb.map((ee => ({
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L589-L595` → after: `L1471-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1471-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1471-L1518) · [Before (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L589-L595)

```diff
-             function tx() {
-               var xx = Date.now();
-               if (Ox) {
-                 if (xx - Kx < 2) return;
-                 rx = !0
-               } else Ox = !0, rx = !1, setTimeout(Jx, Hx);
-               Kx = xx
+     function gM(ee) {
+       let {
+         editor: Me,
+         onClose: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Qe.A)(), {
+         schematicData: fe,
+         updateSchematicData: Ee,
+         publishFormEnabled: Fe,
+         formEnabled: ge
+       } = Me;
+       return (0, Se.jsxs)(Se.Fragment, {
+         children: [(0, Se.jsxs)(re, {
+           icon: "pen-to-square",
+ ... (32 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L597-L641` → after: `L1520-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1520-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1520-L1534) · [Before (L597-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L597-L641)

```diff
-             return tx
-           }(this.refresh.bind(this), 20)
-         }
-         return xx.prototype.addObserver = function(xx) {
-           ~this.observers_.indexOf(xx) || this.observers_.push(xx), this.connected_ || this.connect_()
-         }, xx.prototype.removeObserver = function(xx) {
-           var Hx = this.observers_,
-             Ox = Hx.indexOf(xx);
-           ~Ox && Hx.splice(Ox, 1), !Hx.length && this.connected_ && this.disconnect_()
-         }, xx.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, xx.prototype.updateObservers_ = function() {
-           var xx = this.observers_.filter((function(xx) {
-             return xx.gatherActive(), xx.hasActive()
-           }));
-           return xx.forEach((function(xx) {
- ... (29 more removed lines; see GitHub link above)
+           }), (0, Se.jsx)(FM.h, {})]
+         }), (0, Se.jsx)(be, {
+           schematicData: fe,
+           updateSchematicData: Ee,
+           publishFormEnabled: Fe,
+           formEnabled: ge
+         }), !0 === fe.gamePublished && (0, Se.jsx)(re, {
+           icon: "palette",
+           title: Be("worldBuilder:texturePackSection"),
+           disabled: !ge,
+           children: (0, Se.jsx)(EM, {
+             schematicData: fe,
+             setTexturePack: Me.setTexturePack,
+             initializeTexturePack: Me.initializeTexturePack,
+             publishFormEnabled: Fe
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L643-L649` → after: `L1536-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1536-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1536-L1538) · [Before (L643-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L643-L649)

```diff
-         }
-         return xx
-       },
-       ox = function(xx) {
-         return xx && xx.ownerDocument && xx.ownerDocument.defaultView || hx
-       },
-       ix = fx(0, 0, 0, 0);
+         })]
+       })
+     }
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L652` → after: `L1541-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1541-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1541-L1579) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L652)

```diff
-       return parseFloat(xx) || 0
+       let {
+         editor: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Qe.A)(), {
+         schematicData: Be,
+         formEnabled: fe,
+         hasUnsavedChanges: Ne,
+         publishSuspendedUntil: Ke
+       } = Me, ke = (0, le.f)(), ie = !0 === Be.gamePublished ? Ke : null, de = fe && Ne && null === ie;
+       return (0, Se.jsxs)("footer", {
+         className: "SchematicPageFooter",
+         children: [null !== ie && (0, Se.jsx)("div", {
+           className: "SchematicPageFooterNotice",
+           children: ke(ie)
+ ... (23 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L656-L659` → after: `L1583-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1583-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1583-L1625) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L656-L659)

```diff
-       for (var Hx = [], Ox = 1; Ox < arguments.length; Ox++) Hx[Ox - 1] = arguments[Ox];
-       return Hx.reduce((function(Hx, Ox) {
-         return Hx + Xx(xx["border-" + Ox + "-width"])
-       }), 0)
+       let {
+         schematic: Me,
+         onSchematicUpdate: Pe,
+         onClose: fe,
+         inSourceWorld: Ne,
+         presetGameCategory: Fe
+       } = ee;
+       const {
+         t: ge
+       } = (0, Qe.A)();
+ 
+       function Ue() {
+         null === fe || void 0 === fe || fe()
+       }
+       const Ke = (0, NM.b)(Me, {
+         onNavigateAway: Ue,
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L663-L686` → after: `L1629-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1629-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1629-L1647) · [Before (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L663-L686)

```diff
-       var Hx = xx.clientWidth,
-         Ox = xx.clientHeight;
-       if (!Hx && !Ox) return ix;
-       var rx = ox(xx).getComputedStyle(xx),
-         Kx = function(xx) {
-           for (var Hx = {}, Ox = 0, rx = ["top", "right", "bottom", "left"]; Ox < rx.length; Ox++) {
-             var Kx = rx[Ox],
-               hx = xx["padding-" + Kx];
-             Hx[Kx] = Xx(hx)
-           }
-           return Hx
-         }(rx),
-         hx = Kx.left + Kx.right,
-         cx = Kx.top + Kx.bottom,
-         Jx = Xx(rx.width),
-         tx = Xx(rx.height);
- ... (8 more removed lines; see GitHub link above)
+       let {
+         schematic: Me,
+         onSchematicUpdate: Pe,
+         onClose: Be,
+         inSourceWorld: Ee,
+         presetGameCategory: Ne
+       } = ee;
+       fe.NotificationProvider.showCustomPopup({
+         body: ee => (0, Se.jsx)(KM, {
+           schematic: Me,
+           onSchematicUpdate: Pe,
+           onClose: ee,
+           inSourceWorld: Ee,
+           presetGameCategory: Ne
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L688-L692` → after: `L1649-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1649-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1649-L1663) · [Before (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L688-L692)

```diff
-     var Nx = "undefined" !== typeof SVGGraphicsElement ? function(xx) {
-       return xx instanceof ox(xx).SVGGraphicsElement
-     } : function(xx) {
-       return xx instanceof ox(xx).SVGElement && "function" === typeof xx.getBBox
-     };
+   },
+   6106: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ie
+     });
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(1355),
+       Ne = Pe(1585),
+       Qe = Pe(1702),
+       Fe = Pe(1617),
+       ge = Pe(1576),
+       Ue = Pe(6110),
+       Ke = Pe(6118),
+       ke = Pe(1456);
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L695-L698` → after: `L1666-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1666-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1666-L1731) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L695-L698)

```diff
-       return Kx ? Nx(xx) ? function(xx) {
-         var Hx = xx.getBBox();
-         return fx(0, 0, Hx.width, Hx.height)
-       }(xx) : jx(xx) : ix
+       let {
+         editor: Me,
+         className: Pe,
+         publishRefusal: Be = null
+       } = ee;
+       const {
+         t: ie
+       } = (0, Ee.A)(), {
+         schematicData: de,
+         formEnabled: me,
+         publishFormEnabled: Oe,
+         publishSuspendedUntil: Re
+       } = Me, ue = !me || !Oe, Ze = (0, Ke.f)();
+       return (0, ke.jsxs)("div", {
+         className: fe()("PublishButtonContainer", Pe),
+         children: [Me.canEditSourceWorld && (0, ke.jsxs)(Qe.h, {
+ ... (50 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L701` → after: `L1771-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1771-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1771-L1803) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L701)

```diff
-     function fx(xx, Hx, Ox, rx) {
+     function Qe() {
+       let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: Me
+       } = (0, Ne.c)(), [Pe, Ee] = (0, Be.useState)((() => ({
+         loading: ee && Me.isLoggedIn(),
+         eligibility: null
+       })));
+       if ((0, Be.useEffect)((() => {
+           if (!ee || !Me.isLoggedIn()) return void Ee({
+             loading: !1,
+             eligibility: null
+           });
+           let Pe = !1;
+           return fe.e.getCreatorEligibility(Me).then((ee => {
+             Pe || Ee({
+ ... (17 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L703-L706` → after: `L1805-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1805-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1805-L1809) · [Before (L703-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L703-L706)

```diff
-         x: xx,
-         y: Hx,
-         width: Ox,
-         height: rx
+         loading: Pe.loading,
+         eligibility: {
+           thumbnailUploadWait: null !== Fe && Fe.until > Qe ? Fe : null,
+           publishSuspendedUntil: null !== ge && ge > Qe ? ge : null
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L709-L742` → after: `L1812-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1812-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1812-L1821) · [Before (L709-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L709-L742)

```diff
-     var Tx = function() {
-         function xx(xx) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = fx(0, 0, 0, 0), this.target = xx
-         }
-         return xx.prototype.isActive = function() {
-           var xx = Ax(this.target);
-           return this.contentRect_ = xx, xx.width !== this.broadcastWidth || xx.height !== this.broadcastHeight
-         }, xx.prototype.broadcastRect = function() {
-           var xx = this.contentRect_;
-           return this.broadcastWidth = xx.width, this.broadcastHeight = xx.height, xx
-         }, xx
-       }(),
-       ax = function(xx, Hx) {
-         var Ox = function(xx) {
-           var Hx = xx.x,
-             Ox = xx.y,
- ... (18 more removed lines; see GitHub link above)
+ 
+     function Fe() {
+       const {
+         t: ee,
+         selectedLanguage: Me
+       } = (0, Ee.A)();
+       return (Pe, Be) => ee(Pe, {
+         date: (0, Ee.e)(Me.code, Pe, Be, {
+           dateStyle: "medium",
+           timeStyle: "short"
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L744-L769` → after: `L1823-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1823-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1823-L1967) · [Before (L744-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L744-L769)

```diff
-       },
-       Px = function() {
-         function xx(xx, Hx, Ox) {
-           if (this.activeObservations_ = [], this.observations_ = new rx, "function" !== typeof xx) throw new TypeError("The callback provided as parameter 1 is not a function.");
-           this.callback_ = xx, this.controller_ = Hx, this.callbackCtx_ = Ox
-         }
-         return xx.prototype.observe = function(xx) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
-             if (!(xx instanceof ox(xx).Element)) throw new TypeError('parameter 1 is not of type "Element".');
-             var Hx = this.observations_;
-             Hx.has(xx) || (Hx.set(xx, new Tx(xx)), this.controller_.addObserver(this), this.controller_.refresh())
-           }
-         }, xx.prototype.unobserve = function(xx) {
-           if (!arguments.length) throw new TypeError("1 argument required, but only 0 present.");
-           if ("undefined" !== typeof Element && Element instanceof Object) {
- ... (10 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function ge() {
+       const {
+         t: ee,
+         selectedLanguage: Me
+       } = (0, Ee.A)();
+       return Pe => {
+         const Be = "worldBuilder:publishSuspended";
+         return ee(Be, {
+           date: (0, Ee.e)(Me.code, Be, Pe, {
+             dateStyle: "medium",
+             timeStyle: "short",
+             timeZone: "UTC"
+           })
+ ... (129 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L771-L796` → after: `L1969-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1969-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1969-L1989) · [Before (L771-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L771-L796)

```diff
-         }, xx.prototype.broadcastActive = function() {
-           if (this.hasActive()) {
-             var xx = this.callbackCtx_,
-               Hx = this.activeObservations_.map((function(xx) {
-                 return new ax(xx.target, xx.broadcastRect())
-               }));
-             this.callback_.call(xx, Hx, xx), this.clearActive()
-           }
-         }, xx.prototype.clearActive = function() {
-           this.activeObservations_.splice(0)
-         }, xx.prototype.hasActive = function() {
-           return this.activeObservations_.length > 0
-         }, xx
-       }(),
-       zx = "undefined" !== typeof WeakMap ? new WeakMap : new rx,
-       Wx = function xx(Hx) {
- ... (10 more removed lines; see GitHub link above)
+         },
+         askingPublishingPolicy: Je,
+         answerPublishingPolicy: function(ee) {
+           Xe(!1), ee && xe(!0, Qe.G)
+         },
+         editSourceWorld: function() {
+           ae("Loading"), ke.c.getSourceWorld(ve.schematicId).then((ee => {
+             Ue.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, ge.k)("other"), be((0, fe.e)("classic", ee)), null === Ze || void 0 === Ze || Ze()
+           })).catch((ee => {
+             console.error("Failed to get source world:", ee), ae("Error"), setTimeout((() => {
+               ae("Enter")
+             }), 1e3)
+           }))
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L798-L800` → after: `L1991-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1991-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/124.js#L1991-L1993) · [Before (L798-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/124.js#L798-L800)

```diff
-     }));
-     const Yx = "undefined" !== typeof hx.ResizeObserver ? hx.ResizeObserver : Wx
-   }
+     }
+   },
+   6098: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125, 721];
+ export const ids = [125];
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L366` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L4-L366)

```diff
-   6162: (xx, Hx, Ox) => {
-     var rx = Ox(6171);
- 
-     function Kx() {}
- 
-     function hx() {}
-     hx.resetWarningCache = Kx, xx.exports = function() {
-       function xx(xx, Hx, Ox, Kx, hx, cx) {
-         if (cx !== rx) {
-           var Jx = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Jx.name = "Invariant Violation", Jx
-         }
-       }
- 
-       function Hx() {
-         return xx
- ... (347 more removed lines; see GitHub link above)
+   38803: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L370-L378` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L8-L29) · [Before (L370-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L370-L378)

```diff
-     var rx = Ox(64),
-       Kx = Ox(29);
- 
-     function hx(xx, Hx) {
-       var Ox;
-       const [hx, cx] = (0, rx.useState)(null !== (Ox = Kx.g.getItem(xx)) && void 0 !== Ox ? Ox : Hx);
-       return [hx, Hx => {
-         Kx.g.setItem(xx, Hx), cx(Hx)
-       }]
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(59),
+       Ne = Pe(5555),
+       Qe = Pe(1456);
+ 
+     function Fe(ee) {
+       let {
+         locked: Me,
+         children: Pe
+       } = ee;
+       const Be = (0, Ee.useRef)(null),
+         Fe = (0, Ne.b)(Be, "y");
+       return (0, Qe.jsx)("div", {
+         ref: Be,
+         className: fe()("CreateCustomLobbyBody", {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L381` → after: `L32-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L32-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L32-L170) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L381)

```diff
-   7981: (xx, Hx, Ox) => {
+   38958: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       showFirstWorldSetupPopup: () => me
+     });
+     Pe(6098), Pe(38787);
+     var Be = Pe(5607),
+       fe = Pe(59),
+       Ee = Pe(5564),
+       Ne = Pe(1355),
+       Qe = Pe(1605),
+       Fe = Pe(38803),
+       ge = Pe(6104),
+       Ue = Pe(1702),
+       Ke = Pe(4956),
+       ke = Pe(38795),
+       ie = Pe(5599),
+ ... (123 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L386-L392` → after: `L174-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L174-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L174-L269) · [Before (L386-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L386-L392)

```diff
-     var rx = Ox(29);
-     const Kx = "shaderPack";
-     async function hx() {
-       var xx;
-       let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
-     }
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(5607),
+       Ne = Pe(1355),
+       Qe = Pe(1456);
+     const Fe = [...Ee.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function ge(ee) {
+       const {
+         disabled: Me,
+         hideWrapper: Pe
+       } = ee, {
+         t: Be
+       } = (0, Ne.A)(), ge = ee.advancedMode ? Fe.map((Me => [Me, ee.callbacks[Me]])) : Ee.l.map((Me => [Me, ee.callbacks[Me]])), Ke = (0, Qe.jsx)("div", {
+         className: fe()("PluginsGrid", {
+           SectionBody: !Pe
+ ... (80 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L394` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L271) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L394)

```diff
-   7884: (xx, Hx, Ox) => {
+   38795: (ee, Me, Pe) => {
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L404-L413` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L274) · [Before (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L404-L413)

```diff
-       f: () => Nx,
-       i: () => jx,
-       j: () => Xx,
-       k: () => Tx,
-       o: () => zx,
-       p: () => tx,
-       s: () => Kx,
-       v: () => Px,
-       x: () => hx,
-       z: () => Jx
+       h: () => Ue
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L415-L472` → after: `L276-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L276-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/125.js#L276-L361) · [Before (L415-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/125.js#L415-L472)

```diff
-     const rx = ["forest", "desert", "water", "night", "cave"];
-     const Kx = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       hx = ["popular", "updated", "newest"],
- ... (42 more removed lines; see GitHub link above)
+     Pe(59);
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(5607),
+       Ne = Pe(340),
+       Qe = Pe(1355),
+       Fe = Pe(1456);
+ 
+     function ge(ee) {
+       let {
+         value: Me,
+         onChange: Pe,
+         showAll: Be,
+         disabled: ge = !1
+       } = ee;
+       const {
+ ... (70 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L2)

```diff
- export const ids = [126, 185];
+ export const ids = [126];
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L103` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L4-L16) · [Before (L4-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L4-L103)

```diff
-   10419: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => QH
-     });
-     var rx = Ox(1857),
-       Kx = Ox(17),
-       hx = Ox(5761),
-       cx = Ox(64),
-       Jx = Ox(1770);
-     var tx = Ox(2318),
-       Sx = Ox(1844),
-       Dx = Ox(1662),
-       ox = Ox(1360),
-       ix = Ox(10426),
-       Xx = Ox(10435),
-       Ix = Ox(5676),
- ... (84 more removed lines; see GitHub link above)
+   6147: (ee, Me) => {
+     Me.b = function(ee, Me) {
+       if (ee && Me) {
+         var Pe = Array.isArray(Me) ? Me : Me.split(","),
+           Be = ee.name || "",
+           fe = (ee.type || "").toLowerCase(),
+           Ee = fe.replace(/\/.*$/, "");
+         return Pe.some((function(ee) {
+           var Me = ee.trim().toLowerCase();
+           return "." === Me.charAt(0) ? Be.toLowerCase().endsWith(Me) : Me.endsWith("/*") ? Ee === Me.replace(/\/.*$/, "") : fe === Me
+         }))
+       }
+       return !0
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L105-L116` → after: `L18-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L18-L25) · [Before (L105-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L105-L116)

```diff
-     var kx = Ox(5068),
-       yx = Ox(1824),
-       vx = Ox(29),
-       xH = Ox(4764);
- 
-     function HH(xx) {
-       let {
-         schematicId: Hx,
-         texturePackKey: Ox,
-         onClose: rx
-       } = xx;
-       const [Kx, hx] = (0, cx.useState)("prompt"), [Jx, tx] = (0, cx.useState)(null), Sx = (0, kx.d)();
+   },
+   6122: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => iM
+     });
+     var Be = Pe(59),
+       fe = Pe(6131),
+       Ee = Pe.n(fe);
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L118-L123` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L27-L29) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L118-L123)

```diff
-       function Dx() {
-         rx()
-       }
-       return "prompt" === Kx ? (0, Vx.jsx)(wx, {
-         onApply: async function() {
-           hx("downloading");
+     function Ne(ee, Me, Pe, Be) {
+       return new(Pe || (Pe = Promise))((function(fe, Ee) {
+         function Ne(ee) {
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L125-L147` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L31) · [Before (L125-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L125-L147)

```diff
-             const xx = await async function(xx, Hx) {
-               const Ox = await (0, Ux.c)(Hx);
-               if (Ox) return {
-                 pack: Ox,
-                 key: Hx
-               };
-               const rx = await Nx.userContextManager.getCurrentUserContext(),
-                 Kx = (await yx.b.getGame(rx, xx, !0)).customTexturePackKey;
-               if (!Kx) return null;
-               const hx = await (0, Ux.c)(Kx);
-               if (!hx) throw new Error("The texture pack could not be found");
-               return {
-                 pack: hx,
-                 key: Kx
-               }
-             }(Hx, Ox);
- ... (7 more removed lines; see GitHub link above)
+             Fe(Be.next(ee))
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L149` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L33) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L149)

```diff
-             tx(xx instanceof Error ? xx.message : String(xx)), hx("error")
+             Ee(Me)
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L217-L251` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L37) · [Before (L217-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L217-L251)

```diff
-     function FH(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Mx.e)();
-       return (0, Mx.c)((0, bx.d)(xx, Hx), Ox)
-     }
- 
-     function uH() {
-       const xx = Kx.b.get("clientEscMenuOptions");
-       tx.gameBridge.send("setLookSensitivity", Kx.b.get("isTouchScreen") ? (0, fH.D)(xx) : xx.mouseSensitivity)
-     }
-     const dH = 45e3;
- 
-     function GH(xx) {
-       if (null === xx || void 0 === xx || !xx.isError()) return !1;
-       const Hx = xx.asError();
-       return Hx.code === jx.k.REQUEST_TO_MATCHMAKING && !(0, jH.e)(Hx.debugResult.error)
-     }
- ... (19 more removed lines; see GitHub link above)
+         function Qe(ee) {
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L253` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L39) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L253)

```diff
-             await (0, YH.j)(hx.reqLibsLoadedPromise, dH, "Required libraries timed out")
+             Fe(Be.throw(ee))
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L255-L259` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L41) · [Before (L255-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L255-L259)

```diff
-             const xx = tx instanceof YH.e ? `Required libraries still loading after ${dH/1e3} s: ${(0,hx.requiredLibsPending)().join(", ")}` : tx.toString();
-             return fx.e.errorWithCode(xx, jx.k.LOAD_REQUIRED_LIBS, {
-               error: tx,
-               severity: "medium"
-             })
+             Ee(Me)
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L261-L279` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L43-L45) · [Before (L261-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L261-L279)

```diff
-           return Ax.j.ao("matchmakeAndPlayStepCompleted", {
-             step: jx.k.LOAD_REQUIRED_LIBS,
-             totalSubSteps: 1
-           }), Jx.mark("phase_libs"), (0, hx.matchmakeAndPlayMaybeUnloaded)(xx, Hx, Ox, rx, Kx, cx, Jx)
-         }(xx, Hx, Ox, Sx, Jx, cx, rx), ix = ox.isError() ? ox.asError() : null;
-         if (Jx.aborted) return ix && (0, JH.h)(ox), tx.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), null;
-         if (null !== ix && void 0 !== ix && ix.debugResult.rH) return console.log("Join cancelled:", ix.message), null;
-         if (ix) return ox;
-         const {
-           gameNameWithVariation: Xx,
-           lobbyName: Ix
-         } = ox.getValue();
-         return uH(), (0, IH.S)().setGameViewShown(!0), Sx.recordJoin(Xx, Ix), (0, nx.e)(Xx), (0, Px.M)(), ox
-       }
- ... (3 more removed lines; see GitHub link above)
+         }
+ 
+         function Fe(ee) {
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L281-L296` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L47-L49) · [Before (L281-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L281-L296)

```diff
-           let rx = xx,
-             tx = await Jx(rx, Hx, Ox, Kx);
-           for (let xx = 0; cx && xx < iH.l; xx++) {
-             if (bH(tx)) {
-               if ("string" !== typeof rx || !(0, lx.I)(rx)) break;
-               xx = iH.l - 1, (0, XH.f)(Kx)
-             }
-             if (!GH(tx) || !await (0, iH.O)((0, iH.u)(xx), Kx)) break;
-             rx = (0, iH.v)(rx, xx + 1, "string" === typeof rx && (0, lx.I)(rx)), tx = await Jx(rx, Hx, Ox, Kx)
-           }
-           return null !== (hx = tx) && void 0 !== hx && hx.isError() && (0, JH.h)(tx), tx
-         } catch (Sx) {
-           if ((0, cH.reportClientError)("matchmake_failed", Sx, "unexpected"), tx.gameBridge.send("leaveGame", {
-               reloadPath: Kx.aborted ? null : "/"
-             }), Kx.aborted) return null;
-           throw Sx
+           ee.done ? fe(ee.value) : (Me = ee.value, Me instanceof Pe ? Me : new Pe((function(ee) {
+             ee(Me)
+           }))).then(Ne, Qe)
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L298-L306` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L51) · [Before (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L298-L306)

```diff
-       }), (async xx => {
-         var Ox;
-         if (cx) return;
-         const rx = (0, Px.E)();
-         null !== rx && (await rx, xx.aborted) || (null !== (Ox = Qx.e[Hx]) && void 0 !== Ox && Ox.playAdBeforeMatchmaking ? (Lx.c.skipPlayWait(), await new Promise((xx => {
-           (0, Px.Y)((() => {
-             xx(!0)
-           }), "video_start")
-         }))) : (0, Px.Y)((() => {}), "video_start"))
+         Fe((Be = Be.apply(ee, Me || [])).next())
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L310-L319` → after: `L55-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L55-L63) · [Before (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L310-L319)

```diff
-     function QH() {
-       const {
-         t: xx
-       } = (0, ox.D)(), Hx = (0, Sx.useNavigatePreserveSearch)(), Ox = (0, rx.x)(), bx = (0, rx.C)(), mx = (0, cx.useRef)({
-         t: xx,
-         navigate: Hx
-       });
-       mx.current = {
-         t: xx,
-         navigate: Hx
+     function Qe(ee, Me) {
+       var Pe, Be, fe, Ee, Ne = {
+         label: 0,
+         sent: function() {
+           if (1 & fe[0]) throw fe[1];
+           return fe[1]
+         },
+         trys: [],
+         ops: []
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L321-L517` → after: `L65-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L65-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L65-L98) · [Before (L321-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L321-L517)

```diff
-       const nx = (0, cx.useRef)("");
-       nx.current = Ox.pathname + Ox.search;
-       const {
-         gameState: ex,
-         clientEscMenuOptions: Ex
-       } = (0, Kx.k)(["gameState", "clientEscMenuOptions"]), Rx = (0, cx.useRef)(null), Ux = (0, cx.useRef)(!1), wx = (0, cx.useRef)(!1), [Bx, kx] = (0, cx.useState)(0);
-       var vx;
-       (0, Jx.e)(IH.d, (() => {
-         wx.current = !0, kx((xx => xx + 1))
-       })), (0, cx.useEffect)((() => () => {
-         Ax.j.ao("leftPlayPage")
-       }), []), (0, tH.k)(), (0, tH.m)(), vx = NH.G, (0, cx.useEffect)((() => {
-         if (!vx) return;
-         let xx = !0;
-         return (0, qx.loadWasmPlay)().then((Hx => {
-           xx && Cx(Hx)
- ... (181 more removed lines; see GitHub link above)
+       return Ee = {
+         next: Qe(0),
+         throw: Qe(1),
+         return: Qe(2)
+       }, "function" === typeof Symbol && (Ee[Symbol.iterator] = function() {
+         return this
+       }), Ee;
+ 
+       function Qe(Qe) {
+         return function(Fe) {
+           return function(Qe) {
+             if (Pe) throw new TypeError("Generator is already executing.");
+             for (; Ee && (Ee = 0, Qe[0] && (Ne = 0)), Ne;) try {
+               if (Pe = 1, Be && (fe = 2 & Qe[0] ? Be.return : Qe[0] ? Be.throw || ((fe = Be.return) && fe.call(Be), 0) : Be.next) && !(fe = fe.call(Be, Qe[1])).done) return fe;
+               switch (Be = 0, fe && (Qe = [2 & Qe[0], fe.value]), Qe[0]) {
+                 case 0:
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L519-L544` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L100-L102) · [Before (L519-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L519-L544)

```diff
-                   const Hx = Nx instanceof YH.e;
-                   let Ox = (0, ix.g)(rx.message);
-                   Hx ? Ox = Jx("general:gameFilesStalled") : rx.debugResult.gameServerUnreachable && (Ox = Jx((0, ax.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
-                   fx = Dx.NotificationProvider.showPromptPopup({
-                     icon: xx,
-                     title: jx.B[rx.code],
-                     subtitle: (0, Vx.jsxs)(Vx.Fragment, {
-                       children: [Ox, Nx instanceof Error && !Hx && (0, Vx.jsx)("div", {
-                         style: {
-                           fontSize: "0.9rem",
-                           paddingTop: "1rem"
-                         },
-                         children: (0, Vx.jsx)(Yx.e, {
-                           errorString: Nx.stack
-                         })
-                       })]
- ... (10 more removed lines; see GitHub link above)
+                   if (3 === Qe[0] && (!fe || Qe[1] > fe[0] && Qe[1] < fe[3])) {
+                     Ne.label = Qe[1];
+                     break
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L546-L561` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L104-L113) · [Before (L546-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L546-L561)

```diff
-                 })), tx.gameBridge.send("leaveGame", {
-                   reloadPath: "/"
-                 }), fH()
-               } else {
-                 const {
-                   gameNameWithVariation: Hx,
-                   lobbyName: Ox
-                 } = xx.getValue();
-                 Rx.current = {
-                   gameNameWithVariation: Hx,
-                   lobbyName: Ox
-                 };
-                 const rx = FH(Hx, Ox);
-                 ox(rx, {
-                   replace: !0
-                 })
+                   if (6 === Qe[0] && Ne.label < fe[1]) {
+                     Ne.label = fe[1], fe = Qe;
+                     break
+                   }
+                   if (fe && Ne.label < fe[2]) {
+                     Ne.label = fe[2], Ne.ops.push(Qe);
+                     break
+                   }
+                   fe[2] && Ne.ops.pop(), Ne.trys.pop();
+                   continue
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L563-L645` → after: `L115-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L115-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L115-L126) · [Before (L563-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L563-L645)

```diff
-           })).catch((xx => {
-             if (!PH()) return;
-             Ax.j.ao("joinFailed", {
-               step: null,
-               severity: "unexpected"
-             });
-             const Hx = (0, Mx.e)();
-             Dx.NotificationProvider.showPromptPopup({
-               icon: "face-dizzy",
-               title: "Unexpected Error",
-               subtitle: (0, Vx.jsxs)(Vx.Fragment, {
-                 children: [Jx("homePage:pleaseCopyError"), (0, Vx.jsx)("div", {
-                   style: {
-                     fontSize: "0.9rem",
-                     paddingTop: "1rem"
-                   },
- ... (67 more removed lines; see GitHub link above)
+               Qe = Me.call(ee, Ne)
+             } catch (Fe) {
+               Qe = [6, Fe], Be = 0
+             } finally {
+               Pe = fe = 0
+             }
+             if (5 & Qe[0]) throw Qe[1];
+             return {
+               value: Qe[0] ? Qe[1] : void 0,
+               done: !0
+             }
+           }([Qe, Fe])
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L647-L700` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L128) · [Before (L647-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L647-L700)

```diff
-       });
-       if (404 === Hx.status || 403 === Hx.status) return null;
-       if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
-       return await Hx.json()
-     }
-   },
-   10435: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Nx,
-       f: () => Ax
-     });
-     var rx = Ox(170),
-       Kx = Ox(212),
-       hx = Ox(1235),
-       cx = Ox(1243),
-       Jx = Ox(1399),
- ... (38 more removed lines; see GitHub link above)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L704-L720` → after: `L133-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L133-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L133-L136) · [Before (L704-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L704-L720)

```diff
-       !0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.takenDown) ? Px(xx, xx("general:cantJoinThisGame"), Kx.e.customGameTakenDown.text) : Tx(xx, "lock", xx("studio:gameTakenDownTitle", {
-         game: Hx.name
-       }), xx("studio:viewInStudio"), Hx.schematicId)
-     }
- 
-     function fx() {
-       return (0, hx.t)(tx.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function Tx(xx, Hx, Ox, rx, Kx) {
-       !0 === await ox.NotificationProvider.showPromptPopup({
-         icon: Hx,
-         title: Ox,
-         confirmText: rx,
-         cancelText: xx("general:cancel")
-       }).getResult() && (0, Ix.navigatePreserveSearch)((0, jx.r)((0, cx.d)(Kx), "manage"))
-     }
- ... (1 more removed lines; see GitHub link above)
+       var Pe = "function" === typeof Symbol && ee[Symbol.iterator];
+       if (!Pe) return ee;
+       var Be, fe, Ee = Pe.call(ee),
+         Ne = [];
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L722` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L138-L139) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L722)

```diff
-         return await Dx.b.getGame(await ix.userContextManager.getCurrentUserContext(), xx, !0)
+         for (;
+           (void 0 === Me || Me-- > 0) && !(Be = Ee.next()).done;) Ne.push(Be.value)
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L724` → after: `L141-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L141-L149) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L724)

```diff
-         return (0, Dx.e)(Hx) || console.error(`Failed to get game ${xx}`, Hx), null
+         fe = {
+           error: Qe
+         }
+       } finally {
+         try {
+           Be && !Be.done && (Pe = Ee.return) && Pe.call(Ee)
+         } finally {
+           if (fe) throw fe.error
+         }
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L729-L735` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L155-L157) · [Before (L729-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L729-L735)

```diff
-       ox.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: Hx,
-         subtitle: Ox,
-         confirmText: xx("general:ok"),
-         cancelText: ""
-       })
+       if (Pe || 2 === arguments.length)
+         for (var Be, fe = 0, Ee = Me.length; fe < Ee; fe++) !Be && fe in Me || (Be || (Be = Array.prototype.slice.call(Me, 0, fe)), Be[fe] = Me[fe]);
+       return ee.concat(Be || Array.prototype.slice.call(Me))
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L737-L744` → after: `L159-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L159-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L159-L242) · [Before (L737-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L737-L744)

```diff
-   },
-   10471: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(1622),
-       Kx = Ox(1399),
-       hx = Ox(730);
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var Ue = new Map([
+       ["aac", "audio/aac"],
+       ["abw", "application/x-abiword"],
+       ["arc", "application/x-freearc"],
+       ["avif", "image/avif"],
+       ["avi", "video/x-msvideo"],
+       ["azw", "application/vnd.amazon.ebook"],
+       ["bin", "application/octet-stream"],
+       ["bmp", "image/bmp"],
+       ["bz", "application/x-bzip"],
+       ["bz2", "application/x-bzip2"],
+       ["cda", "application/x-cdf"],
+       ["csh", "application/x-csh"],
+       ["css", "text/css"],
+ ... (68 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L746-L758` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L244-L255) · [Before (L746-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L746-L758)

```diff
-     function cx(xx) {
-       return xx = function(xx, Hx) {
-         var Ox;
-         const rx = new URLSearchParams(Hx),
-           Kx = rx.get("lobby"),
-           hx = rx.get("vm"),
-           cx = null !== (Ox = Kx) && void 0 !== Ox ? Ox : xx.lobbyName,
-           Jx = null !== hx && void 0 !== hx ? hx : xx.directJoinVmUrl;
-         if (cx === xx.lobbyName && Jx === xx.directJoinVmUrl) return xx;
-         return {
-           ...xx,
-           lobbyName: cx,
-           directJoinVmUrl: Jx
+     function Ke(ee, Me) {
+       var Pe = function(ee) {
+         var Me = ee.name;
+         if (Me && -1 !== Me.lastIndexOf(".") && !ee.type) {
+           var Pe = Me.split(".").pop().toLowerCase(),
+             Be = Ue.get(Pe);
+           Be && Object.defineProperty(ee, "type", {
+             value: Be,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L765-L792` → after: `L258-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L258-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L258-L266) · [Before (L765-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L765-L792)

```diff
-       }(xx = function(xx) {
-         if ((0, hx.O)(xx.gameNameWithVariation)) return xx;
-         return xx.gameNameWithVariation = (0, rx.o)(xx.gameNameWithVariation), xx
-       }(xx))
-     }
-   },
-   10464: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Kx,
-       g: () => cx
-     });
-     var rx = Ox(195);
-     class Kx {
-       constructor() {
-         this.marks = new Map, this.fromTap = !1
-       }
- ... (12 more removed lines; see GitHub link above)
+       }(ee);
+       if ("string" !== typeof Pe.path) {
+         var Be = ee.webkitRelativePath;
+         Object.defineProperty(Pe, "path", {
+           value: "string" === typeof Me ? Me : "string" === typeof Be && Be.length > 0 ? Be : ee.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L795` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L270) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L795)

```diff
-     const hx = new Kx;
+     var ke = [".DS_Store", "Thumbs.db"];
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L798` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L273) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L798)

```diff
-       hx.mark(xx)
+       return "object" === typeof ee && null !== ee
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L820-L824` → after: `L276-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L276-L279) · [Before (L820-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L820-L824)

```diff
-     function ix() {
-       const xx = Sx.currentUrl.getSearchParam(Sx.MATCH_REPLAY_PARAM);
-       return null === xx ? null : (Sx.currentUrl.removeSearchParam(Sx.MATCH_REPLAY_PARAM), function(xx) {
-         return "string" === typeof xx && cx.test(xx)
-       }(xx) ? xx : null)
+     function de(ee) {
+       return ue(ee.target.files).map((function(ee) {
+         return Ke(ee)
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L827-L828` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L282-L316) · [Before (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L827-L828)

```diff
-     function Xx() {
-       return Sx.currentUrl.getSearchParam(Sx.MATCH_REPLAY_PARAM)
+     function me(ee) {
+       return Ne(this, void 0, void 0, (function() {
+         return Qe(this, (function(Me) {
+           switch (Me.label) {
+             case 0:
+               return [4, Promise.all(ee.map((function(ee) {
+                 return ee.getFile()
+               })))];
+             case 1:
+               return [2, Me.sent().map((function(ee) {
+                 return Ke(ee)
+               }))]
+           }
+         }))
+       }))
+     }
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L832-L835` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L320-L322) · [Before (L832-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L832-L835)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx();
-       if (null === Hx) return xx;
-       const Ox = new URL(xx, window.location.origin);
-       return Ox.searchParams.set(Sx.MATCH_REPLAY_PARAM, Hx), Ox.pathname + Ox.search + Ox.hash
+       return ee.filter((function(ee) {
+         return -1 === ke.indexOf(ee.name)
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L837-L852` → after: `L324-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L324-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L324-L329) · [Before (L837-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L837-L852)

```diff
-     async function jx(xx) {
-       (0, ox.h)(ox.d.matchDownloading);
-       try {
-         return {
-           bytes: await tx.b.getMatchReplay(await Dx.userContextManager.getCurrentUserContext(), xx),
-           source: {
-             fileName: xx.slice(xx.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (Ox) {
-         const xx = Ox instanceof Jx.c && 435 === Ox.httpCode && ("object" === typeof(Hx = Ox.responseBody) && null !== Hx && Hx.reason === rx.reason) ? ox.d.matchNotKept : ox.d.matchDownloadFailed;
-         throw new Error(xx.text, {
-           cause: Ox
-         })
-       } finally {
-         (0, ox.f)(ox.d.matchDownloading)
+ 
+     function ue(ee) {
+       if (null === ee) return [];
+       for (var Me = [], Pe = 0; Pe < ee.length; Pe++) {
+         var Be = ee[Pe];
+         Me.push(Be)
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L854` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L331) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L854)

```diff
-       var Hx
+       return Me
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L974` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L335-L337) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L974)

```diff
-       return xx instanceof Error && Jx.has(xx.message) ? xx.message : void 0
+       if ("function" !== typeof ee.webkitGetAsEntry) return re(ee);
+       var Me = ee.webkitGetAsEntry();
+       return Me && Me.isDirectory ? De(Me) : re(ee)
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L978` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L341-L343) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L978)

```diff
-       rx.j.ao("hideBottomMessage", xx.text)
+       return ee.reduce((function(ee, Me) {
+         return ge(ge([], Fe(ee), !1), Fe(Array.isArray(Me) ? Se(Me) : [Me]), !1)
+       }), [])
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L982-L988` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L347-L350) · [Before (L982-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L982-L988)

```diff
-       var Hx;
-       const Ox = null !== (Hx = xx.timeoutMs) && void 0 !== Hx ? Hx : "Error" === xx.type ? Kx : hx;
-       rx.j.ao("showBottomMessage", {
-         message: xx.text,
-         timeoutLength: Ox,
-         type: xx.type
-       })
+       var Me = ee.getAsFile();
+       if (!Me) return Promise.reject("".concat(ee, " is not a File"));
+       var Pe = Ke(Me);
+       return Promise.resolve(Pe)
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L999` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L354-L358) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L999)

```diff
-       rx = xx
+       return Ne(this, void 0, void 0, (function() {
+         return Qe(this, (function(Me) {
+           return [2, ee.isDirectory ? De(ee) : be(ee)]
+         }))
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1002-L1003` → after: `L361-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L361-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L361-L394) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1002-L1003)

```diff
-     function hx() {
-       return rx
+     function De(ee) {
+       var Me = ee.createReader();
+       return new Promise((function(ee, Pe) {
+         var Be = [];
+         ! function fe() {
+           var Ee = this;
+           Me.readEntries((function(Me) {
+             return Ne(Ee, void 0, void 0, (function() {
+               var Ee, Ne, Fe;
+               return Qe(this, (function(Qe) {
+                 switch (Qe.label) {
+                   case 0:
+                     if (Me.length) return [3, 5];
+                     Qe.label = 1;
+                   case 1:
+                     return Qe.trys.push([1, 3, , 4]), [4, Promise.all(Be)];
+ ... (18 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1017-L1018` → after: `L397-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L397-L409) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1017-L1018)

```diff
-     function hx(xx, Hx) {
-       return `${Hx}\n${null!==xx&&void 0!==xx?xx:""}`
+     function be(ee) {
+       return Ne(this, void 0, void 0, (function() {
+         return Qe(this, (function(Me) {
+           return [2, new Promise((function(Me, Pe) {
+             ee.file((function(Pe) {
+               var Be = Ke(Pe, ee.fullPath);
+               Me(Be)
+             }), (function(ee) {
+               Pe(ee)
+             }))
+           }))]
+         }))
+       }))
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1022` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L414-L420) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1022)

```diff
-       null === xx && Kx++, rx = xx
+       return function(ee) {
+         if (Array.isArray(ee)) return Xe(ee)
+       }(ee) || function(ee) {
+         if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
+       }(ee) || Je(ee) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1025` → after: `L423-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L423-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L423-L430) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1025)

```diff
-     function Jx() {
+     function Ae(ee, Me) {
+       var Pe = Object.keys(ee);
+       if (Object.getOwnPropertySymbols) {
+         var Be = Object.getOwnPropertySymbols(ee);
+         Me && (Be = Be.filter((function(Me) {
+           return Object.getOwnPropertyDescriptor(ee, Me).enumerable
+         }))), Pe.push.apply(Pe, Be)
+       }
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1030-L1031` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L435-L443) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1030-L1031)

```diff
-       const Hx = rx;
-       return rx = null, null !== Hx && Hx.key === xx ? Hx.settled : null
+       for (var Me = 1; Me < arguments.length; Me++) {
+         var Pe = null != arguments[Me] ? arguments[Me] : {};
+         Me % 2 ? Ae(Object(Pe), !0).forEach((function(Me) {
+           oe(ee, Me, Pe[Me])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : Ae(Object(Pe)).forEach((function(Me) {
+           Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
+         }))
+       }
+       return ee
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1034-L1041` → after: `L446-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L446-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L446-L452) · [Before (L1034-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1034-L1041)

```diff
-     function Sx(xx, Hx, Ox, rx) {
-       let Kx = !1;
-       const hx = () => {
-         null !== Hx && !Kx && rx() && (Kx = !0, Hx())
-       };
-       null !== Hx && setTimeout(hx, 0), xx.then((xx => {
-         hx(), Ox(xx)
-       }))
+     function oe(ee, Me, Pe) {
+       return Me in ee ? Object.defineProperty(ee, Me, {
+         value: Pe,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : ee[Me] = Pe, ee
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1060-L1061` → after: `L455-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L455-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L455-L478) · [Before (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1060-L1061)

```diff
-     function ox() {
-       return Promise.all([Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(254), Ox.e(72)]).then((() => Ox(43409)))
+     function we(ee, Me) {
+       return function(ee) {
+         if (Array.isArray(ee)) return ee
+       }(ee) || function(ee, Me) {
+         var Pe = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
+         if (null == Pe) return;
+         var Be, fe, Ee = [],
+           Ne = !0,
+           Qe = !1;
+         try {
+           for (Pe = Pe.call(ee); !(Ne = (Be = Pe.next()).done) && (Ee.push(Be.value), !Me || Ee.length !== Me); Ne = !0);
+         } catch (Fe) {
+           Qe = !0, fe = Fe
+         } finally {
+           try {
+             Ne || null == Pe.return || Pe.return()
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1064-L1065` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L481-L486) · [Before (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1064-L1065)

```diff
-     function ix() {
-       return Promise.all([Ox.e(89), Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(226), Ox.e(182), Ox.e(249), Ox.e(104), Ox.e(235), Ox.e(254), Ox.e(77)]).then((() => Ox(43446)))
+     function Je(ee, Me) {
+       if (ee) {
+         if ("string" === typeof ee) return Xe(ee, Me);
+         var Pe = Object.prototype.toString.call(ee).slice(8, -1);
+         return "Object" === Pe && ee.constructor && (Pe = ee.constructor.name), "Map" === Pe || "Set" === Pe ? Array.from(ee) : "Arguments" === Pe || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Pe) ? Xe(ee, Me) : void 0
+       }
```
