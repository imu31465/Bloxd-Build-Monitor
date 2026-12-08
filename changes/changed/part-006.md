# Changed — Bundle Modifications Report (Part 006 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `6 / 85` (**326** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 75. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L39021-L39028` → after: `L839-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L839-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L839-L843) · [Before (L39021-L39028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L39021-L39028)

```diff
-     function Hb() {
-       const bb = () => (0, Yb.D)();
-       return {
-         memoryBytes: () => (0, Yb.w)().buffer.byteLength,
-         reserveUpFront: Lb => bb().EF(Lb),
-         reserveAhead: Lb => bb().fA(Lb),
-         setCeiling: Lb => {
-           bb().OF(Lb)
+     function GP(PP) {
+       let JP = null;
+       const RP = RP => {
+           const fP = SP(RP);
+           fP !== JP && (JP = fP, PP(AP.f.UiCapture, AP.q.Keyboard, 0, 0, fP ? AP.q.Keyboard : 0))
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L39030-L39055` → after: `L845-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L845-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L845-L859) · [Before (L39030-L39055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L39030-L39055)

```diff
-         lowWater: () => Vb[bb().xf()] ?? "none",
-         stats: () => function(bb) {
-           const Lb = new Uint32Array((0, Yb.w)().buffer, bb, 17),
-             Qb = bb => Lb[bb] ?? 0,
-             Vb = bb => ({
-               upFront: Qb(bb),
-               ahead: Qb(bb + 1),
-               onDemandInFrame: Qb(bb + 2),
-               onDemand: Qb(bb + 3)
-             });
-           return {
-             memoryBytes: Qb(0),
-             initialBytes: Qb(1),
-             liveBytes: Qb(2),
-             peakLiveBytes: Qb(3),
-             headroomBytes: Qb(4),
- ... (10 more removed lines; see GitHub link above)
+         fP = PP => {
+           RP(PP.target)
+         },
+         sP = PP => {
+           RP(PP.relatedTarget)
+         },
+         GP = () => {
+           RP(document.activeElement)
+         },
+         lP = {
+           capture: !0,
+           passive: !0
+         };
+       return document.addEventListener("focusin", fP, lP), document.addEventListener("focusout", sP, lP), document.addEventListener("keydown", GP, lP), RP(document.activeElement), () => {
+         document.removeEventListener("focusin", fP, lP), document.removeEventListener("focusout", sP, lP), document.removeEventListener("keydown", GP, lP)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L39058-L39091` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L862) · [Before (L39058-L39091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L39058-L39091)

```diff
-   },
-   8663: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Yb,
-       g: () => Hb,
-       h: () => Sb,
-       l: () => Vb,
-       n: () => mb,
-       o: () => Ab,
-       p: () => rb,
-       t: () => fb
-     });
-     const Yb = ["terrain", "liquid", "model", "sky"],
-       Vb = "bloxdSkyLight",
-       Hb = "bloxdSky",
-       Sb = "bloxdDefaultSkyLight";
- ... (18 more removed lines; see GitHub link above)
+     const lP = new Map;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L39094` → after: `L865-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L865-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L865-L870) · [Before (L39094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L39094)

```diff
-       return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
+       var RP;
+       let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
+       let sP = 0;
+       for (const fP of lP.values()) sP |= fP;
+       return (0, fP.G)(PP, sP & PP)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (176 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2)

```diff
- export const ids = [117];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 117];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L16` → after: `L5-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L5-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L5-L43) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L16)

```diff
-   42812: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb,
-       h: () => Vb
-     });
-     var Yb = Qb(42085);
-     const Vb = {
-         now: () => performance.now(),
-         after: (bb, Lb) => {
-           const Qb = setTimeout(Lb, bb);
-           return () => {
-             clearTimeout(Qb)
-           }
+   43329: (PP, JP, RP) => {
+     var AP = {
+       "./bedwars/bedwarsClient": 43332,
+       "./bridgeBattle/bridgeBattleClient": 43419,
+       "./buildAFactory2/buildAFactory2Client": 42414,
+       "./carDash/carDashClient": 43426,
+       "./classic/classicClient": 43433,
+       "./classic/smp2/smp2Client": 43437,
+       "./clutch/clutchClient": 43455,
+       "./containmentBreach/containmentBreachClient": 43459,
+       "./cooking/cookingClient": 43592,
+       "./defusal/defusalClient": 43601,
+       "./frontline/frontlineClient": 43609,
+       "./goalRush/goalRushClient": 43632,
+       "./greenville/greenvilleClient": 43637,
+       "./hideseek/hideseekClient": 43677,
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L18-L32` → after: `L45-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L45-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L45-L99) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L18-L32)

```diff
-       },
-       Hb = Yb.f / Yb.k * 1e3 + 200;
-     class Sb {
-       constructor(bb, Lb, Qb) {
-         this.send = bb, this.isSuspended = Lb, this.clock = Qb, this.sentAt = [], this.zA = [], this.cancelFlush = null
-       }
-       push(bb, Lb) {
-         const Qb = (0, Yb.l)(bb, Lb);
-         null !== Qb && (0 !== this.zA.length || this.isSuspended() || !this.canSend() ? this.zA.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(bb)}: 100 are already waiting to be sent`) : (this.zA.push({
-           message: Qb,
-           heldAt: this.clock.now()
-         }), this.scheduleFlush()) : this.sendNow(Qb))
-       }
-       clear() {
-         this.zA.length = 0, null !== this.cancelFlush && (this.cancelFlush(), this.cancelFlush = null)
+         return AP[PP]
+       }))
+     }
+     fP.keys = () => Object.keys(AP), fP.resolve = sP, fP.id = 43329, PP.exports = fP
+   },
+   42864: (PP, JP, RP) => {
+     var AP = {
+       "./animator.ts": 40959,
+       "./autoRemoveMesh.ts": 42873,
+       "./autoRotate.js": 42829,
+       "./bullet.js": 42876,
+       "./cameraShake.ts": 42881,
+       "./cape.ts": 42835,
+       "./crouchingHandler.ts": 42893,
+       "./doOnFirstTick.ts": 42884,
+       "./entityMultilineText.ts": 42897,
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L34-L35` → after: `L101-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L101-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L101-L139) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L34-L35)

```diff
-       canSend() {
-         return this.sentAt.length < Yb.f || this.clock.now() - this.sentAt[0] >= Hb
+       return AP[PP]
+     }
+     fP.keys = function() {
+       return Object.keys(AP)
+     }, fP.resolve = sP, PP.exports = fP, fP.id = 42864
+   },
+   43837: () => {
+     "undefined" === typeof window || window.global || (window.global = window.globalThis || {})
+   },
+   43852: (PP, JP, RP) => {
+     var AP = [],
+       fP = [],
+       sP = [],
+       SP = [],
+       GP = [],
+       lP = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L37-L38` → after: `L141-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L141-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L141-L151) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L37-L38)

```diff
-       sendNow(bb) {
-         this.sentAt.push(this.clock.now()), this.sentAt.length > Yb.f && this.sentAt.shift(), this.send(bb)
+       if (sP[0] < gP[0] - lP && SP[0] > IP[0] + lP && sP[1] < gP[1] - lP && SP[1] > IP[1] + lP && sP[2] < gP[2] - lP && SP[2] > IP[2] + lP) return -1;
+       var vP = -1 / 0,
+         yP = 1 / 0,
+         zP = -1;
+       for (wP = 0; wP < 3; wP++) {
+         var pP = GP[wP];
+         if (0 !== pP) {
+           var ZP = pP > 0 ? (IP[wP] - SP[wP]) / pP : (gP[wP] - sP[wP]) / pP,
+             nP = pP > 0 ? (gP[wP] - lP - sP[wP]) / pP : (IP[wP] + lP - SP[wP]) / pP;
+           if (ZP > vP && (vP = ZP, zP = wP), nP < yP && (yP = nP), vP > yP) return -1
+         } else if (SP[wP] <= IP[wP] + lP || sP[wP] >= gP[wP] - lP) return -1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L40-L48` → after: `L153-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L153-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L153-L177) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L40-L48)

```diff
-       dropIfExpired() {
-         if (0 === this.zA.length || this.clock.now() - this.zA[0].heldAt <= Yb.i) return;
-         const bb = this.zA.map((bb => {
-           let {
-             message: Lb
-           } = bb;
-           return Lb.dA
-         }));
-         this.zA.length = 0, console.warn(`Dropping ${bb.length} game messages, the oldest held over ${Yb.i} ms: ${JSON.stringify(bb)}`)
+       return -1 === zP || vP > 1 || yP <= 1e-9 ? -1 : (HP[0] = zP, vP < 0 ? 0 : vP)
+     }
+     var YP = 1 / 0,
+       iP = -1,
+       WP = !1,
+       mP = pP;
+ 
+     function OP(PP, JP, RP, wP) {
+       var gP = Math.sqrt(PP[0] * PP[0] + PP[1] * PP[1] + PP[2] * PP[2]);
+       if (0 === gP) return gP;
+       for (var jP = 0; jP < 3; jP++) {
+         var vP = PP[jP] >= 0,
+           yP = vP ? 1 : -1;
+         SP[jP] = yP;
+         var zP = vP ? RP[jP] : JP[jP],
+           pP = vP ? JP[jP] : RP[jP];
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L50-L56` → after: `L179-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L179-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L179-L205) · [Before (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L50-L56)

```diff
-       scheduleFlush() {
-         if (null !== this.cancelFlush) return;
-         const bb = this.isSuspended() ? 250 : this.sentAt[0] + Hb - this.clock.now();
-         this.cancelFlush = this.clock.after(bb, (() => {
-           for (this.cancelFlush = null, this.dropIfExpired(); this.zA.length > 0 && !this.isSuspended() && this.canSend();) {
-             const bb = this.zA[0];
-             this.zA.shift(), this.sendNow(bb.message)
+       return gP
+     }
+ 
+     function rP(PP, JP, RP, AP, fP, sP, SP) {
+       var GP = function(PP, JP, RP, AP, fP, sP, SP, GP) {
+         for (var lP = 1 / 0, wP = -1, IP = 0; IP < PP.length; IP += 6) {
+           var gP = aP(PP, IP, JP, RP, AP, fP, sP, SP, GP);
+           gP >= 0 && (gP < lP || gP === lP && HP[0] < wP) && (lP = gP, wP = HP[0])
+         }
+         return HP[0] = wP, wP < 0 ? -1 : lP
+       }(PP, JP, RP, AP, fP, sP, SP, mP);
+       GP >= 0 && GP < YP && (YP = GP, iP = HP[0], WP = !0)
+     }
+ 
+     function XP(PP, JP, RP, AP) {
+       for (var fP = 0; fP < hP; fP++)
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L58-L59` → after: `L207-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L207-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L207-L279) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L58-L59)

```diff
-           this.zA.length > 0 && this.scheduleFlush()
-         }))
+     }
+ 
+     function NP(PP, JP, RP, AP, GP, lP) {
+       for (var wP = SP[0], IP = 0 === JP ? fP[0] : sP[0], gP = fP[0] + wP, jP = SP[1], vP = 1 === JP ? fP[1] : sP[1], yP = fP[1] + jP, zP = SP[2], pP = 2 === JP ? fP[2] : sP[2], xP = fP[2] + zP, LP = IP; LP != gP; LP += wP)
+         for (var HP = vP; HP != yP; HP += jP)
+           for (var ZP = pP; ZP != xP; ZP += zP) {
+             var nP = PP(LP, HP, ZP);
+             if (!1 !== nP && null !== nP && void 0 !== nP) {
+               if (!Array.isArray(nP)) return RP <= YP && (YP = RP, iP = JP, WP = !1), !0;
+               rP(nP, LP, HP, ZP, AP, GP, lP)
+             }
+           }
+       return !1
+     }
+     var cP = 1e8;
+ 
+ ... (57 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L63` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L288) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L63)

```diff
-   42343: (bb, Lb, Qb) => {
+   43917: (PP, JP, RP) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L66` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L292) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L66)

```diff
-       f: () => Vb
+       e: () => fP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L68` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L294) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L68)

```diff
-     const Yb = new Map;
+     const AP = 6e3;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L71` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L297) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L71)

```diff
-       Yb.set(bb, Lb)
+       return [Math.floor(PP[0] / JP) * JP, Math.floor(PP[1] / JP) * JP, Math.floor(PP[2] / JP) * JP]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L75` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L301-L302) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L75)

```diff
-       return bb ? Yb.get(bb) : void 0
+       const JP = (null !== PP && void 0 !== PP ? PP : "").match(/-?\d+(?:\.\d+)?/g);
+       return JP && JP.length >= 3 ? [Number(JP[0]), Number(JP[1]), Number(JP[2])] : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L84-L97` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L305-L306) · [Before (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L84-L97)

```diff
-     function Vb(bb, Lb, Qb) {
-       var Vb, Hb, Sb, rb, fb, mb, Ab;
-       const Fb = (0, Yb.c)(bb, Lb, Qb[0], Qb[1], Qb[2]),
-         wb = Fb ? null !== (Vb = Fb.textCell) && void 0 !== Vb ? Vb : Fb.rect.anchor : Qb,
-         Xb = Lb(wb[0], wb[1], wb[2]);
-       return {
-         pos: [Qb[0], Qb[1], Qb[2]],
-         noticeboardSpan: Fb && {
-           width: Fb.rect.width,
-           height: Fb.rect.height
-         },
-         text: null !== (Hb = null === Xb || void 0 === Xb || null === (Sb = Xb.persisted) || void 0 === Sb || null === (rb = Sb.shared) || void 0 === rb ? void 0 : rb.text) && void 0 !== Hb ? Hb : "",
-         textSize: null !== (fb = null === Xb || void 0 === Xb || null === (mb = Xb.persisted) || void 0 === mb || null === (Ab = mb.shared) || void 0 === Ab ? void 0 : Ab.textSize) && void 0 !== fb ? fb : null
-       }
+     function SP(PP, JP) {
+       return PP === JP ? String(PP) : `${PP}-${JP}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L99-L108` → after: `L308-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L308-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L308-L332) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L99-L108)

```diff
-   },
-   42123: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       switch (bb.kind) {
-         case void 0:
-         case "flatEmissive":
-           return !1;
-         case "chevronPath":
-         case "furnaceFire":
-           return !0
+ 
+     function GP(PP, JP, RP, AP) {
+       const fP = [];
+       let sP = new Map;
+       for (let SP = PP[2]; SP < PP[2] + JP; SP++) {
+         const GP = new Map;
+         let lP = PP[0];
+         for (; lP < PP[0] + JP;) {
+           const fP = AP(lP, RP, SP);
+           let wP = lP;
+           for (; wP + 1 < PP[0] + JP && AP(wP + 1, RP, SP) === fP;) wP++;
+           if (null !== fP) {
+             const PP = `${lP} ${wP} ${fP}`,
+               JP = sP.get(PP);
+             JP ? (JP.z1 = SP, sP.delete(PP), GP.set(PP, JP)) : GP.set(PP, {
+               x0: lP,
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L111-L128` → after: `L336-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L336-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L336-L351) · [Before (L111-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L111-L128)

```diff
-     Qb.d(Lb, {
-       e: () => Vb,
-       i: () => Hb,
-       l: () => Yb
-     });
-     const Vb = 4,
-       Hb = 3
-   },
-   42859: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Vb,
-       h: () => Hb
-     });
-     var Yb = Qb(445);
-     const Vb = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", " … [truncated]
-     class Hb {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function lP(PP, JP, RP, fP) {
+       let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP;
+       const lP = [PP[0] + JP - 1, PP[1] + JP - 1, PP[2] + JP - 1],
+         wP = null !== fP && fP.every(((JP, RP) => Math.floor(JP) >= PP[RP] && Math.floor(JP) <= lP[RP])),
+         IP = [`The chunk from ${PP.join(" ")} to ${lP.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== fP && IP.push(`The player's feet are at ${fP.map(Math.floor).join(" ")}, ${wP?"in this chunk":"outside this chunk"}.`);
+       const gP = [];
+       for (let AP = PP[1]; AP <= lP[1]; AP++) {
+         const fP = GP(PP, JP, AP, RP).join("; "),
+           sP = gP[gP.length - 1];
+         (null === sP || void 0 === sP ? void 0 : sP.boxes) === fP ? sP.to = AP : gP.push({
+           from: AP,
+           to: AP,
+           boxes: fP
+         })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L130-L147` → after: `L353-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L353-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L353-L362) · [Before (L130-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L130-L147)

```diff
-       load(bb) {
-         const Lb = (0, Yb.dc)(bb);
-         if (!Vb.has(Lb)) return Promise.resolve(void 0);
-         let Qb = this.loads.get(Lb);
-         return Qb || (Qb = this.importGame(Lb).then((bb => {
-           const Qb = bb.default;
-           if ("function" !== typeof Qb) throw new Error(`${Lb}'s client code has no default-exported factory`);
-           return this.loaded.set(Lb, Qb), Qb
-         })).catch((bb => {
-           throw this.loads.delete(Lb), bb
-         })), this.loads.set(Lb, Qb)), Qb
-       }
-       loadedFactory(bb) {
-         const Lb = (0, Yb.dc)(bb);
-         if (!Vb.has(Lb)) return;
-         const Qb = this.loaded.get(Lb);
- ... (2 more removed lines; see GitHub link above)
+       const jP = gP.filter((PP => "" !== PP.boxes));
+       0 === jP.length && IP.push("It is all air.");
+       let vP = IP.join("\n").length;
+       for (const AP of jP) {
+         const PP = `y${SP(AP.from,AP.to)}: ${AP.boxes}`;
+         if (vP += PP.length + 1, vP > sP) {
+           IP.push(`Cut short: the layers from y${AP.from} up aren't shown, as there are too many blocks.`);
+           break
+         }
+         IP.push(PP)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L151-L157` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L367) · [Before (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L151-L157)

```diff
-   42856: (bb, Lb, Qb) => {
-     function Yb(bb, Lb) {
-       return Object.values({
-         ...bb,
-         ...Lb
-       }).filter((bb => null !== bb))
-     }
+   43926: (PP, JP, RP) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L160` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L371-L373) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L160)

```diff
-     })
+     });
+     const AP = "The world isn't loaded, so no blocks can be seen.",
+       fP = "The world isn't loaded, so nothing in it can be seen."
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L162` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L375) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L162)

```diff
-   43518: (bb, Lb, Qb) => {
+   11286: (PP, JP, RP) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L164` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L377) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L164)

```diff
-       d: () => Sb
+       c: () => fP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L166-L168` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L379) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L166-L168)

```diff
-     var Yb = Qb(11602),
-       Vb = Qb(36829),
-       Hb = Qb(5354);
+     var AP = RP(71);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L170-L176` → after: `L381-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L381-L385) · [Before (L170-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L170-L176)

```diff
-     function Sb(bb) {
-       if (bb === Yb.e) return 0;
-       const Lb = (0, Hb.c)(bb);
-       if (void 0 !== Lb && Lb <= Vb.MAX_BLOCK_ID) return Lb;
-       const Qb = (0, Hb.c)(bb.split("|")[0]);
-       if (void 0 !== Qb && Qb <= Vb.MAX_BLOCK_ID && (0, Vb.rootMetaDescOf)(Qb) === bb) return Qb;
-       throw new Error(`Invalid block name. You sent ${bb}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
+     function fP(PP, JP) {
+       (0, AP.useEffect)((() => {
+         var RP;
+         null === (RP = PP.current) || void 0 === RP || RP.toggleAttribute("inert", JP)
+       }), [PP, JP])
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L179` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L388) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L179)

```diff
-   42892: (bb, Lb, Qb) => {
+   43321: (PP, JP, RP) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L181` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L390) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L181)

```diff
-       c: () => Vb
+       b: () => rP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L183-L186` → after: `L392-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L392-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L392-L607) · [Before (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L183-L186)

```diff
-     var Yb = Qb(23);
-     class Vb {
-       constructor(bb) {
-         this.screen = bb, this.hidesHud = !1
+     var AP = RP(2179),
+       fP = RP(1658),
+       sP = RP(71),
+       SP = RP(1337),
+       GP = RP.n(SP),
+       lP = RP(1784),
+       wP = RP(115);
+     const IP = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"],
+       gP = ["video/mp4;codecs=avc1,mp4a.40.2", "video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"];
+ 
+     function jP(PP) {
+       return "webm" === PP ? IP : gP
+     }
+ 
+     function vP(PP) {
+       for (const JP of PP)
+ ... (200 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L188-L189` → after: `L609-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L609-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L609-L674) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L188-L189)

```diff
-       show(bb, Lb) {
-         this.screen.setFade(bb.colour, bb.alpha), this.screen.setLetterbox(!0 === Lb.letterbox, bb.alpha < 1), this.setHudHidden(!0 === Lb.hideHud)
+     }
+     async function iP(PP, JP, RP) {
+       return PP ? async function() {
+         const PP = await navigator.mediaDevices.getDisplayMedia({
+           video: !0,
+           audio: !1,
+           preferCurrentTab: !0,
+           selfBrowserSurface: "include"
+         });
+         for (const JP of PP.getAudioTracks()) JP.stop(), PP.removeTrack(JP);
+         return PP
+       }(): JP().captureStream(Math.max(1, Math.round(RP)))
+     }
+     var WP = RP(43148);
+     let mP = !1;
+ 
+ ... (50 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L191-L192` → after: `L676-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L676-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L676-L692) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L191-L192)

```diff
-       clear() {
-         this.screen.clear(), this.setHudHidden(!1)
+       if (!SP) return;
+       const IP = null !== (JP = null === (RP = sP.startFailure) || void 0 === RP ? void 0 : RP.call(sP)) && void 0 !== JP ? JP : null;
+       if (null !== IP) return void fP.NotificationProvider.showAlertPopup({
+         title: "Video export failed",
+         subtitle: IP
+       });
+       if (! function(PP) {
+           return !(0, WP.b)() && ((0, WP.e)(!0), PP.holdInput(!0), !0)
+         }(sP)) return;
+       let gP = null;
+       try {
+         gP = await iP(SP.includeUi, (() => sP.canvas()), sP.Ep)
+       } catch (XP) {
+         return console.error("Failed to create video stream for export", XP), OP(sP), void fP.NotificationProvider.showAlertPopup({
+           title: "Video export failed",
+           subtitle: XP instanceof Error ? XP.message : "Could not start capture."
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L194-L197` → after: `L694-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L694-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L694-L800) · [Before (L194-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L194-L197)

```diff
-       setHudHidden(bb) {
-         this.hidesHud !== bb && (this.hidesHud = bb, Yb.c.set({
-           isUiHiddenByCamera: bb
-         }))
+       let yP = null;
+       const pP = [];
+       let xP = null,
+         LP = null;
+       try {
+         var TP, hP, rP;
+         yP = sP.playbackSpeed(), sP.closeViewer(), sP.setPlaybackSpeed(1), sP.pause(), sP.seekToTick(null !== GP && void 0 !== GP ? GP : 0);
+         const PP = await async function() {
+           const PP = DP.Howler.masterGain;
+           if (!DP.Howler.ctx || !PP) return null;
+           await DP.Howler.ctx.resume();
+           const JP = DP.Howler.ctx.createMediaStreamDestination();
+           PP.connect(JP), aP = JP;
+           const [RP] = JP.stream.getAudioTracks();
+           return null !== RP && void 0 !== RP ? RP : null
+         }();
+ ... (91 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L201` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L804) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L201)

```diff
-   42889: (bb, Lb, Qb) => {
+   6919: (PP, JP, RP) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L204` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L807) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L204)

```diff
-       e: () => Vb
+       f: () => gP
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L206` → after: `L809-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L809-L814) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L206)

```diff
-     var Yb = Qb(40235);
+     var AP = RP(6921),
+       fP = RP(16);
+     const sP = .25,
+       SP = .85,
+       GP = .02,
+       lP = .01;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L208-L216` → after: `L816-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L816-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L816-L831) · [Before (L208-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L208-L216)

```diff
-     function Vb(bb) {
-       var Lb;
-       const Qb = "default" === bb.mode ? "movement" : null !== (Lb = bb.playerFacing) && void 0 !== Lb ? Lb : "movement";
-       return "cursor" === Qb ? {
-         facing: Qb,
-         mouseTurns: null
-       } : {
-         facing: Qb,
-         mouseTurns: "default" !== bb.mode && void 0 !== bb.playerLook ? "look" : "view"
+     function wP(PP, JP, RP, AP, fP, sP, GP) {
+       const {
+         waveform: lP,
+         pitchHz: wP,
+         attackMs: IP,
+         releaseMs: gP,
+         lowpassHz: jP
+       } = RP, vP = fP + AP.durationMs / 1e3, yP = wP * 2 ** (AP.semitones / 12), zP = PP.createOscillator();
+       zP.type = lP, zP.frequency.setValueAtTime(yP, fP), zP.frequency.exponentialRampToValueAtTime(yP * 2 ** (AP.glideSemitones / 12), vP);
+       const pP = fP + Math.min(IP, AP.durationMs) / 1e3,
+         xP = PP.createGain();
+       xP.gain.setValueAtTime(0, fP), xP.gain.linearRampToValueAtTime(sP, pP), xP.gain.linearRampToValueAtTime(sP * SP, Math.max(pP, vP - gP / 1e3)), xP.gain.linearRampToValueAtTime(0, vP);
+       const LP = [zP];
+       if (null !== jP) {
+         const JP = PP.createBiquadFilter();
+         JP.type = "lowpass", JP.frequency.value = jP, LP.push(JP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L221` → after: `L842-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L842-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L842-L872) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L221)

```diff
-       return Sb.Qv = 0, Sb.bR = 0, Sb.pointedAt = void 0, void 0 !== Vb ? Hb ? (Sb.pointedAt = Vb, bb) : (0, Yb.s)(Vb.heading) : Hb ? (Sb.Qv = Lb, Sb.bR = Qb, bb) : (0, Yb.s)(bb + Lb)
+       if (0 === AP.length) return SP(), () => {};
+       const IP = sP * RP.volume * fP,
+         gP = PP.createGain();
+       gP.connect(JP);
+       const jP = PP.currentTime + GP,
+         vP = new Set;
+       for (const sP of AP) {
+         const JP = wP(PP, gP, RP, sP, jP + sP.atMs / 1e3, IP * sP.level, (() => {
+           vP.delete(JP), 0 === vP.size && (gP.disconnect(), SP())
+         }));
+         vP.add(JP)
+       }
+       return () => {
+         const JP = PP.currentTime;
+         gP.gain.setTargetAtTime(0, JP, lP);
+         for (const PP of vP) try {
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L224` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L875) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L224)

```diff
-   42878: (bb, Lb, Qb) => {
+   43889: (PP, JP, RP) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L226` → after: `L877-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L877-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L877-L885) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L226)

```diff
-       b: () => Ub
+       e: () => zP,
+       i: () => xP,
+       l: () => gP,
+       m: () => vP,
+       o: () => yP,
+       s: () => IP,
+       t: () => lP,
+       w: () => jP,
+       z: () => LP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L228-L230` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L887-L888) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L228-L230)

```diff
-     var Yb = Qb(42883),
-       Vb = Qb(40235),
-       Hb = Qb(40504);
+     var AP = RP(3884),
+       fP = RP(2437);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L232-L235` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L890-L891) · [Before (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L232-L235)

```diff
-     function Sb(bb, Lb, Qb, Yb) {
-       if (!(Yb > 0)) return Lb;
-       const Vb = Lb > bb ? Math.min(Lb, bb + Qb / Yb) : Math.max(Lb, bb - Qb / Yb);
-       return Math.abs(Lb - Vb) < 1e-9 ? Lb : Vb
+     function sP(PP) {
+       return (0, AP.g)(fP.b.get("_spectatorHud"), PP, fP.b.get(PP))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L237-L291` → after: `L893-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L893-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L893-L901) · [Before (L237-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L237-L291)

```diff
-     class rb {
-       constructor() {
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fR = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
-           colour: Yb.f,
-           alpha: 0
-         }
-       }
-       getScreen() {
-         return this.screen
-       }
-       fadeOut(bb) {
-         !this.isGoingOut() && this.sinceTurnMs < Yb.m.minFadeTurnMs ? this.waiting = {
-           turn: "out",
-           transition: bb
-         } : (this.waiting = null, this.startOut(bb))
-       }
- ... (39 more removed lines; see GitHub link above)
+     var SP = RP(23),
+       GP = RP(2449);
+     const lP = (0, GP.k)((function() {
+         var PP, JP, RP, AP;
+         return {
+           health: null !== (PP = sP("_health")) && void 0 !== PP ? PP : null,
+           maxHealth: null !== (JP = sP("_totalMaxHealth")) && void 0 !== JP ? JP : null,
+           shield: null !== (RP = sP("_shield")) && void 0 !== RP ? RP : null,
+           maxShield: null !== (AP = sP("maxShield")) && void 0 !== AP ? AP : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L293-L300` → after: `L903-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L903-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L903-L916) · [Before (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L293-L300)

```diff
-         return "in" === this.phase && (Lb.alpha = Sb(Lb.alpha, 0, Hb, this.inMs), Lb.alpha <= 0 && (this.phase = null, this.clearMs = 0)), Qb
-       }
-     }
-     var fb = Qb(42873),
-       mb = Qb(42886),
-       Ab = Qb(40518),
-       Fb = Qb(2364),
-       wb = Qb(40033);
+       }), [], (0, GP.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
+       wP = [{
+         canFly: !1,
+         flying: !1
+       }, {
+         canFly: !1,
+         flying: !0
+       }, {
+         canFly: !0,
+         flying: !1
+       }, {
+         canFly: !0,
+         flying: !0
+       }];
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L303` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L919) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L303)

```diff
-       for (let Qb = 0; Qb < Lb.length; Qb++) Lb[Qb] = bb[Qb]
+       return wP[(PP ? 2 : 0) + (JP ? 1 : 0)]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L305-L306` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L921) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L305-L306)

```diff
- 
-     function Gb(bb, Lb) {
+     const gP = (0, GP.k)((function() {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L308-L309` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L923-L924) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L308-L309)

```diff
-       return null !== (Qb = bb.fov) && void 0 !== Qb ? Qb : Lb.getDefaultFov()
-     }
+       return null !== (PP = sP("_aura")) && void 0 !== PP ? PP : null
+     }), [], (0, GP.j)("_aura", "_spectatorHud"));
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L311-L317` → after: `L926-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L926-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L926-L940) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L311-L317)

```diff
-     function Tb(bb, Lb, Qb, Yb, Vb) {
-       const Hb = 2 / Yb,
-         Sb = Math.exp(-Hb * Vb);
-       for (let rb = 0; rb < bb.length; rb++) {
-         const Yb = bb[rb] - Qb[rb],
-           fb = (Lb[rb] + Hb * Yb) * Vb;
-         bb[rb] = Qb[rb] + (Yb + fb) * Sb, Lb[rb] = (Lb[rb] - Hb * fb) * Sb
+     function jP(PP) {
+       return {
+         watch: JP => (0, SP.o)("shotPlayer", (RP => {
+           let {
+             playerId: AP,
+             damage: fP,
+             wasCrit: sP,
+             distance: SP
+           } = RP;
+           PP(AP) && JP({
+             damage: fP,
+             wasCrit: sP,
+             distance: SP
+           })
+         }))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L321-L426` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L964-L965) · [Before (L321-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L321-L426)

```diff
-       constructor(bb, Lb, Qb, Yb) {
-         var Hb, Sb, rb, fb, mb;
-         this.settings = bb, this.IF = Lb, this.targets = Qb, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Xk = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
-           heading: 0,
-           pitch: 0
-         }, this.points = [], this.forward = [0, 0, 0], this.base = {
-           heading: (0, Vb.s)((0, Fb.i)(null !== (Hb = bb.viewHeading) && void 0 !== Hb ? Hb : 0)),
-           pitch: (0, Vb.i)((0, Fb.i)(null !== (Sb = bb.viewElevation) && void 0 !== Sb ? Sb : 45))
-         }, this.closestDistance = null !== (rb = bb.closestDistance) && void 0 !== rb ? rb : Math.min(6, null !== (fb = bb.furthestDistance) && void 0 !== fb ? fb : 1 / 0), this.furthestDistance = null !== (mb = bb.furthestDistance) && void 0 !== mb ? mb : Math.max(64, this.close … [truncated]
-         const Ab = (0, Vb.h)(this.base.heading, this.base.pitch, this.forward),
-           wb = Yb.position,
-           Xb = this.closestDistance;
-         this.goal = [wb[0] + Ab[0] * Xb, wb[1] + Ab[1] * Xb, wb[2] + Ab[2] * Xb, Xb, this.base.heading, this.base.pitch]
-       }
-       update(bb, Lb, Qb) {
-         var Yb, Hb;
- ... (90 more removed lines; see GitHub link above)
+       constructor() {
+         this.shown = null, this.needed = null, this.neededSince = 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L428-L429` → after: `L967-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L967-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L967-L970) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L428-L429)

```diff
-       unapply(bb, Lb) {
-         Lb.heading = (0, Vb.s)(bb.heading - this.yawOffset), Lb.pitch = (0, Vb.i)(bb.pitch - this.pitchOffset)
+       update(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const RP = this.shown;
+         return PP !== this.needed && (this.needed = PP, this.neededSince = JP, null === PP && (this.shown = null)), this.shown !== this.needed && JP - this.neededSince > 200 && (this.shown = this.needed), this.shown !== RP
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L435` → after: `L975-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L975-L977) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L435)

```diff
-       return Math.sqrt(bb[0] * bb[0] + bb[1] * bb[1] + bb[2] * bb[2])
+       return [{
+         translationKey: `touchKeys:${PP}`
+       }]
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L438-L441` → after: `L989-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L989-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L989-L994) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L438-L441)

```diff
-     function Nb(bb, Lb, Qb, Yb, Vb) {
-       const Hb = Vb * Vb,
-         Sb = Hb * Vb;
-       return (2 * Sb - 3 * Hb + 1) * bb + (Sb - 2 * Hb + Vb) * Lb + (-2 * Sb + 3 * Hb) * Qb + (Sb - Hb) * Yb
+     function LP(PP) {
+       return [{
+         translationKey: "touchKeys:tameWith"
+       }, " ", {
+         icon: PP
+       }]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L444-L446` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1069-L1075) · [Before (L444-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L444-L446)

```diff
-     function sb(bb, Lb, Qb, Yb, Vb) {
-       const Hb = Vb * Vb;
-       return (6 * Hb - 6 * Vb) * bb + (3 * Hb - 4 * Vb + 1) * Lb + (-6 * Hb + 6 * Vb) * Qb + (3 * Hb - 2 * Vb) * Yb
+     function lP(PP, JP) {
+       return {
+         item: PP,
+         scale: JP,
+         billboard: arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         thrownRole: !0
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L449-L453` → after: `L1126-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1126-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1126-L1149) · [Before (L449-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L449-L453)

```diff
-     function xb(bb, Lb) {
-       const Qb = Lb[0] - bb[0],
-         Yb = Lb[1] - bb[1],
-         Vb = Lb[2] - bb[2];
-       return Math.sqrt(Qb * Qb + Yb * Yb + Vb * Vb)
+     function sJ(PP) {
+       const JP = new Set,
+         RP = PP => {
+           const AP = [],
+             fP = new Set;
+           for (const sP of PP) {
+             const PP = sP.hasGeometry && 0 === sP.children.length;
+             if (!PP || !fP.has(sP.name)) {
+               if (JP.has(sP.name.toLowerCase())) throw new Error(`Two nodes are named ${sP.name}`);
+               if (JP.add(sP.name.toLowerCase()), PP) fP.add(sP.name), AP.push(sP.name);
+               else {
+                 if (sP.hasGeometry) throw new Error(`Mesh ${sP.name} has nodes under it: put them in a group beside it`);
+                 AP.push(0 === sP.children.length ? {
+                   nodeName: sP.name
+                 } : {
+                   nodeName: sP.name,
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L456-L464` → after: `L1152-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1152-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1152-L1175) · [Before (L456-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L456-L464)

```diff
-     function zb(bb, Lb, Qb, Yb, Vb, Hb) {
-       for (let Sb = 0; Sb < 3; Sb++) Hb[Sb] = Vb ? bb[Sb] * Yb : Qb[Sb] - Lb[Sb];
-       return Vb && function(bb, Lb) {
-         const Qb = lb(bb);
-         if (Qb > Lb) {
-           const Yb = Lb / Qb;
-           bb[0] *= Yb, bb[1] *= Yb, bb[2] *= Yb
-         }
-       }(Hb, 3 * xb(Lb, Qb)), Hb
+     function SJ(PP, JP) {
+       const RP = sJ(PP),
+         AP = function(PP, JP) {
+           const RP = PP => PP.hasGeometry && 0 === PP.children.length,
+             AP = PP => PP.children.some((PP => RP(PP) ? !JP(PP.name) : !JP(PP.name) && AP(PP))),
+             fP = (PP, AP) => {
+               const SP = new Set;
+               return PP.flatMap((PP => RP(PP) ? !AP && !JP(PP.name) || SP.has(PP.name) ? [] : (SP.add(PP.name), [PP.name]) : JP(PP.name) || AP ? [sP(PP)] : fP(PP.children, !1)))
+             },
+             sP = PP => {
+               const JP = fP(PP.children, !1);
+               return {
+                 nodeName: PP.name,
+                 ...AP(PP) ? {
+                   collapsesTo: PP.name
+                 } : {},
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L467-L471` → after: `L1178-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1178-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1178-L1182) · [Before (L467-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L467-L471)

```diff
-     function Pb(bb, Lb, Qb, Yb) {
-       for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = 6 * (Lb[Vb] - bb[Vb]) - 2 * Qb[Vb];
-       if (lb(Yb) < ab)
-         for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = Lb[Vb] - bb[Vb];
-       return Yb
+     function GJ(PP) {
+       return PP.reduce(((PP, JP) => {
+         var RP;
+         return PP + ("string" === typeof JP ? 1 : (void 0 === JP.collapsesTo ? 0 : 1) + GJ(null !== (RP = JP.children) && void 0 !== RP ? RP : []))
+       }), 0)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L475` → after: `L1186-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1186-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1186-L1235) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L475)

```diff
-       return [2 * Lb[0] - bb[0], 2 * Lb[1] - bb[1], 2 * Lb[2] - bb[2]]
+       const RP = PP => PP.getChildren(),
+         AP = PP => {
+           if ("jU" in PP && !0 === PP.jU) throw new Error(`${PP.name} is drawn as an instance of another mesh`);
+           return "getTotalVertices" in PP && PP.getTotalVertices() > 0
+         },
+         fP = PP => {
+           var JP, fP;
+           return !AP(PP) || RP(PP).length > 0 ? null : `${null!==(JP=null===(fP=PP.material)||void 0===fP?void 0:fP.uniqueId)&&void 0!==JP?JP:"none"} ${PP.getVerticesDataKinds().sort().join(",")}`
+         };
+       ! function(PP, JP, RP) {
+         const AP = new Set,
+           fP = PP => {
+             for (const RP of PP) AP.add(RP.name.toLowerCase()), fP(JP(RP))
+           };
+         fP(PP);
+         const sP = new Set,
+ ... (34 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L478-L489` → after: `L1239-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1239-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1239-L1339) · [Before (L478-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L478-L489)

```diff
-     function Jb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-       if (!Hb && !Sb) return 0;
-       const rb = Hb ? bb : 2 * Lb - Qb,
-         fb = Sb ? Qb : 2 * Lb - bb,
-         mb = Hb ? Yb : Vb,
-         Ab = Sb ? Vb : Yb,
-         Fb = (Lb - rb) / mb,
-         wb = (fb - Lb) / Ab;
-       if (Fb * wb <= 0) return 0;
-       const Xb = (fb - rb) / (mb + Ab),
-         Gb = 3 * Math.min(Math.abs(Fb), Math.abs(wb));
-       return Math.max(-Gb, Math.min(Gb, Xb))
+     function IJ(PP, JP, RP) {
+       const AP = UP.i.itemsClient[JP],
+         fP = function(PP) {
+           var JP;
+           const RP = (0, VP.s)(PP);
+           if (null !== RP) return uP.f.enabled && uP.f.hasAnimation(RP) ? {
+             vehicleType: RP,
+             moved: uP.f.bonesMoved(RP)
+           } : null;
+           const AP = null === (JP = IP.f[PP]) || void 0 === JP ? void 0 : JP.meshEntityBones;
+           return null !== AP && void 0 !== AP && AP.length ? {
+             vehicleType: null,
+             moved: new Set(AP)
+           } : null
+         }(JP);
+       if (null === fP || void 0 === AP) return null;
+ ... (85 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L492-L498` → after: `L1342-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1342-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1342-L1346) · [Before (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L492-L498)

```diff
-     function eb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-       const {
-         u: rb,
-         segmentMs: fb
-       } = bb;
-       if (!bb.curved) return Qb + (Yb - Qb) * rb;
-       return Nb(Qb, Jb(Lb, Qb, Yb, bb.beforeMs, fb, Hb, !0) * fb, Yb, Jb(Qb, Yb, Vb, fb, bb.afterMs, !0, Sb) * fb, rb)
+     function gJ(PP) {
+       return PP.flatMap((PP => {
+         var JP;
+         return "string" === typeof PP ? [PP] : [PP.nodeName, ...gJ(null !== (JP = PP.children) && void 0 !== JP ? JP : [])]
+       }))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L501-L502` → after: `L1349-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1349-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1349-L1354) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L501-L502)

```diff
-     function Kb(bb) {
-       return Math.abs(bb.pitch) >= Vb.b
+     function jJ(PP, JP, RP) {
+       JP.name = `${RP}SkeletalVehicleMat`;
+       const AP = (0, YP.eb)(JP);
+       (0, YP.N)(AP), (0, fJ.b)(JP, (() => {
+         (0, AJ.b)(AP, PP), (0, BP.e)(AP, !0)
+       })), (0, fJ.f)(JP)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L505-L569` → after: `L1373-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1373-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1373-L1395) · [Before (L505-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L505-L569)

```diff
-       constructor(bb, Lb, Qb, Yb, Vb) {
-         this.nodes = bb, this.prevNodes = Qb, this.nextNodes = Yb, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.fromAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.toAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.afterAngles = {
-           heading: 0,
-           pitch: 0
-         }, this.borrowedAngles = {
-           heading: 0,
-           pitch: 0
- ... (49 more removed lines; see GitHub link above)
+       constructor() {
+         this.bloxd = void 0, this.mj = void 0
+       }
+       static sourcesFor(PP) {
+         const JP = zJ.sourcesByScene.get(PP);
+         if (JP) return JP;
+         const RP = {
+           boxes: new Map,
+           particleEmitter: null
+         };
+         return zJ.sourcesByScene.set(PP, RP), (0, MP.g)(PP, (() => {
+           for (const PP of [...RP.boxes.values(), RP.particleEmitter]) null === PP || void 0 === PP || PP._rebuild()
+         })), RP
+       }
+       init(PP) {
+         this.bloxd = PP, this.mj = PP.mj;
+ ... (7 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L571-L575` → after: `L1397-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1397-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1397-L1400) · [Before (L571-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L571-L575)

```diff
-         const Sb = null !== (Yb = this.restDirectionTo(Qb, Qb + 1, bb, Lb)) && void 0 !== Yb ? Yb : this.restDirectionTo(Qb, Qb - 1, bb, Lb);
-         return Sb ? (0, Vb.n)(Sb, {
-           heading: 0,
-           pitch: 0
-         }) : null
+         (0, FP.onGameResetOnce)((() => {
+           JP();
+           for (const PP of this.bloxd.pY.YV("isBoard")) this.bloxd.pY.deleteEntity(PP.rV)
+         }))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L577-L582` → after: `L1402-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1402-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1402-L1406) · [Before (L577-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L577-L582)

```diff
-       restDirectionTo(bb, Lb, Qb, Yb) {
-         const Vb = this.nodes[bb],
-           Hb = this.nodes[Lb];
-         if (!Hb || xb(Vb.position, Hb.position) < ab) return null;
-         const [Sb, rb] = Lb > bb ? [Vb, Hb] : [Hb, Vb], fb = zb(Qb[Lb], Sb.position, rb.position, rb.timeMs - Sb.timeMs, Yb, [0, 0, 0]);
-         return Pb(Sb.position, rb.position, fb, [0, 0, 0])
+       handleParticleSystemUpdate(PP, JP, RP) {
+         var AP;
+         (0, qP.d)(this.mj).mergeParticleSystemUpdate((0, kP.b)(PP), JP, RP);
+         const fP = null === (AP = this.bloxd.meshParticleSystems[PP]) || void 0 === AP ? void 0 : AP[JP];
+         (0, cP.J)(fP) || (0, XP.c)(fP, RP)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L584-L614` → after: `L1408-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1408-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1408-L1424) · [Before (L584-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L584-L614)

```diff
-     }
- 
-     function Mb(bb, Lb) {
-       const Qb = bb.lookDirection || Lb.lookDirection ? function(bb, Lb) {
-         if (!bb || !Lb) return bb === Lb;
-         const Qb = lb(bb),
-           Yb = lb(Lb);
-         return Math.hypot(bb[0] / Qb - Lb[0] / Yb, bb[1] / Qb - Lb[1] / Yb, bb[2] / Qb - Lb[2] / Yb) < ab
-       }(bb.lookDirection, Lb.lookDirection) : (Yb = bb.lookAt, Vb = Lb.lookAt, "object" !== typeof Yb || "object" !== typeof Vb ? Yb === Vb : xb(Yb, Vb) < ab);
-       var Yb, Vb;
-       return xb(bb.position, Lb.position) < ab && bb.fov === Lb.fov && Qb
-     }
-     class ob {
-       constructor(bb, Lb, Qb) {
-         if (this.smooth = Lb, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
-             index: 0,
- ... (15 more removed lines; see GitHub link above)
+       getLatestParticleSystemUpdate(PP, JP) {
+         return (0, qP.d)(this.mj).getParticleSystemUpdate((0, kP.b)(PP), null !== JP && void 0 !== JP ? JP : "__root__")
+       }
+       addBoard(PP, JP, RP, AP) {
+         var fP, sP, SP;
+         this.removeBoard(PP, JP, RP);
+         const GP = this.bloxd.blockDataOwner.getBlockData(PP, JP, RP),
+           lP = null !== (fP = null === GP || void 0 === GP || null === (sP = GP.persisted.shared.text) || void 0 === sP ? void 0 : sP.toString()) && void 0 !== fP ? fP : "",
+           wP = null !== (SP = null === GP || void 0 === GP ? void 0 : GP.persisted.shared.textSize) && void 0 !== SP ? SP : 0;
+         this.addBoardTextEntity([PP, JP, RP], 25, (() => {
+           const PP = {
+             position: bP.Cy.Zero(),
+             rotation: bP.Cy.Zero(),
+             rg: bP.Cy.One()
+           };
+           let JP;
+ ... (1 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L616-L619` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1426-L1427) · [Before (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L616-L619)

```diff
-             timeMs: bb.timeMs,
-             position: [...bb.position],
-             keyframe: bb,
-             easing: (0, Hb.o)(null !== (Lb = bb.easing) && void 0 !== Lb ? Lb : "linear")
+             mesh: JP,
+             offset: [.5 + PP.position.x, .5 + PP.position.y, .5 + PP.position.z]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L621-L649` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1429) · [Before (L621-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L621-L649)

```diff
-         }));
-         const Yb = this.nodes[0],
-           Vb = this.nodes[this.nodes.length - 1],
-           Sb = Qb && this.nodes.length > 1;
-         Sb && !Mb(Yb.keyframe, Vb.keyframe) && this.nodes.push({
-           ...Yb,
-           timeMs: Vb.timeMs + (Vb.timeMs - Yb.timeMs) / (this.nodes.length - 1)
-         }), this.loopMs = Sb ? this.nodes[this.nodes.length - 1].timeMs - Yb.timeMs : 0, this.prevNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, -1))), this.nextNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, 1))), this.prevGaps = this.prevNodes.map(((bb, Lb) => bb … [truncated]
-           const Qb = this.prevNodes[Lb],
-             Yb = this.nextNodes[Lb];
-           return function(bb, Lb, Qb, Yb, Vb, Hb) {
-             if (Hb[0] = 0, Hb[1] = 0, Hb[2] = 0, !bb && !Qb) return Hb;
-             const Sb = null !== bb && void 0 !== bb ? bb : gb(null !== Qb && void 0 !== Qb ? Qb : Lb, Lb),
-               rb = null !== Qb && void 0 !== Qb ? Qb : gb(null !== bb && void 0 !== bb ? bb : Lb, Lb),
-               fb = bb ? Yb : Vb,
-               mb = Qb ? Vb : Yb,
- ... (13 more removed lines; see GitHub link above)
+         }))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L651-L653` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1431) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L651-L653)

```diff
-       sample(bb, Lb, Qb, Yb) {
-         const Vb = this.findSegment(this.pathTime(bb));
-         this.samplePosition(Vb, Yb.position), this.aim.sample(Vb, Lb, Yb);
+       addNoticeboardText(PP, JP, RP) {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L655-L656` → after: `L1433-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1433-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1433-L1436) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L655-L656)

```diff
-           beforeIndex: Hb,
-           afterIndex: Sb
+           anchor: AP,
+           rot: fP,
+           width: GP,
+           height: lP
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L658-L673` → after: `L1438-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1438-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1438-L1456) · [Before (L658-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L658-L673)

```diff
-         Yb.fov = eb(Vb, Hb >= 0 ? this.fovAt(Hb, Qb) : 0, this.fovAt(Vb.index, Qb), this.fovAt(Vb.toIndex, Qb), Sb >= 0 ? this.fovAt(Sb, Qb) : 0, Hb >= 0, Sb >= 0)
-       }
-       pathTime(bb) {
-         const Lb = this.nodes[0].timeMs;
-         if (this.loopMs <= 0 || bb <= Lb) return bb;
-         const Qb = bb - Lb;
-         return Lb + Qb - this.loopMs * Math.floor(Qb / this.loopMs)
-       }
-       findSegment(bb) {
-         const Lb = this.nodes,
-           Qb = this.segment;
-         let Yb = Qb.index;
-         for (bb < Lb[Yb].timeMs && (Yb = 0); Yb < Lb.length - 2 && Lb[Yb + 1].timeMs <= bb;) Yb++;
-         const Vb = Math.min(Yb + 1, Lb.length - 1),
-           Sb = Lb[Vb].timeMs - Lb[Yb].timeMs;
-         return Qb.index = Yb, Qb.toIndex = Vb, Qb.segmentMs = Sb, Qb.u = Sb > 0 ? (0, Hb.n)((bb - Lb[Yb].timeMs) / Sb, Lb[Yb].easing) : 1, Qb.curved = this.smooth && Sb > 0, Qb.beforeIndex = this.prevNodes[Yb], Qb.afterIndex = this.nextNodes[Vb], Qb.beforeMs = this.prevGaps[Yb],  … [truncated]
+         this.removeBoard(...AP);
+         const {
+           faceOffset: wP
+         } = sP.l.find((JP => {
+           let {
+             root: RP
+           } = JP;
+           return RP === this.bloxd.getMetaInfo(PP.rootId).rootName
+         })), [IP, , gP] = sP.u[fP][1], [jP, vP] = sP.m[fP], yP = wP + .01, zP = [.5 + IP * (GP - 1) / 2 + jP * yP, .5 - (lP - 1) / 2, .5 + gP * (GP - 1) / 2 + vP * yP];
+         JP = (0, SP.p)(JP, RP, GP, lP);
+         const pP = (0, SP.u)(GP, lP),
+           xP = Math.min(256, 1024 / Math.max(pP.width, pP.height));
+         this.addBoardTextEntity(AP, 25 + Math.max(GP, lP), (() => {
+           const PP = this.createBoardTextPlane(JP, RP, pP.width, pP.height, xP);
+           return PP.rotation = new bP.Cy(0, (fP + 1) * Math.PI / 2, 0), {
+             mesh: PP,
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L675` → after: `L1458-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1458-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1458-L1470) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L675)

```diff
-       samplePosition(bb, Lb) {
+       createBoardTextPlane(PP, JP, RP, AP, sP) {
+         const {
+           og: GP
+         } = this.mj, {
+           Rp: lP
+         } = GP, wP = Math.round(sP * RP), IP = Math.round(sP * AP), gP = (0, CP.f)(this.mj, "BoardDynamicTexture", wP, IP, {
+           mipped: ZP.d.trilinear,
+           unmipped: ZP.d.bilinear
+         }), jP = (0, HP.o)(GP, "BoardPlane", (0, nP.h)({
+           width: RP,
+           height: AP
+         })), vP = sP / 256, yP = (0, DP.h)(gP);
+         fP.e.fontSize = SP.c[JP].ingameFontSize * vP, fP.e.fontWeight = "bold", fP.e.font = "'Jetbrains Mono', monospace", oP.featureFlags.canSeePlayerWrittenText && fP.e.drawText(yP, PP, 0, (-10 - 7 * JP) * vP, wP, IP), (0, CP.k)(gP);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L677-L683` → after: `L1472-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1472-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1472-L1488) · [Before (L677-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L677-L683)

```diff
-           fromTangent: Qb,
-           toTangent: Yb,
-           curved: Vb
-         } = bb, Hb = this.nodes[bb.index].position, Sb = this.nodes[bb.toIndex].position;
-         zb(this.velocities[bb.index], Hb, Sb, bb.segmentMs, Vb, Qb), zb(this.velocities[bb.toIndex], Hb, Sb, bb.segmentMs, Vb, Yb);
-         const rb = bb.u;
-         for (let fb = 0; fb < 3; fb++) Lb[fb] = Vb ? Nb(Hb[fb], Qb[fb], Sb[fb], Yb[fb], rb) : Hb[fb] + (Sb[fb] - Hb[fb]) * rb
+           mirror: zP
+         } = (0, QP.d)({
+           name: "mat",
+           Rp: lP,
+           sets: {
+             specularColor: [0, 0, 0],
+             ambientColor: [1.1, 1.1, 1.1],
+             diffuseColor: [.4, .4, .4],
+             ...(0, CP.h)(gP)
+           },
+           features: PP => {
+             (0, CP.d)(PP, "boards")
+           },
+           unrendered: !0,
+           freeze: !0
+         });
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L685-L687` → after: `L1490-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1490-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1490-L1515) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L685-L687)

```diff
-       fovAt(bb, Lb) {
-         var Qb;
-         return null !== (Qb = this.nodes[bb].keyframe.fov) && void 0 !== Qb ? Qb : Lb
+       addBoardTextEntity(PP, JP, RP) {
+         const {
+           pY: AP
+         } = this.mj, fP = AP.add(PP, 1, 1);
+         let sP = null;
+         AP.oV(fP, "hidingMeshManager", {
+           addMeshComponent: () => {
+             if ((0, MP.d)(this.mj)) return;
+             const {
+               mesh: PP,
+               offset: JP
+             } = RP();
+             sP = PP, AP.oV(fP, AP.names.mesh, {
+               mesh: PP,
+               offset: JP
+             })
+ ... (10 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L689-L692` → after: `L1517-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1517-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1517-L1520) · [Before (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L689-L692)

```diff
-       neighbour(bb, Lb) {
-         const Qb = this.nodes.length - 1,
-           Yb = bb + Lb;
-         return Yb >= 0 && Yb <= Qb ? Yb : this.loopMs <= 0 || Qb < 2 ? -1 : Yb < 0 ? Qb - 1 : 1
+       removeBoard(PP, JP, RP) {
+         const AP = [PP, JP, RP];
+         for (const fP of this.bloxd.pY.YV("isBoard"))
+           if (LP().squaredDistance(this.bloxd.pY.YH(fP.rV), AP) < .01) return void this.bloxd.pY.deleteEntity(fP.rV)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L694-L698` → after: `L1522-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1522-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1522-L1525) · [Before (L694-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L694-L698)

```diff
-       gapMs(bb, Lb) {
-         const Qb = this.nodes.length - 1;
-         if (1 === Lb) {
-           const Lb = bb === Qb ? 0 : bb;
-           return this.nodes[Lb + 1].timeMs - this.nodes[Lb].timeMs
+       removeBoardsInChunk(PP, JP, RP) {
+         for (const AP of this.bloxd.pY.YV("isBoard")) {
+           const [fP, sP, SP] = (0, cP.W)(this.bloxd.pY.YH(AP.rV));
+           fP === PP && sP === JP && SP === RP && this.bloxd.pY.deleteEntity(AP.rV)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L712-L713` → after: `L1528-L1539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1528-L1539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1528-L1539) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L712-L713)

```diff
-       aimPoint(bb) {
-         return "string" !== typeof bb ? (0, fb.q)(bb, 3) ? bb : null : this.resolve(bb, this.readAimPoint, this.lastAimPoints)
+       getThrowableMesh(PP) {
+         const JP = function(PP) {
+             return "Fireball" === PP ? lP("Fireball Block", .95) : "RPG" === PP ? lP("Rocket", .5) : "Obby RPG" === PP ? lP("Obby Rocket", .5) : "Super RPG" === PP ? lP("Super Rocket", .7) : "Grenade Launcher" === PP ? lP("Grenade", .357) : "Iceball" === PP ? lP("Iceball Block",  … [truncated]
+               item: "Bullet",
+               scale: 2,
+               billboard: !1,
+               thrownRole: !1
+             } : lP(PP, .13, !0)
+           }(PP),
+           RP = UP.i.itemsClient[JP.item],
+           AP = JP.thrownRole ? RP.getMeshWithRole(JP.scale, TP.b.thrown) : RP.getMesh(JP.scale);
+         return JP.billboard && (AP.billboardMode = hP.d.BILLBOARDMODE_Y), AP
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L715-L717` → after: `L1541-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1541-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1541-L1544) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L715-L717)

```diff
-       currentAimPoint(bb) {
-         const Lb = "string" === typeof bb ? this.IF.getEntityAimPoint(bb) : bb;
-         return Lb && (0, fb.q)(Lb, 3) ? Lb : null
+       newMeshParticleSystem(PP, JP) {
+         const RP = this.mj.og.YM(),
+           AP = this.newParticleSystem(RP, JP);
+         return AP.emitter = PP, AP.emitRate = JP.emitRate, AP
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L719-L720` → after: `L1546-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1546-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1546-L1559) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L719-L720)

```diff
-       feetPosition(bb) {
-         return this.resolve(bb, this.readFeet, this.lastFeet)
+       newParticleSystem(PP, JP) {
+         const RP = Math.ceil("manualEmitCount" in JP ? JP.manualEmitCount : JP.emitRate * JP.maxLifeTime),
+           AP = this.mj.og.QV(`${JP.texture}|minLifetime${JP.minLifeTime}`, RP);
+         if (AP.texture = (0, ZP.n)(PP, (0, zP.g)(JP.texture)), "timeFraction" in JP.colorGradients[0])
+           for (const fP of JP.colorGradients) {
+             const PP = fP.maxColor ? (0, XP.h)(fP.maxColor) : void 0;
+             AP.addColorGradient(fP.timeFraction, (0, XP.h)(fP.minColor), PP)
+           } else {
+             const PP = .99;
+             AP.addColorGradient(1, (0, XP.j)(255, 255, 255, PP), (0, XP.j)(255, 255, 255, 1)), AP.useRampGradients = !0, AP.addColorRemapGradient(0, PP, 1), AP.addColorRemapGradient(1, PP, 1), rP.b.applyRampColoursToPSystem(AP, JP.colorGradients.map((PP => PP.color)))
+           }
+         AP.blendMode = JP.blendMode, AP.minLifeTime = JP.minLifeTime, AP.maxLifeTime = JP.maxLifeTime, AP.minEmitPower = JP.minEmitPower, AP.maxEmitPower = JP.maxEmitPower, AP.minSize = JP.minSize, AP.maxSize = JP.maxSize, AP.gravity = new bP.Cy(JP.gravity[0], JP.gravity[1], JP.g … [truncated]
+         for (const fP of JP.velocityGradients) AP.addVelocityGradient(fP.timeFraction, fP.factor, fP.factor2);
+         return AP
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L722-L724` → after: `L1561-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1561-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1561-L1565) · [Before (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L722-L724)

```diff
-       heading(bb) {
-         const Lb = jb(this.lastHeadings, bb, this.IF.getEntityHeading(bb));
-         return void 0 !== Lb ? Lb : bb === this.IF.localPlayerId ? 0 : this.heading(this.IF.localPlayerId)
+       newSingleBurstParticleSystem(PP) {
+         const JP = this.mj.og.YM(),
+           RP = this.newParticleSystem(JP, PP);
+         (0, XP.s)(this.mj, RP), RP.createBoxEmitter(new bP.Cy(Math.min(PP.dir1[0], PP.dir2[0]), Math.min(PP.dir1[1], PP.dir2[1]), Math.min(PP.dir1[2], PP.dir2[2])), new bP.Cy(Math.max(PP.dir1[0], PP.dir2[0]), Math.max(PP.dir1[1], PP.dir2[1]), Math.max(PP.dir1[2], PP.dir2[2])), ne … [truncated]
+         new rP.c(RP, PP.maxLifeTime).emitAmount(PP.manualEmitCount), this.bloxd.client.gameRecorder.recordParticleEffectPlayed(PP)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L726-L728` → after: `L1567-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1567-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1567-L1572) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L726-L728)

```diff
-       pitch(bb) {
-         var Lb;
-         return null !== (Lb = jb(this.lastPitches, bb, this.IF.getEntityPitch(bb))) && void 0 !== Lb ? Lb : 0
+       tryRetainParticleShader(PP) {
+         if (PP instanceof aP.e) return !1;
+         const JP = `${PP.blendMode}|${PP.useRampGradients}`,
+           RP = zJ.warmParticleShaderKeys,
+           AP = this.mj.og.YM();
+         return zJ.warmedForScene !== AP && (zJ.warmedForScene = AP, RP.clear()), !(RP.has(JP) || RP.size >= zJ.MAX_WARM_PARTICLE_SHADERS) && (RP.add(JP), !0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L730-L732` → after: `L1574-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1574-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1574-L1824) · [Before (L730-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L730-L732)

```diff
-       lookHeading(bb) {
-         var Lb;
-         return null !== (Lb = jb(this.lastLookHeadings, bb, this.IF.getEntityLookHeading(bb))) && void 0 !== Lb ? Lb : this.heading(bb)
+       getEntityMesh(PP, JP, RP) {
+         const AP = this.mj.og.YM();
+         if ("BloxdBlock" === PP) {
+           var fP, sP, SP;
+           const PP = Array.isArray(JP.size) ? JP.size[1] : JP.size,
+             AP = null !== (fP = JP.meshOffset) && void 0 !== fP ? fP : LP().cj(0, PP / 2, 0),
+             GP = PP + .3,
+             lP = IJ(this.mj, JP.blockName, JP.size);
+           if ("number" === typeof lP) return RP(lP), {
+             WU: lP,
+             mesh: null,
+             meshOffset: AP,
+             nameYOffset: GP
+           };
+           if (null !== lP) {
+             return {
+ ... (235 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L734-L737` → after: `L1826-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1826-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1826-L1849) · [Before (L734-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L734-L737)

```diff
-       resolve(bb, Lb, Qb) {
-         const Yb = Lb(bb);
-         let Vb = Qb.get(bb);
-         return Yb && (0, fb.q)(Yb, 3) ? (Vb || (Vb = [0, 0, 0], Qb.set(bb, Vb)), Vb[0] = Yb[0], Vb[1] = Yb[1], Vb[2] = Yb[2], Vb) : Vb || (bb === this.IF.localPlayerId ? null : this.resolve(this.IF.localPlayerId, Lb, Qb))
+       getParticleEmitter(PP, JP, RP) {
+         const AP = `ParticleEmitter|${JSON.stringify(PP)}`,
+           fP = this.mj.og.YM(),
+           sP = zJ.sourcesFor(fP);
+         if (!sP.particleEmitter) {
+           const PP = (0, HP.o)(this.mj.og, `${AP}EntityMesh`, (0, nP.c)({
+             width: 1,
+             height: 1,
+             depth: 1
+           }));
+           PP.visibility = 0, PP.Qy = !0, PP.Uy = !0, PP.lD(!1), PP.sp = !1, (0, WP.f)(PP) || PP.YM().GV(PP), (0, KP.e)(PP), sP.particleEmitter = PP
+         }
+         const SP = sP.particleEmitter.createInstance(`${AP}EntityMeshInstance`);
+         SP.rg.set(PP.width, PP.height, PP.depth), SP.sp = !1, SP.position.set(0, 0, 0);
+         const GP = this.newMeshParticleSystem(SP, PP);
+         if ((0, cP.J)(PP.dir1) || (GP.direction1._x = PP.dir1[0], GP.direction1._y = PP.dir1[1], GP.direction1._z = PP.dir1[2]), (0, cP.J)(PP.dir2) || (GP.direction2._x = PP.dir2[0], GP.direction2._y = PP.dir2[1], GP.direction2._z = PP.dir2[2]), "ring" === PP.emitterShape && (GP. … [truncated]
+ ... (8 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L740-L744` → after: `L1852-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1852-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1852-L1901) · [Before (L740-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L740-L744)

```diff
-     const Eb = 20 * Math.PI / 180,
-       Ob = Math.cos(Eb);
-     class Bb {
-       constructor() {
-         this.distance = -1, this.nearest = new Float64Array(8).fill(1 / 0), this.nearestDir = new Float64Array(24), this.slice = 0, this.sliceLeftMs = 50
+     zJ.sourcesByScene = new WeakMap, zJ.MAX_WARM_PARTICLE_SHADERS = 12, zJ.warmParticleShaderKeys = new Set, zJ.warmedForScene = null;
+     var pJ = RP(41973),
+       xJ = RP(36),
+       LJ = RP(1481),
+       HJ = RP(756),
+       ZJ = RP(6143),
+       nJ = RP(41578),
+       DJ = RP(41715),
+       TJ = RP(433),
+       hJ = RP(134),
+       aJ = RP(42173),
+       YJ = RP(3435),
+       iJ = RP(43833);
+     class WJ extends YJ.EventEmitter {
+       constructor(PP, JP) {
+         super(), JP = JP || {}, this.mj = PP;
+ ... (34 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L746-L754` → after: `L1903-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1903-L1904) · [Before (L746-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L746-L754)

```diff
-       update(bb, Lb, Qb, Yb) {
-         this.advance(Yb);
-         const Vb = this.slice;
-         bb < Lb && (bb < this.nearest[Vb] || !this.holdsAlong(Vb, Qb)) && (this.nearest[Vb] = bb, this.nearestDir.set(Qb, 3 * Vb));
-         let Hb = Math.min(bb, Lb);
-         for (let fb = 0; fb < 8; fb++) this.nearest[fb] < Hb && this.holdsAlong(fb, Qb) && (Hb = this.nearest[fb]);
-         const Sb = this.distance,
-           rb = Sb < 0 || Hb <= Sb ? Hb : Hb + (Sb - Hb) * Math.exp(-Yb / 150);
-         return Lb - rb < .001 ? (this.reset(), Lb) : (this.distance = rb, rb)
+       y_(PP) {
+         this.element.appendChild(PP)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L756-L757` → after: `L1906-L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1906-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1906-L1908) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L756-L757)

```diff
-       reset() {
-         this.distance = -1, this.clearHold()
+       Mq() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         PP || (this.mj.camera.v_ = !0), this.kY.yx = !!PP && this.P_
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L760` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1911) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L760)

```diff
-         this.distance = bb.distance, this.nearest.set(bb.nearest), this.nearestDir.set(bb.nearestDir), this.slice = bb.slice, this.sliceLeftMs = bb.sliceLeftMs
+         this.kY.A_ = !!PP && this.R_ && this.P_
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L762-L763` → after: `L1913-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1913-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1913-L1914) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L762-L763)

```diff
-       clearHold() {
-         this.nearest.fill(1 / 0), this.slice = 0, this.sliceLeftMs = 50
+       get qE() {
+         return this.XE.qE
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L765-L767` → after: `L1916-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1916-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1916-L1917) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L765-L767)

```diff
-       holdsAlong(bb, Lb) {
-         const Qb = 3 * bb;
-         return Lb[0] * this.nearestDir[Qb] + Lb[1] * this.nearestDir[Qb + 1] + Lb[2] * this.nearestDir[Qb + 2] >= Ob
+       get R6() {
+         return this.XE.R6
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L769-L772` → after: `L1919-L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1919-L1923) · [Before (L769-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L769-L772)

```diff
-       advance(bb) {
-         if (bb >= 400) this.clearHold();
-         else
-           for (this.sliceLeftMs -= bb; this.sliceLeftMs <= 0;) this.slice = (this.slice + 1) % 8, this.nearest[this.slice] = 1 / 0, this.sliceLeftMs += 50
+       get w6() {
+         return this.XE.w6
+       }
+       get JY() {
+         return this.XE.JY
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L778-L779` → after: `L1935-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1935-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1935-L1936) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L778-L779)

```diff
-         heading: bb.heading,
-         pitch: bb.pitch
+         element: RP,
+         canvas: OJ(RP)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L783-L784` → after: `L1940-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1940-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1940-L1942) · [Before (L783-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L783-L784)

```diff
-     function tb(bb, Lb) {
-       Number.isFinite(bb.heading) && Number.isFinite(bb.pitch) || (0, Vb.l)(Lb, bb)
+     function OJ(PP) {
+       var JP = PP.querySelector("canvas");
+       return JP || ((JP = document.createElement("canvas")).style.position = "absolute", JP.style.left = "0px", JP.style.top = "0px", JP.style.height = "100%", JP.style.width = "100%", JP.id = "noa-canvas", PP.insertBefore(JP, PP.firstChild)), JP
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L786-L790` → after: `L1944-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1944-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1944-L1962) · [Before (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L786-L790)

```diff
- 
-     function Cb(bb, Lb, Qb, Yb, Hb) {
-       if (Lb) return void(0, Vb.n)(Lb, Hb);
-       const Sb = Yb.aimPoint(Qb);
-       Sb && (0, Vb.r)(bb, Sb, Hb)
+     RP(43837);
+     class rJ extends YJ.EventEmitter {
+       constructor() {
+         super(...arguments), this.snapshots = [], this.depth = 0
+       }
+       x_(PP, JP) {
+         const RP = this._events[PP];
+         if (void 0 === RP) return;
+         if ("function" === typeof RP) return void RP.call(this, JP);
+         const AP = RP.length,
+           fP = this.snapshots[this.depth] ??= [];
+         for (let sP = 0; sP < AP; sP++) fP[sP] = RP[sP];
+         this.depth++;
+         try {
+           for (let PP = 0; PP < AP; PP++) fP[PP].call(this, JP)
+         } finally {
+ ... (3 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L793-L794` → after: `L1971-L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1971-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1971-L1972) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L793-L794)

```diff
-       constructor(bb, Lb, Qb, Yb) {
-         this.settings = bb, this.IF = Lb, this.targets = Qb, this.base = void 0, this.base = hb(Yb)
+       constructor(PP, JP, RP, AP, fP, sP, SP) {
+         this.nj = new FJ(PP.base, PP.vec), this.Rg = JP, this.N_ = !0, this.friction = RP, this.restitution = AP, this.gravityMultiplier = fP, this.Nj = sP, this.r_ = !!SP, this.Cj = -1, this.fluidDrag = -1, this.fluidDragVert = -1, this.fluidDragHoriz = -1, this.kj = null, this. … [truncated]
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L796-L799` → after: `L1974-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1974-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1974-L1975) · [Before (L796-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L796-L799)

```diff
-       update(bb, Lb, Qb) {
-         var Yb;
-         const Vb = this.settings;
-         (0, fb.i)(Vb.position, Qb.position), Cb(Vb.position, Vb.lookDirection, null !== (Yb = Vb.lookAt) && void 0 !== Yb ? Yb : this.IF.localPlayerId, this.targets, this.base), Lb.apply(this.base, Qb), Qb.fov = Gb(Vb, this.IF)
+       loadFromCopy(PP) {
+         this.nj.base[0] = PP.nj.base[0], this.nj.base[1] = PP.nj.base[1], this.nj.base[2] = PP.nj.base[2], this.nj.vec[0] = PP.nj.vec[0], this.nj.vec[1] = PP.nj.vec[1], this.nj.vec[2] = PP.nj.vec[2], this.nj.max[0] = PP.nj.max[0], this.nj.max[1] = PP.nj.max[1], this.nj.max[2] = P … [truncated]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L801-L802` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1977-L1978) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L801-L802)

```diff
-       continueFrom(bb) {
-         bb instanceof qb && (0, Vb.l)(bb.base, this.base)
+       loadStateFromCopy(PP) {
+         kJ.copy(this.nj.base, PP.nj.base), kJ.copy(this.nj.vec, PP.nj.vec), kJ.copy(this.nj.max, PP.nj.max), kJ.copy(this.Yp, PP.Yp), kJ.copy(this.resting, PP.resting), this.inFluid = PP.inFluid, this.ratioInFluid = PP.ratioInFluid, kJ.copy(this.q_, PP.q_), kJ.copy(this.e_, PP.e_ … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L804-L805` → after: `L1980-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1980-L1981) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L804-L805)

```diff
-       reset(bb) {
-         tb(this.base, bb)
+       setPosition(PP) {
+         eJ(PP), kJ.subtract(PP, PP, this.nj.base), this.nj.translate(PP), this.B_()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L807-L813` → after: `L1983-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1983-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1983-L1984) · [Before (L807-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L807-L813)

```diff
-     }
-     class ub {
-       constructor(bb, Lb, Qb, Yb) {
-         this.settings = bb, this.IF = Lb, this.targets = Qb, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Xk = [0, 0, 0], this.started = !1, this.pull = new Bb, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
-           heading: 0,
-           pitch: 0
-         }, this.base = hb(Yb), this.goal = [...Yb.position]
+       YH() {
+         return kJ.clone(this.nj.base)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L815-L880` → after: `L1986-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1986-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1986-L1987) · [Before (L815-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L815-L880)

```diff
-       update(bb, Lb, Qb, Yb) {
-         var Hb, Sb;
-         const rb = this.settings,
-           mb = null !== (Hb = rb.target) && void 0 !== Hb ? Hb : this.IF.localPlayerId,
-           Ab = this.targets.feetPosition(mb),
-           Fb = "eye" === rb.anchor,
-           wb = Fb && !rb.lookDirection && void 0 === rb.lookAt;
-         this.drag.update(Yb);
-         let Xb = !1;
-         var kb, ib;
-         Ab && (Xb = this.foundFeet && xb(this.lastFeet, Ab) > 32 + .1 * bb, (0, fb.i)(Ab, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (kb = Fb ? this.targets.aimPoint(mb) : null) && void 0 !== kb ? kb : Ab, mb), wb || this.drag.orbit(this.goal, null !== (ib = thi … [truncated]
-         const ab = null !== (Sb = rb.smoothMs) && void 0 !== Sb ? Sb : 0;
-         !this.started || ab < 1 || Xb ? ((0, fb.i)(this.goal, this.smoothed), this.Xk.fill(0), this.started = !0) : Tb(this.smoothed, this.Xk, this.goal, ab, bb), Xb && this.pull.reset(), (0, fb.i)(this.smoothed, Qb.position);
-         const lb = !0 === rb.avoidTerrain ? this.pullIn(mb, bb, Qb) : 1;
-         let Nb = this.goal;
-         if ("target" === rb.offsetSpace) Nb = Qb.position;
- ... (50 more removed lines; see GitHub link above)
+       applyForce(PP) {
+         eJ(PP), this.q_[0] = this.q_[0] + PP[0], this.q_[1] = this.q_[1] + PP[1], this.q_[2] = this.q_[2] + PP[2], this.B_()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L882-L886` → after: `L1989-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1989-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1989-L1990) · [Before (L882-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L882-L886)

```diff
-     }
-     class cb {
-       constructor(bb, Lb, Qb, Yb) {
-         var Vb, Hb;
-         this.settings = bb, this.IF = Lb, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = bb.keyframes.length > 0 ? new ob(bb.keyframes, null === (Vb = bb.smooth) || void 0 === Vb || Vb, null !== (Hb = bb.loop) && void 0  … [truncated]
+       applyImpulse(PP) {
+         eJ(PP), this.e_[0] = this.e_[0] + PP[0], this.e_[1] = this.e_[1] + PP[1], this.e_[2] = this.e_[2] + PP[2], this.B_()
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L888-L891` → after: `L1992-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1992-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1992-L1996) · [Before (L888-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L888-L891)

```diff
-       update(bb, Lb, Qb) {
-         this.elapsedMs += bb;
-         const Yb = Gb(this.settings, this.IF);
-         this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Yb, this.base) : this.base.fov = Yb, (0, fb.i)(this.base.position, Qb.position), Qb.fov = this.base.fov, Lb.apply(this.base, Qb)
+       B_() {
+         this._sleepFrameCount = 10
+       }
+       atRestX() {
+         return this.resting[0]
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L893-L894` → after: `L1998-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L1998-L1999) · [Before (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L893-L894)

```diff
-       continueFrom(bb) {
-         bb instanceof cb && (0, Yb.v)(bb.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = bb.elapsedMs, (0, fb.e)(bb.base, this.base))
+       atRestY() {
+         return this.resting[1]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L896-L897` → after: `L2001-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2001-L2002) · [Before (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L896-L897)

```diff
-       reset(bb) {
-         tb(this.base, bb), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
+       atRestZ() {
+         return this.resting[2]
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L901-L902` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2008-L2013) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L901-L902)

```diff
-     function yb(bb, Lb) {
-       return (0, Yb.y)(bb, Lb)
+     function KJ(PP) {
+       return PP(new dJ([0, 0, 0], [1, 1, 1]), 1, 1, 0, 1, null, !1)
+     }
+ 
+     function BJ() {
+       this.Cj = .1, this.fluidDrag = .4, this.Mj = 2, this.gravity = [0, -10, 0], this.minBounceImpulse = .5
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L906-L923` → after: `L2017-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2017-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2017-L2019) · [Before (L906-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L906-L923)

```diff
-         var Yb;
-         this.settings = bb, this.IF = Lb, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
-         const Vb = null !== Qb && Qb.settings.mode === bb.mode,
-           Hb = Vb ? Qb.pose : Lb.getDefaultPose();
-         this.pose = (0, fb.e)(Hb, (0, fb.l)()), this.lastGoodPose = (0, fb.e)(Vb ? Qb.lastGoodPose : Hb, (0, fb.l)()), this.look = new ib(bb.playerLook), this.targets = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.targets) && void 0 !== Yb ? Yb : new Ib(Lb);
-         const Sb = (0, fb.e)(Hb, (0, fb.l)());
-         Vb && Qb.look.unapply(Sb, Sb), this.mode = function(bb, Lb, Qb, Yb) {
-           switch (bb.mode) {
-             case "fixed":
-               return new qb(bb, Lb, Qb, Yb);
-             case "follow":
-               return new ub(bb, Lb, Qb, Yb);
-             case "path":
-               return new cb(bb, Lb, Qb, Yb);
-             case "frame":
-               return new kb(bb, Lb, Qb, Yb)
- ... (2 more removed lines; see GitHub link above)
+         PP = Object.assign(new BJ, PP), this.gravity = PP.gravity, this.Cj = PP.Cj, this.Mj = PP.Mj, this.fluidDrag = PP.fluidDrag, this.minBounceImpulse = PP.minBounceImpulse, this.bodies = [], this._tickNext = 0, this._tickEnd = 0, this.qj = PP.qj, this.k_ = PP.k_, this.rollbac … [truncated]
+           return new qJ(PP, JP, RP, AP, fP, sP, SP)
+         })), this.testSolid = JP, this.testFluid = RP
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L925-L926` → after: `L2021-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2021-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2021-L2031) · [Before (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L925-L926)

```diff
-       update(bb, Lb) {
-         return this.look.update(bb, Lb), this.mode.update(bb, this.look, this.pose, Lb), (0, fb.m)(this.pose) ? (0, fb.e)(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNo … [truncated]
+       Kj(PP, JP, RP, AP, fP, sP) {
+         PP = PP || new dJ([0, 0, 0], [1, 1, 1]), "undefined" == typeof JP && (JP = 1), "undefined" == typeof RP && (RP = 1), "undefined" == typeof AP && (AP = 0), "undefined" == typeof fP && (fP = 1);
+         var SP = this.M_(PP, JP, RP, AP, fP, sP);
+         return this.bodies.push(SP), SP
+       }
+       M_(PP, JP, RP, AP, fP, sP) {
+         return new qJ(PP, JP, RP, AP, fP, sP)
+       }
+       Bj(PP) {
+         var JP = this.bodies.indexOf(PP);
+         return !(JP < 0) && (this.bodies.splice(JP, 1), JP < this._tickNext && this._tickNext--, JP < this._tickEnd && this._tickEnd--, PP.nj = PP.Nj = null, !0)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L929-L932` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2034) · [Before (L929-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L929-L932)

```diff
- 
-     function Db(bb) {
-       return [0, 0, bb[2], bb[3]]
-     }
+     var CJ = RP(41586);
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L934-L939` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2036-L2037) · [Before (L934-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L934-L939)

```diff
-       constructor(bb) {
-         this.IF = bb, this.settings = {
-           mode: "default"
-         }, this.pending = null, this.fade = new rb, this.shot = null, this.blend = null, this.mixed = (0, fb.l)(), this.output = (0, fb.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
-           length: 3
-         }, (() => [0, 0, 0]))
+       constructor(PP, JP, RP) {
+         this.dg = PP, this.maxResident = JP, this.idleSeconds = RP, this.startMs = performance.now(), this.stamp = -1, this.suppliedSinceSync = !1, this.evictedSecond = -1, this.copied = 0, this.capEvicted = 0, this.ticks = 0
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L941-L969` → after: `L2039-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2039-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2039-L2054) · [Before (L941-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L941-L969)

```diff
-       setSettings(bb) {
-         const Lb = (0, mb.c)(bb);
-         if ((0, Yb.v)(Lb, this.pending ? this.pending.settings : this.settings)) return;
-         const Qb = yb(this.settings, Lb);
-         if (void 0 !== Lb.transition && !Qb) return this.pending = {
-           settings: Lb,
-           shot: "default" === Lb.mode ? null : new Wb(Lb, this.IF, null)
-         }, void this.fade.fadeOut(Lb.transition);
-         const Vb = null !== this.pending;
-         this.pending = null, !Vb && Qb || this.fade.fadeIn(Yb.m.minTransitionFadeMs), this.show(Lb, !1)
-       }
-       show(bb, Lb) {
-         var Qb, Vb;
-         if ((0, Yb.v)(bb, this.settings)) return;
-         const Sb = !Lb && yb(this.settings, bb);
-         this.settings = bb;
- ... (13 more removed lines; see GitHub link above)
+       syncForTick() {
+         this.ticks++, this.sync()
+       }
+       sync() {
+         const PP = this.clockMs();
+         this.suppliedSinceSync ? (this.suppliedSinceSync = !1, this.setStamp(this.nextStamp(PP))) : PP > this.stamp && this.setStamp(PP);
+         const JP = this.clockMs(),
+           RP = Math.floor(JP / 1e3);
+         RP !== this.evictedSecond && (this.evictedSecond = RP, this.evictTo(this.maxResident, this.idleBefore(JP)))
+       }
+       beforeSupply(PP) {
+         const JP = 2 * this.maxResident,
+           RP = this.clockMs();
+         if (this.dg.Zv() + PP > JP) {
+           const AP = Math.max(1, this.maxResident >> 5);
+           this.evictTo(Math.max(0, JP - Math.max(PP, AP)), this.idleBefore(RP))
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L972-L973` → after: `L2058-L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2058-L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2058-L2059) · [Before (L972-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L972-L973)

```diff
-       getSettings() {
-         return this.settings
+       stampWithin(PP) {
+         return Math.max(0, this.clockMs() - Math.ceil(PP))
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L975-L976` → after: `L2061-L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2061-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2061-L2062) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L975-L976)

```diff
-       getScreenFade() {
-         return this.fade.getScreen()
+       evictTo(PP, JP) {
+         this.dg.evict(4294967295, JP), this.dg.Zv() > PP && (this.capEvicted += this.dg.evict(PP, JP))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L978-L979` → after: `L2064-L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2064-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2064-L2065) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L978-L979)

```diff
-       getLoadingPositions() {
-         return this.loadingPositions
+       clockMs() {
+         return Math.floor(performance.now() - this.startMs)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L981-L982` → after: `L2067-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2067-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2067-L2068) · [Before (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L981-L982)

```diff
-       isActive() {
-         return null !== this.shot || null !== this.blend
+       nextStamp(PP) {
+         return Math.max(this.stamp - PP >= 1e3 ? this.stamp : this.stamp + 1, PP)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L984-L1023` → after: `L2070-L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2070-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2070-L2074) · [Before (L984-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L984-L1023)

```diff
-       update(bb, Lb) {
-         const Qb = Number.isFinite(bb) && bb > 0 ? bb : 0;
-         if (this.fade.advance(Qb) && null !== this.pending) {
-           const {
-             settings: bb
-           } = this.pending;
-           this.pending = null, this.show(bb, !0)
-         }
-         this.loadingPositions.length = 0;
-         const Yb = this.pending;
-         if (null !== Yb && void 0 !== Yb && Yb.shot) {
-           const bb = "path" === Yb.settings.mode ? 0 : Qb;
-           this.noteLoadingPosition(Yb.shot.update(bb, fb.b).position)
-         }
-         if (!this.isActive()) return this.hasOutput = !1, null;
-         const Sb = this.shot ? this.shot.update(Qb, Lb) : this.IF.getDefaultPose();
- ... (24 more removed lines; see GitHub link above)
+       idleBefore(PP) {
+         return Math.max(0, PP - 1e3 * this.idleSeconds)
+       }
+       setStamp(PP) {
+         PP >= 4278190080 && (this.dg.Sv(), this.startMs = performance.now(), this.evictedSecond = -1, PP = 0), PP !== this.stamp && (this.stamp = PP, this.dg.Dv(PP))
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1026-L1037` → after: `L2077-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2077-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2077-L2083) · [Before (L1026-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1026-L1037)

```diff
-   },
-   42873: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Vb,
-       e: () => rb,
-       i: () => Sb,
-       l: () => Hb,
-       m: () => mb,
-       q: () => fb,
-       r: () => Ab
-     });
-     var Yb = Qb(40235);
+     const UJ = new Map;
+     class tJ {
+       constructor(PP) {
+         this.error = PP
+       }
+     }
+     class bJ extends Error {}
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1039-L1040` → after: `L2085-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2085-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2085-L2086) · [Before (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1039-L1040)

```diff
-       Qv: 0,
-       bR: 0
+       prefix: "wasm physics: ",
+       suffix: ", so the room worker restarts rather than finish in JS"
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1043-L1048` → after: `L2089-L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2089-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2089-L2107) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1043-L1048)

```diff
-     function Hb() {
-       return {
-         position: [0, 0, 0],
-         heading: 0,
-         pitch: 0,
-         fov: 0
+     function EJ(PP, JP, RP, AP, fP, sP) {
+       let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "it runs in JS";
+       if (RP instanceof bJ) throw RP;
+       JP.wasmFailures++;
+       const GP = ! function(PP) {
+         return PP instanceof Error && Object.getPrototypeOf(PP) === Error.prototype
+       }(RP);
+       let lP = RP instanceof Error ? RP.message : String(RP);
+       if (sP.fatal) {
+         if (RP instanceof WebAssembly.RuntimeError && /unreachable/i.test(RP.message) && null === PP.getLastBloxdWasmPanic()) {
+           const JP = PP.takeBloxdWasmRefusedAllocation();
+           JP > 0 && (lP = `alloc_failed ${JP} bytes; ${lP}`)
+         }
+         PP.markBloxdWasmFailed(RP);
+         const {
+           prefix: JP,
+ ... (3 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1052-L1053` → after: `L2114-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2114-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2114-L2122) · [Before (L1052-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1052-L1053)

```diff
-     function Sb(bb, Lb) {
-       return Lb[0] = bb[0], Lb[1] = bb[1], Lb[2] = bb[2], Lb
+     function uJ(PP, JP, RP, AP) {
+       var fP;
+       let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UJ;
+       const SP = performance.now(),
+         GP = sP.get(PP);
+       if (void 0 !== GP && SP - GP < 6e4) return;
+       sP.set(PP, SP);
+       const lP = JP();
+       AP && console.error(lP), null === (fP = RP.xg) || void 0 === fP || fP.call(RP, lP)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1056-L1057` → after: `L2125-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2125-L2126) · [Before (L1056-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1056-L1057)

```diff
-     function rb(bb, Lb) {
-       return Sb(bb.position, Lb.position), Lb.heading = bb.heading, Lb.pitch = bb.pitch, Lb.fov = bb.fov, Lb
+     function PR(PP) {
+       return "failed" !== PP.getBloxdWasmStatus()
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1061` → after: `L2130-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2130-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2130-L2132) · [Before (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1061)

```diff
-       return Array.isArray(bb) && bb.length === Lb && bb.every(Number.isFinite)
+       if (PR(PP)) try {
+         JP.free()
+       } catch {} else JP.__destroy_into_raw()
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1065-L1070` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2147) · [Before (L1065-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1065-L1070)

```diff
-       return fb(bb.position, 3) && Number.isFinite(bb.heading) && Number.isFinite(bb.pitch) && Number.isFinite(bb.fov)
-     }
- 
-     function Ab(bb, Lb, Qb, Vb, Hb) {
-       for (let Yb = 0; Yb < 3; Yb++) Hb.position[Yb] = bb.position[Yb] + (Lb.position[Yb] - bb.position[Yb]) * Vb;
-       return Hb.heading = (0, Yb.s)(bb.heading + Qb * Vb), Hb.pitch = bb.pitch + (Lb.pitch - bb.pitch) * Vb, Hb.fov = bb.fov + (Lb.fov - bb.fov) * Vb, Hb
+       return PP / jR | 0
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1084-L1085` → after: `L2150-L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2150-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2150-L2151) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1084-L1085)

```diff
-     function fb(bb, Lb, Qb, Yb) {
-       return Number.isFinite(bb) ? Math.min(Qb, Math.max(Lb, bb)) : Yb
+     function yR(PP) {
+       return PP % jR * 16
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1088-L1089` → after: `L2154-L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2154-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2154-L2155) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1088-L1089)

```diff
-     function mb(bb, Lb, Qb) {
-       return void 0 !== bb && Number.isFinite(bb) ? Math.min(Qb, Math.max(Lb, bb)) : void 0
+     function zR(PP) {
+       return PP % jR * 21
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1092-L1094` → after: `L2158-L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2158-L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2158-L2159) · [Before (L1092-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1092-L1094)

```diff
-     function Ab(bb) {
-       const Lb = Yb.m.maxCoordinate;
-       return [Math.min(Lb, Math.max(-Lb, bb[0])), Math.min(Lb, Math.max(-Lb, bb[1])), Math.min(Lb, Math.max(-Lb, bb[2]))]
+     function pR() {
+       return !1
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1097-L1098` → after: `L2162-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2162-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2162-L2164) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1097-L1098)

```diff
-     function Fb(bb) {
-       return "string" === typeof bb ? bb : (0, Vb.q)(bb, 3) ? Ab(bb) : void 0
+     function xR(PP, JP) {
+       var RP = (RP, AP, fP) => null !== JP.F_ && AP <= JP.F_ || PP.testSolid(RP, AP, fP);
+       return RP.solidOwner = PP, RP
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1102-L1103` → after: `L2167-L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2167-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2167-L2169) · [Before (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1102-L1103)

```diff
-     function Xb(bb) {
-       return "string" === typeof bb && wb.test(bb)
+     function LR(PP, JP) {
+       var RP = JP.testSolid && JP.testSolid.solidOwner;
+       return (!JP.testSolid || void 0 !== RP && RP !== PP) && (JP.testSolid = xR(PP, JP)), JP.testSolid
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1107-L1111` → after: `L2183-L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2183-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2183-L2185) · [Before (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1107-L1111)

```diff
-       const Lb = [];
-       if (!Array.isArray(bb)) return Lb;
-       for (const Qb of bb.slice(0, Yb.m.maxFrameTargets)) {
-         const bb = Fb(Qb);
-         void 0 === bb || "string" === typeof bb && !Xb(bb) || Lb.push(bb)
+       if (null === hR) {
+         const JP = PP.getBloxdWasm();
+         hR = "function" === typeof JP.Cg && "function" === typeof JP.Mg && YR(JP.Cg(), DR) && YR(JP.Mg(), TR), hR || console.error(new Error("wasm physics: the module's layout differs from wasmPhysicsLayout.ts (a stale @bloxd/wasm build?), so physics and picks cannot run in wasm" … [truncated]
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1116-L1120` → after: `L2190-L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2190-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2190-L2194) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1116-L1120)

```diff
-     function Tb(bb) {
-       if (!(0, Vb.q)(bb, 3)) return;
-       const Lb = Math.max(Math.abs(bb[0]), Math.abs(bb[1]), Math.abs(bb[2])),
-         Qb = Math.hypot(bb[0] / Lb, bb[1] / Lb, bb[2] / Lb);
-       return 0 === Lb || Lb * Qb < Yb.m.minDirectionLength ? void 0 : [bb[0] / Lb / Qb, bb[1] / Lb / Qb, bb[2] / Lb / Qb]
+     function YR(PP, JP) {
+       if (PP.length !== JP.length) return !1;
+       for (let RP = 0; RP < JP.length; RP++)
+         if (PP[RP] !== JP[RP]) return !1;
+       return !0
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1124` → after: `L2198-L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2198-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2198-L2204) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1124)

```diff
-       if (void 0 !== bb) return "string" === typeof bb ? Hb.includes(bb) ? bb : void 0 : (0, Vb.q)(bb, 4) ? [fb(bb[0], 0, 1, 0), fb(bb[1], Yb.m.minEasingY, Yb.m.maxEasingY, 0), fb(bb[2], 0, 1, 1), fb(bb[3], Yb.m.minEasingY, Yb.m.maxEasingY, 1)] : "linear"
+       if (Number.isNaN(PP)) return "NaN";
+       if (!Number.isFinite(PP)) return PP > 0 ? "inf" : "-inf";
+       if (0 === PP) return Object.is(PP, -0) ? "-0.0" : "0.0";
+       const JP = Math.abs(PP);
+       if (JP >= 1e16 || JP < 1e-4) return PP.toExponential().replace("e+", "e");
+       const RP = String(PP);
+       return RP.includes(".") ? RP : RP + ".0"
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1128-L1132` → after: `L2208-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2208-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2208-L2214) · [Before (L1128-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1128-L1132)

```diff
-       if (bb) return {
-         maxYaw: fb(bb.maxYaw, 0, Yb.m.maxPlayerLook, 0),
-         maxPitch: fb(bb.maxPitch, 0, Yb.m.maxPlayerLook, 0),
-         returnMs: mb(bb.returnMs, 0, Yb.m.maxReturnMs)
-       }
+       const JP = ["dir", "base", "max", "left"][PP[0]],
+         RP = [PP[2], PP[3], PP[4]].map(iR).join(", ");
+       return "voxel sweep rejected a move it would never finish: " + JP + "[" + PP[1] + "] of [" + RP + "]"
+     }
+ 
+     function mR(PP, JP) {
+       return PP ? JP : 0
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1137-L1145` → after: `L2218-L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2218-L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2218-L2237) · [Before (L1137-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1137-L1145)

```diff
-       var Lb;
-       if ("object" !== typeof bb || null === bb) return;
-       const Qb = Yb.m.maxTransitionMs,
-         Vb = Yb.m.minTransitionFadeMs;
-       return {
-         colour: "string" === typeof bb.colour && ab.test(bb.colour) ? bb.colour : Yb.f,
-         outMs: fb(bb.outMs, Vb, Qb, Vb),
-         holdMs: fb(null !== (Lb = bb.holdMs) && void 0 !== Lb ? Lb : 0, 0, Qb, 0),
-         inMs: fb(bb.inMs, Vb, Qb, Vb)
+       const JP = mR(PP.N_, 1) | mR(PP.r_, 2) | mR(PP.preventFallOffEdge, 4) | mR(PP.alwaysApplyHorizFriction, 8) | mR(PP.slideOnCollision, 16) | mR(PP.rolledBackLastTick, 32) | mR(PP.depenetrate, 64) | mR(PP.inFluid, lR) | mR(PP.Nj, wR) | mR(PP.kj, 512) | mR(PP.wakeInFluid, gR),
+         RP = PP.F_;
+       return null === RP ? JP : "number" === typeof RP ? JP | IR : null
+     }
+ 
+     function rR(PP, JP, RP, AP, fP) {
+       const sP = yR(RP),
+         SP = zR(RP),
+         GP = PP[sP + AR];
+       AP.ratioInFluid = PP[sP + 8], AP._sleepFrameCount = PP[sP + 9];
+       const lP = AP.resting;
+       lP[0] = PP[sP + RR], lP[1] = PP[sP + RR + 1], lP[2] = PP[sP + RR + 2], XR(AP, "inFluid", GP & lR), XR(AP, "rolledBackLastTick", 32 & GP);
+       const wP = AP.nj;
+       if (wP) {
+         const {
+           base: PP,
+ ... (4 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1149-L1150` → after: `L2247-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2247-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2247-L2249) · [Before (L1149-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1149-L1150)

```diff
-     function Nb(bb) {
-       return !0 === bb || void 0
+     function XR(PP, JP, RP) {
+       const AP = 0 !== RP;
+       !!PP[JP] !== AP && (PP[JP] = AP)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1154-L1156` → after: `L2253-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2253-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2253-L2255) · [Before (L1154-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1154-L1156)

```diff
-       if ("object" !== typeof bb || null === bb) return !1;
-       const Lb = bb.lookAt;
-       return Number.isFinite(bb.timeMs) && (0, Vb.q)(bb.position, 3) && (void 0 === Lb || "string" === typeof Lb || (0, Vb.q)(Lb, 3))
+       var JP;
+       const RP = NR(PP);
+       return 65536 * (null !== (JP = PP.U_) && void 0 !== JP ? JP : 0) + RP
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1160-L1168` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2259) · [Before (L1160-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1160-L1168)

```diff
-       return {
-         ...bb,
-         timeMs: fb(bb.timeMs, 0, Yb.m.maxPathMs, 0),
-         position: Ab(bb.position),
-         lookAt: Fb(bb.lookAt),
-         lookDirection: Tb(bb.lookDirection),
-         fov: mb(bb.fov, Yb.m.minFov, Yb.m.maxFov),
-         easing: kb(bb.easing)
-       }
+       return Math.max(PP.mv.length, PP.Wv.length)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1171-L1175` → after: `L2262-L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2262-L2266) · [Before (L1171-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1171-L1175)

```diff
-     function zb(bb) {
-       const Lb = [];
-       if (!Array.isArray(bb)) return Lb;
-       for (const Qb of bb.slice(0, Yb.m.maxKeyframes)) {
-         if (!sb(Qb)) continue;
+     function cR(PP, JP) {
+       const RP = new Uint8Array(PP + 1),
+         AP = new Uint32Array(PP + 2),
+         fP = [];
+       for (let sP = 0; sP <= PP; sP++) {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1177` → after: `L2268-L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2268-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2268-L2280) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1177)

```diff
-         (0 === Lb.length || bb.timeMs > Lb[Lb.length - 1].timeMs) && Lb.push(bb)
+         if (RP[sP] = FR(PP), Array.isArray(PP)) {
+           if (PP.length % 6 !== 0) return null;
+           for (const JP of PP) {
+             if ("number" !== typeof JP) return null;
+             fP.push(JP)
+           }
+         }
+         AP[sP + 1] = fP.length
+       }
+       return {
+         kinds: RP,
+         shapeOffsets: AP,
+         shapes: Float64Array.from(fP)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1183-L1249` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2285) · [Before (L1183-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1183-L1249)

```diff
-       if ("object" !== typeof bb || null === bb) return {
-         mode: "default"
-       };
-       const Lb = {
-           blendInMs: mb(bb.blendInMs, 0, Yb.m.maxBlendInMs),
-           blendEasing: kb(bb.blendEasing),
-           transition: lb(bb.transition),
-           letterbox: Nb(bb.letterbox),
-           hideHud: Nb(bb.hideHud)
-         },
-         Qb = {
-           mode: "default",
-           ...Lb
-         };
-       if ("default" === bb.mode || "fixed" === bb.mode && !(0, Vb.q)(bb.position, 3)) return Qb;
-       const Hb = {
- ... (51 more removed lines; see GitHub link above)
+       return Array.isArray(PP) ? 2 : PP ? 1 : 0
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1266` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2289) · [Before (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1266)

```diff
-         this.host = bb, this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
+         this.mirror = PP, this.supplied = new Set, this.absentMisses = !1
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1268-L1280` → after: `L2291-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2291-L2292) · [Before (L1268-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1268-L1280)

```diff
-       get wantsEligible() {
-         return this.bodyIn || this.exitPending
-       }
-       pF(bb) {
-         const Lb = bb.bodyInLava,
-           Qb = this.prevVy,
-           Vb = this.prevHspeed;
-         this.prevVy = (0, Yb.b)(bb.bZ, 0), this.prevHspeed = (0, Yb.b)(bb.hspeed, 0);
-         const Sb = this.prevEligible;
-         this.prevEligible = bb.eligible, this.primed || (this.primed = !0, this.bodyIn = Lb, this.inSinceMs = Lb ? bb.nowMs : 1 / 0, this.outSinceMs = Lb ? 1 / 0 : -1 / 0, this.lastJumpMs = bb.nowMs), bb.jumped && (this.lastJumpMs = bb.nowMs), Lb !== this.bodyIn && (this.bodyIn = … [truncated]
-       }
-       reset() {
-         this.primed = !1, this.bodyIn = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.lastEnterMs = -1 / 0, this.exitPending = !1, this.lastJumpMs = -1 / 0, this.prevEligible = !1, this.prevVy = 0, this.prevHspeed = 0
+       Yg() {
+         this.supplied.size > 0 && this.supplied.clear(), this.absentMisses = this.mirror.picksSupplyAbsent
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1282-L1288` → after: `L2294-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2294-L2295) · [Before (L1282-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1282-L1288)

```diff
-       enter(bb, Lb, Qb) {
-         const Hb = bb.nowMs - this.outSinceMs;
-         if (this.outSinceMs = 1 / 0, this.inSinceMs = bb.nowMs, this.exitPending = !1, !bb.eligible || !(bb.nowMs - this.lastJumpMs >= 1e3) || !(Hb >= 1e3) || !(bb.nowMs - this.lastEnterMs >= 1e3)) return;
-         this.lastEnterMs = bb.nowMs;
-         const Sb = Math.max(-Math.min((0, Yb.b)(bb.bZ, Lb), Lb), .5 * Math.max((0, Yb.b)(bb.hspeed, Qb), Qb)),
-           rb = Math.min(1, Math.max(0, (0, Yb.b)(Sb, 0) / 15));
-         this.host.play(Vb, .3 + (.55 - .3) * rb, .95 + .1 * this.host.random())
+       supply(PP) {
+         PP.missRounds++, this.absentMisses && this.alreadySupplied() && (this.absentMisses = !1), this.mirror.supplyMisses(this.absentMisses ? "generate" : "load")
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1290-L1314` → after: `L2297-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2297-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2297-L2306) · [Before (L1290-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1290-L1314)

```diff
-     }
-   },
-   42643: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Hb
-     });
-     var Yb = Qb(42633),
-       Vb = Qb(42648);
-     const Hb = [...Yb.b, ...Vb.f]
-   },
-   42821: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb
-     });
-     var Yb = Qb(3897),
-       Vb = Qb.n(Yb);
- ... (9 more removed lines; see GitHub link above)
+       alreadySupplied() {
+         const PP = this.mirror.dg,
+           JP = PP.vv(),
+           RP = this.mirror.wasm.wasmView(Int32Array, PP.yv(), 3 * JP);
+         let AP = JP > 0;
+         for (let fP = 0; fP < RP.length; fP += 3) {
+           const PP = `${RP[fP]},${RP[fP+1]},${RP[fP+2]}`;
+           this.supplied.has(PP) || (AP = !1, this.supplied.add(PP))
+         }
+         return AP
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1336-L1340` → after: `L2311-L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2311-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2311-L2312) · [Before (L1336-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1336-L1340)

```diff
-       return Lb / (2 * Math.tan(Qb / 2)) > Sb ? bb : mb(bb)
-     }
- 
-     function mb(bb) {
-       return bb.map((bb => bb.replace(Hb, "/textures/skyBoxes/$1/1024/$2")))
+       if (!JP.b_) throw new Error(`wasm physics: a pick ${RP}, and picks here run only in wasm`);
+       return PP.jsPicks++, JP.b_()
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1342-L1357` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2314) · [Before (L1342-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1342-L1357)

```diff
-   },
-   42648: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Ab,
-       f: () => Fb,
-       g: () => wb
-     });
-     var Yb = Qb(42636);
-     const Vb = "waterEnter",
-       Hb = "waterDive",
-       Sb = "waterSwim",
-       rb = "waterUnder",
-       fb = "waterMove",
-       mb = "waterBubble",
-       Ab = [rb, fb],
-       Fb = [Vb, Hb, Sb, mb, ...Ab];
+     const eR = null;
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1360` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2317) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1360)

```diff
-         this.host = bb, this.primed = !1, this.bodyIn = !1, this.eyeIn = !1, this.outSinceMs = -1 / 0, this.outY = 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.floorY = 0, this.lastSplashMs = -1 / 0, this.swum = 0, this.eyeOutSinceMs = -1 / 0, this.e … [truncated]
+         this.mirror = PP, this.tables = new Map, this.pickIoView = null, this.rounds = void 0, this.rounds = new kR(PP)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1362-L1365` → after: `L2319-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2319-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2319-L2328) · [Before (L1362-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1362-L1365)

```diff
-       pF(bb) {
-         const Lb = bb.eligible && bb.bodyInWater,
-           Qb = bb.eligible && bb.eyeInWater;
-         this.primed || (this.primed = !0, this.bodyIn = Lb, this.outSinceMs = Lb ? 1 / 0 : -1 / 0, this.left(bb.y, !1)), Lb !== this.bodyIn ? (this.bodyIn = Lb, Lb ? this.enter(bb) : (this.outSinceMs = bb.nowMs, this.left(bb.y, bb.onGround || bb.nowMs - this.floorMs <= 500 && bb. … [truncated]
+       pv(PP, JP) {
+         if (!this.mirror.usable()) return qR(PP, JP, "found wasm unusable");
+         let RP;
+         try {
+           RP = this.wasmPick(JP, PP)
+         } catch (AP) {
+           if (AP instanceof tJ) throw AP.error;
+           this.mirror.failed(AP, "a pick", PP), RP = eR
+         }
+         return RP === eR ? qR(PP, JP, "could not settle in wasm") : (PP.wasmPicks++, RP)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1367-L1424` → after: `L2330-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2330-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2330-L2347) · [Before (L1367-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1367-L1424)

```diff
-       reset() {
-         if (this.looping) {
-           for (const bb of Ab) this.host.stopLoop(bb);
-           this.looping = !1
-         }
-         this.eyeIn = !1, this.host.muffle(!1), this.primed = !1, this.bodyIn = !1, this.swum = 0, this.loopQuietSinceMs = 1 / 0, this.eyeOutSinceMs = -1 / 0, this.eyeInSinceMs = 1 / 0, this.outPeak = -1 / 0, this.outLanded = !1, this.floorMs = -1 / 0, this.speed = 0, this.speedMs … [truncated]
-       }
-       left(bb, Lb) {
-         this.outY = bb, this.outPeak = bb, this.outLanded = Lb
-       }
-       enter(bb) {
-         const Lb = bb.nowMs - this.outSinceMs;
-         this.outSinceMs = 1 / 0;
-         const Qb = Lb >= 1e3,
-           Yb = this.outLanded || this.outPeak - this.outY >= 1;
-         (Qb || Yb) && (this.swum = 0);
- ... (42 more removed lines; see GitHub link above)
+       wasmPick(PP, JP) {
+         const RP = this.mirror;
+         if (!RP.beforePick()) return eR;
+         const AP = this.table(PP.test);
+         if (AP < 0) return eR;
+         const {
+           origin: fP,
+           direction: sP,
+           offset: SP
+         } = PP, GP = RP.dg, lP = this.rounds;
+         lP.Yg();
+         for (let wP = 0; wP < 64; wP++) {
+           const RP = this.pickIo();
+           RP[0] = fP[0], RP[1] = fP[1], RP[2] = fP[2], RP[3] = sP[0], RP[4] = sP[1], RP[5] = sP[2], RP[6] = PP.maxDistance, RP[7] = SP ? SP[0] : 0, RP[8] = SP ? SP[1] : 0, RP[9] = SP ? SP[2] : 0, RP[10] = AP, RP[11] = lP.absentMisses ? 1 : 0;
+           const wP = GP.pv();
+           if (2 === wP) {
+ ... (2 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1457-L1461` → after: `L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2377) · [Before (L1457-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1457-L1461)

```diff
-       Hb = null !== bb && void 0 !== bb ? bb : Vb
-     }
- 
-     function rb() {
-       return Hb
+       return Number.isInteger(PP) && Math.abs(PP) <= 1073741823
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1463-L1475` → after: `L2379-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2379-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2379-L2381) · [Before (L1463-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1463-L1475)

```diff
-     const fb = new Set,
-       mb = new Set;
-     let Ab = -1;
-     const Fb = new Set,
-       wb = new Set;
-     let Xb = 0,
-       Gb = 0;
-     const Tb = new Set,
-       kb = new Set;
- 
-     function ib(bb) {
-       return fb.add(bb), () => {
-         fb.delete(bb)
+     class BR {
+       constructor() {
+         this.engine = null, this.offsets = new Float64Array(6), this.source = null, this.desyncVersion = -1, this.types = [], this.walkRects = [], this.cantRects = [], this.nonEmpty = !1, this.valid = !0, this.packedDesyncs = new WeakMap
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1477-L1483` → after: `L2383-L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2383-L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2383-L2387) · [Before (L1477-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1477-L1483)

```diff
-     }
- 
-     function ab(bb, Lb) {
-       for (const Yb of fb) try {
-         Yb(bb)
-       } catch (Qb) {
-         Lb(Qb)
+       setOffsets(PP, JP, RP) {
+         if (!KR(JP[0]) || !KR(JP[1]) || !KR(JP[2])) return !1;
+         this.adopt(PP);
+         const AP = this.offsets;
+         return AP[0] === JP[0] && AP[1] === JP[1] && AP[2] === JP[2] && Object.is(AP[3], RP[0]) && Object.is(AP[4], RP[1]) && Object.is(AP[5], RP[2]) || (AP[0] = JP[0], AP[1] = JP[1], AP[2] = JP[2], AP[3] = RP[0], AP[4] = RP[1], AP[5] = RP[2], PP.Dj(AP[0], AP[1], AP[2], AP[3], AP … [truncated]
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1485-L1489` → after: `L2389-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2389-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2389-L2404) · [Before (L1485-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1485-L1489)

```diff
-     }
- 
-     function lb(bb) {
-       return mb.add(bb), () => {
-         mb.delete(bb)
+       uploadOverrides(PP, JP) {
+         var RP, AP, fP, sP;
+         this.adopt(PP);
+         const SP = null !== (RP = null === (AP = JP.getDesyncedBlockCount) || void 0 === AP ? void 0 : AP.call(JP)) && void 0 !== RP ? RP : 0,
+           GP = 0 === SP ? 0 : null !== (fP = null === (sP = JP.getDesyncVersion) || void 0 === sP ? void 0 : sP.call(JP)) && void 0 !== fP ? fP : -1;
+         if (JP === this.source && GP === this.desyncVersion && -1 !== GP && function(PP, JP) {
+             let RP = 0;
+             for (const AP of PP)
+               if ("number" === typeof AP && JP[RP++] !== AP) return !1;
+             return RP === JP.length
+           }(JP.I9, this.types) && CR(JP.XJ, this.walkRects) && CR(JP.i9, this.cantRects)) return this.valid;
+         this.source = JP, this.desyncVersion = GP, this.types.length = 0;
+         for (const wP of JP.I9) "number" === typeof wP && this.types.push(wP);
+         if (MR(JP.XJ, this.walkRects), MR(JP.i9, this.cantRects), 0 === SP && 0 === this.types.length && 0 === this.walkRects.length && 0 === this.cantRects.length) return this.nonEmpty && (PP.Zj(), this.nonEmpty = !1), this.valid = !0, !0;
+         const lP = 0 === SP ? QR : this.packDesync(JP, SP, GP);
+         return this.valid = null !== lP, lP && (PP.Tj(lP, Float64Array.from(this.types), Float64Array.from(this.walkRects), Float64Array.from(this.cantRects)), this.nonEmpty = !0), this.valid
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1491-L1499` → after: `L2406-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2406-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2406-L2407) · [Before (L1491-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1491-L1499)

```diff
-     }
- 
-     function Nb(bb, Lb) {
-       const Qb = Ab < 0 ? 0 : bb - Ab;
-       Ab = bb;
-       for (const Vb of mb) try {
-         Vb(Qb)
-       } catch (Yb) {
-         Lb(Yb)
+       adopt(PP) {
+         PP !== this.engine && (this.engine = PP, this.offsets.fill(NaN), this.source = null, this.nonEmpty = !1, this.valid = !0)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1501-L1505` → after: `L2409-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2409-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2409-L2422) · [Before (L1501-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1501-L1505)

```diff
-     }
- 
-     function sb(bb) {
-       return Fb.add(bb), () => {
-         Fb.delete(bb)
+       packDesync(PP, JP, RP) {
+         var AP;
+         const fP = this.packedDesyncs.get(PP);
+         if (fP && fP.version === RP && -1 !== RP) return fP.packed;
+         let sP = new Int32Array(4 * JP),
+           SP = 0;
+         return null === (AP = PP.forEachDesyncedBlock) || void 0 === AP || AP.call(PP, ((PP, JP, RP, AP) => {
+           !sP || SP >= sP.length || ! function(PP, JP, RP, AP) {
+             return UR(PP) && UR(JP) && UR(RP) && Number.isInteger(AP) && AP >= 0 && AP <= 65535
+           }(PP, JP, RP, AP) ? sP = null : (sP[SP++] = PP, sP[SP++] = JP, sP[SP++] = RP, sP[SP++] = AP)
+         })), sP && SP !== sP.length && (sP = null), this.packedDesyncs.set(PP, {
+           version: RP,
+           packed: sP
+         }), sP
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1509-L1511` → after: `L2427-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2427-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2427-L2432) · [Before (L1509-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1509-L1511)

```diff
-     function xb(bb) {
-       return wb.add(bb), () => {
-         wb.delete(bb)
+     function CR(PP, JP) {
+       if (6 * PP.length !== JP.length) return !1;
+       for (let RP = 0; RP < PP.length; RP++) {
+         const AP = PP[RP];
+         for (let PP = 0; PP < 6; PP++)
+           if (!Object.is(AP[PP], JP[6 * RP + PP])) return !1
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1513-L1517` → after: `L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2434) · [Before (L1513-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1513-L1517)

```diff
-     }
-     let zb = 0;
- 
-     function Pb(bb) {
-       zb += bb
+       return !0
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1520-L1522` → after: `L2437-L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2437-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2437-L2440) · [Before (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1520-L1522)

```diff
-     function gb() {
-       const bb = zb;
-       return zb = 0, bb
+     function MR(PP, JP) {
+       JP.length = 0;
+       for (const RP of PP)
+         for (let PP = 0; PP < 6; PP++) JP.push(RP[PP])
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1526-L1527` → after: `L2444-L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L2444-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L2444-L3111) · [Before (L1526-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1526-L1527)

```diff
-       return Tb.add(bb), () => {
-         Tb.delete(bb)
+       return PP === (0 | PP)
+     }
+     const tR = new Uint8Array(0);
+     class bR {
+       constructor(PP, JP, RP, AP, fP) {
+         var sP;
+         this.wasm = PP, this.Hg = JP, this.options = RP, this.label = AP, this.handling = fP, this.dg = void 0, this.eviction = void 0, this.registryState = -1, this.unsupported = !1, this.broken = !1, this.Yy = !1, this.picks = new dR(this), this.unreadable = new Map, this.unloa … [truncated]
+       }
+       static acquire(PP, JP, RP, AP, fP, sP) {
+         if (!aR(RP)) return null;
+         let SP;
+         try {
+           SP = PP()
+         } catch (GP) {
+           return EJ(RP, AP, GP, `${fP} mirror`, "creating it", sP), null
+         }
+ ... (652 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1531-L1534` → after: `L39388-L39396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39388-L39396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39388-L39396) · [Before (L1531-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1531-L1534)

```diff
-     function eb(bb) {
-       return kb.add(bb), () => {
-         kb.delete(bb)
-       }
+     function lP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       const AP = {};
+       return JP.forEach((JP => {
+         AP[`${JP} ${PP}`] = [{
+           item: "Maple Wood Planks",
+           amt: RP
+         }]
+       })), AP
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1537-L1538` → after: `L39399-L39409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39399-L39409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39399-L39409) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1537-L1538)

```diff
-     function Kb() {
-       Xb = 0, Gb = 0, Ab = -1
+     function wP(PP, JP, RP) {
+       return {
+         [PP]: [{
+           requires: [{
+             items: [JP],
+             amt: RP
+           }],
+           produces: 4,
+           station: "Artisan Bench"
+         }]
+       }
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1542-L1545` → after: `L39413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39413) · [Before (L1542-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1542-L1545)

```diff
-       if ("paced" === bb) return Gb += Lb, null;
-       if ("drawn" !== bb && "skipped" !== bb) return null;
-       const Qb = Lb + Gb;
-       return Gb = 0, Qb
+       return wP(PP, JP, 3)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1548-L1577` → after: `L39416-L39425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39416-L39425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39416-L39425) · [Before (L1548-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1548-L1577)

```diff
-     function Mb(bb, Lb, Qb, Vb) {
-       const Hb = (0, Yb.j)(Lb),
-         Sb = bb > 0 ? performance.now() : 0;
-       for (let Yb = 0; Yb < bb; Yb++)
-         for (const bb of Tb) try {
-           bb()
-         } catch (rb) {
-           Vb(rb)
-         }
-       if (bb > 0 && Pb(performance.now() - Sb), null !== Qb) {
-         for (const bb of Fb) try {
-           bb(Qb)
-         } catch (rb) {
-           Vb(rb)
-         }
-         Xb += Qb
- ... (14 more removed lines; see GitHub link above)
+     function gP(PP, JP) {
+       return {
+         [PP]: [{
+           requires: [{
+             items: [JP],
+             amt: 5
+           }],
+           produces: 3,
+           station: "Workbench"
+         }]
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1599-L1601` → after: `L39429-L39438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39429-L39438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39429-L39438) · [Before (L1599-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1599-L1601)

```diff
-     function rb(bb) {
-       return Sb.add(bb), () => {
-         Sb.delete(bb)
+     function jP(PP, JP) {
+       return {
+         [PP]: [{
+           requires: [{
+             items: [JP],
+             amt: 4
+           }],
+           produces: 1,
+           station: "Workbench"
+         }]
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1605-L1615` → after: `L39442-L39443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39442-L39443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39442-L39443) · [Before (L1605-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1605-L1615)

```diff
-     function fb(bb) {
-       const Lb = Vb.d[255 & bb];
-       if (void 0 === Lb) return;
-       const Qb = bb >>> 8 & 255,
-         Hb = {
-           action: Lb,
-           down: 0 !== (Qb & Yb.b.Down),
-           flags: Qb,
-           press: bb >>> 16
-         };
-       for (const Yb of Sb) Yb(Hb)
+     function vP(PP, JP) {
+       return wP(PP, JP, 2)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1618` → after: `L39446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39446) · [Before (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1618)

```diff
-   6830: (bb, Lb, Qb) => {
+   42943: (PP, JP, RP) => {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1620-L1624` → after: `L39448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39448) · [Before (L1620-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1620-L1624)

```diff
-       d: () => Vb,
-       h: () => Hb,
-       i: () => Sb,
-       k: () => Yb,
-       n: () => rb
+       c: () => AP.d
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1626-L1896` → after: `L39450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39450) · [Before (L1626-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1626-L1896)

```diff
-     const Yb = {
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
-         F5: 7,
-         F8: 8,
-         F9: 9,
-         Digit0: 10,
-         Digit1: 11,
-         Digit2: 12,
-         Digit3: 13,
-         Digit4: 14,
-         Digit5: 15,
- ... (255 more removed lines; see GitHub link above)
+     var AP = RP(898)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1898` → after: `L39452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39452) · [Before (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1898)

```diff
-   6832: (bb, Lb, Qb) => {
+   36872: (PP, JP, RP) => {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1900-L1902` → after: `L39454-L39455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39454-L39455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39454-L39455) · [Before (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1900-L1902)

```diff
-       b: () => rb,
-       e: () => Sb,
-       i: () => mb
+       c: () => AP,
+       f: () => fP
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1904-L1910` → after: `L39457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39457) · [Before (L1904-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1904-L1910)

```diff
-     var Yb = Qb(3789),
-       Vb = Qb(3796);
-     const Hb = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
- 
-     function Sb(bb) {
-       return bb instanceof HTMLElement && (!!(bb.isContentEditable || bb instanceof HTMLTextAreaElement || bb instanceof HTMLSelectElement) || bb instanceof HTMLInputElement && !Hb.has(bb.type))
-     }
+     const AP = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((PP => [PP, `${PP}_block`])));
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1939-L1943` → after: `L39461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39461) · [Before (L1939-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1939-L1943)

```diff
-       let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
-       let Hb = 0;
-       for (const Vb of fb.values()) Hb |= Vb;
-       return (0, Vb.x)(bb, Hb & bb)
+       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : PP
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1946` → after: `L39464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39464) · [Before (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1946)

```diff
-   42808: (bb, Lb, Qb) => {
+   42766: (PP, JP, RP) => {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1948` → after: `L39466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39466) · [Before (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1948)

```diff
-       e: () => Vb
+       d: () => sP
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1950` → after: `L39468-L39469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39468-L39469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39468-L39469) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1950)

```diff
-     var Yb = Qb(901);
+     var AP = RP(3038);
+     const fP = ["none", "idle", "now"];
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1952-L1986` → after: `L39471-L39501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39471-L39501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39471-L39501) · [Before (L1952-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1952-L1986)

```diff
-     function Vb(bb, Lb, Qb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb) {
-       const wb = Yb.f.aF,
-         Xb = Hb - Qb;
-       let Gb = Xb * (Sb - Vb);
-       Ab.fill(0, 0, Gb);
-       for (let Yb = Math.floor((fb - 1) / wb);
-         (Yb + 1) * wb > rb; Yb--) {
-         const Tb = Yb * wb;
-         for (let kb = Math.floor(Qb / wb); kb * wb < Hb; kb++) {
-           const ib = kb * wb,
-             ab = Math.max(Qb - ib, 0),
-             lb = Math.min(Hb - ib, wb);
-           for (let Hb = Math.floor(Vb / wb); Hb * wb < Sb; Hb++) {
-             const Nb = bb(kb, Yb, Hb);
-             if (!Nb) continue;
-             const sb = Hb * wb,
- ... (19 more removed lines; see GitHub link above)
+     function sP() {
+       const PP = () => (0, AP.D)();
+       return {
+         memoryBytes: () => (0, AP.w)().buffer.byteLength,
+         reserveUpFront: JP => PP().sw(JP),
+         reserveAhead: JP => PP().ll(JP),
+         setCeiling: JP => {
+           PP().wg(JP)
+         },
+         lowWater: () => fP[PP().EG()] ?? "none",
+         stats: () => function(PP) {
+           const JP = new Uint32Array((0, AP.w)().buffer, PP, 17),
+             RP = PP => JP[PP] ?? 0,
+             fP = PP => ({
+               upFront: RP(PP),
+               ahead: RP(PP + 1),
+ ... (15 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1988` → after: `L39503-L39505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39503-L39505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39503-L39505) · [Before (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1988)

```diff
-         }
+         }(PP().eg()),
+         takeBallast: () => PP().Kg(),
+         takePressure: () => PP().Bg()
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L1992-L2092` → after: `L39509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39509) · [Before (L1992-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L1992-L2092)

```diff
-   36525: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Hb,
-       g: () => rb,
-       h: () => Sb,
-       j: () => Vb,
-       n: () => Yb
-     });
-     const Yb = {
-         default: {
-           type: "earth",
-           vertexTint: [137, 207, 240]
-         },
-         gloomy: {
-           type: "custom",
-           nx: "/textures/skyBoxes/gloomy/_nx.jpg",
- ... (85 more removed lines; see GitHub link above)
+   8741: (PP, JP, RP) => {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2094-L2095` → after: `L39511-L39512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39511-L39512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39511-L39512) · [Before (L2094-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2094-L2095)

```diff
-       d: () => fb,
-       f: () => Hb,
+       c: () => AP,
+       e: () => sP,
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2097-L2098` → after: `L39514-L39518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39514-L39518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39514-L39518) · [Before (L2097-L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2097-L2098)

```diff
-       k: () => Sb,
-       l: () => mb
+       l: () => fP,
+       o: () => wP,
+       s: () => IP,
+       t: () => GP,
+       x: () => lP
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2100-L2105` → after: `L39520-L39523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39520-L39523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39520-L39523) · [Before (L2100-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2100-L2105)

```diff
-     const Yb = 64,
-       Vb = 8e3,
-       Hb = 20,
-       Sb = 10,
-       rb = 5e3,
-       fb = rb + 3e3;
+     const AP = ["terrain", "liquid", "model", "sky"],
+       fP = "bloxdSkyLight",
+       sP = "bloxdSky",
+       SP = "bloxdDefaultSkyLight";
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2107-L2112` → after: `L39525-L39532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39525-L39532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39525-L39532) · [Before (L2107-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2107-L2112)

```diff
-     function mb(bb, Lb) {
-       const Qb = JSON.stringify(Lb);
-       return 0 === bb.length || bb.length > Yb || Qb.length > Vb ? (console.error(`Not sending game message ${JSON.stringify(bb.slice(0,Yb))}: its type must be 1-${Yb} characters and its data's JSON at most ${Vb} (${Qb.length})`), null) : {
-         dA: bb,
-         bF: Qb
-       }
+     function GP() {
+       const PP = [];
+       for (const JP of [!1, !0])
+         for (const RP of AP) PP.push({
+           strict: JP,
+           program: RP
+         });
+       return PP
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2125-L2129` → after: `L39535-L39536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39535-L39536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39535-L39536) · [Before (L2125-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2125-L2129)

```diff
-     function rb(bb, Lb) {
-       let Qb = Sb.get(Lb);
-       void 0 === Qb && (Qb = new Map, Sb.set(Lb, Qb));
-       let Vb = Qb.get(bb);
-       return void 0 === Vb && (Vb = `${bb}${(0,Yb.w)(Lb)}`, Qb.set(bb, Vb)), Vb
+     function lP(PP) {
+       return `${PP.strict?"strict":"allow"}.${PP.program}`
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2149-L2150` → after: `L39539-L39540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39539-L39540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39539-L39540) · [Before (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2149-L2150)

```diff
-     function rb(bb, Lb) {
-       return fb(bb, Lb, Sb)
+     function wP(PP) {
+       return !PP.hooks.vertex && !PP.hooks.surface && !PP.hooks.light
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L2154-L2161` → after: `L39544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR39544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L39544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/117.js#L39544) · [Before (L2154-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/117.js#L2154-L2161)

```diff
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       if (bb === Lb || Number.isNaN(bb) && Number.isNaN(Lb)) return !0;
-       if ("object" !== typeof bb || "object" !== typeof Lb || null === bb || null === Lb || Array.isArray(bb) !== Array.isArray(Lb)) return !1;
-       const Yb = bb,
-         Vb = Lb;
-       for (const Hb of new Set([...Object.keys(Yb), ...Object.keys(Vb)]))
-         if (!Qb.includes(Hb) && !fb(Yb[Hb], Vb[Hb])) return !1;
-       return !0
+       return "off" !== JP && (null === PP || PP.some((PP => PP.key.strict === ("strict" === JP) && !wP(PP))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4` → after: `L4-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L1318) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L4)

```diff
-   6805: (bb, Lb, Qb) => {
+   43183: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP,
+       g: () => fP
+     });
+     var AP = RP(42420);
+     const fP = {
+         now: () => performance.now(),
+         after: (PP, JP) => {
+           const RP = setTimeout(JP, PP);
+           return () => {
+             clearTimeout(RP)
+           }
+         }
+       },
+       sP = AP.e / AP.i * 1e3 + 200;
+ ... (1299 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L15` → after: `L1440-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1440-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1440-L1441) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L15)

```diff
-       j: () => pb,
+       h: () => mP,
+       i: () => xP,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L18-L20` → after: `L1444-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1444-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1444-L1446) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L18-L20)

```diff
-       o: () => lb,
-       s: () => sb,
-       w: () => Jb
+       r: () => nP,
+       u: () => YP,
+       y: () => iP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L22` → after: `L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1448) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L22)

```diff
-     var Yb = Qb(6811);
+     var AP = RP(6837);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L31` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1457) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L31)

```diff
-       Hb = null !== bb && void 0 !== bb ? bb : Vb
+       sP = null !== PP && void 0 !== PP ? PP : fP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L123` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1549) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L123)

```diff
-       const Hb = (0, Yb.j)(Lb),
+       const sP = (0, AP.k)(JP),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L155` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1581) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L155)

```diff
-   6830: (bb, Lb, Qb) => {
+   6859: (PP, JP, RP) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L157-L158` → after: `L1583-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1583-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1583-L1622) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L157-L158)

```diff
-       d: () => Vb,
-       h: () => Hb,
+       e: () => lP,
+       f: () => sP,
+       g: () => GP
+     });
+     var AP = RP(3827),
+       fP = RP(6864);
+ 
+     function sP(PP) {
+       let {
+         action: JP,
+         flags: RP
+       } = PP;
+       return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
+     }
+     const SP = new Set;
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L160-L161` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1624) · [Before (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L160-L161)

```diff
-       k: () => Yb,
-       n: () => rb
+       j: () => GP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L435-L456` → after: `L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1898) · [Before (L435-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L435-L456)

```diff
-   44832: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb,
-       i: () => Hb,
-       j: () => Vb
-     });
-     let Yb = null;
- 
-     function Vb(bb) {
-       Yb = bb
-     }
- 
-     function Hb(bb) {
-       Yb === bb && (Yb = null)
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+   6872: (PP, JP, RP) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L459-L460` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1901-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1901-L1902) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L459-L460)

```diff
-       e: () => Sb,
-       i: () => mb
+       c: () => SP,
+       f: () => wP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L462-L463` → after: `L1904-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1904-L1905) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L462-L463)

```diff
-     var Yb = Qb(3789),
-       Vb = Qb(3796);
+     var AP = RP(3827),
+       fP = RP(3833);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L474` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1916) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L474)

```diff
-           Vb !== Lb && (Lb = Vb, bb(Yb.f.UiCapture, Yb.t.Keyboard, 0, 0, Vb ? Yb.t.Keyboard : 0))
+           fP !== JP && (JP = fP, PP(AP.f.UiCapture, AP.q.Keyboard, 0, 0, fP ? AP.q.Keyboard : 0))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L498` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1940) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L498)

```diff
-       fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
+       lP.set(AP, (null !== (RP = lP.get(AP)) && void 0 !== RP ? RP : 0) & ~PP | JP & PP);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L501` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1943) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L501)

```diff
-       return (0, Vb.x)(bb, Hb & bb)
+       return (0, fP.G)(PP, sP & PP)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L504` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1946) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L504)

```diff
-   44786: (bb, Lb, Qb) => {
+   43179: (PP, JP, RP) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L506-L518` → after: `L1948-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1948-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1948-L1995) · [Before (L506-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L506-L518)

```diff
-       $: () => Ob,
-       C: () => gb,
-       E: () => zb,
-       G: () => pb,
-       K: () => Nb,
-       O: () => sb,
-       S: () => kb,
-       T: () => Jb,
-       X: () => ob,
-       Y: () => Gb,
-       cb: () => ab,
-       e: () => Vb,
-       gb: () => ib,
+       d: () => fP
+     });
+     var AP = RP(898);
+ 
+     function fP(PP, JP, RP, fP, sP, SP, GP, lP, wP, IP, gP) {
+       const jP = AP.d.hg,
+         vP = sP - RP;
+       let yP = vP * (SP - fP);
+       IP.fill(0, 0, yP);
+       for (let AP = Math.floor((lP - 1) / jP);
+         (AP + 1) * jP > GP; AP--) {
+         const zP = AP * jP;
+         for (let pP = Math.floor(RP / jP); pP * jP < sP; pP++) {
+           const xP = pP * jP,
+             LP = Math.max(RP - xP, 0),
+             HP = Math.min(sP - xP, jP);
+ ... (32 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L524-L529` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L1998) · [Before (L524-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L524-L529)

```diff
-       m: () => Xb,
-       o: () => Tb,
-       r: () => Kb,
-       t: () => Pb,
-       v: () => Eb,
-       z: () => eb
+       m: () => AP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L533-L561` → after: `L2001-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2001-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L2001-L2105) · [Before (L533-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L533-L561)

```diff
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
-       GeneralCookieSet: 72,
-       CompleteTask: 69,
- ... (13 more removed lines; see GitHub link above)
+         default: {
+           type: "earth",
+           vertexTint: [137, 207, 240]
+         },
+         gloomy: {
+           type: "custom",
+           nx: "/textures/skyBoxes/gloomy/_nx.jpg",
+           ny: "/textures/skyBoxes/gloomy/_ny.jpg",
+           nz: "/textures/skyBoxes/gloomy/_nz.jpg",
+           px: "/textures/skyBoxes/gloomy/_px.jpg",
+           py: "/textures/skyBoxes/gloomy/_py.jpg",
+           pz: "/textures/skyBoxes/gloomy/_pz.jpg"
+         },
+         interstellar: {
+           type: "custom",
+           nx: "/textures/skyBoxes/interstellar/_nx.jpg",
+ ... (89 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L564-L571` → after: `L2108-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2108-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L2108-L2111) · [Before (L564-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L564-L571)

```diff
-       return !ArrayBuffer.isView(bb) || bb instanceof DataView ? Array.isArray(bb) ? bb.map((bb => Lb(bb))) : bb : Array.from(bb, (bb => Lb(bb)))
-     }
- 
-     function Sb(bb) {
-       if ("string" !== typeof bb) return bb;
-       for (let Lb = 0; Lb < bb.length; Lb++) {
-         const Qb = bb.charCodeAt(Lb);
-         if (Qb >= 55296 && Qb <= 57343) return fb.decode(rb.encode(bb))
+       const RP = JSON.stringify(JP);
+       return 0 === PP.length || PP.length > AP || RP.length > fP ? (console.error(`Not sending game message ${JSON.stringify(PP.slice(0,AP))}: its type must be 1-${AP} characters and its data's JSON at most ${fP} (${RP.length})`), null) : {
+         KI: PP,
+         BI: RP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L686-L687` → after: `L2125-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2125-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L2125-L2129) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L686-L687)

```diff
-     function Ib(bb) {
-       return Sb(bb)
+     function GP(PP, JP) {
+       let RP = SP.get(JP);
+       void 0 === RP && (RP = new Map, SP.set(JP, RP));
+       let fP = RP.get(PP);
+       return void 0 === fP && (fP = `${PP}${(0,AP.y)(JP)}`, RP.set(PP, fP)), fP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L690-L692` → after: `L2149-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L2149-L2150) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L690-L692)

```diff
-     function Eb(bb) {
-       return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Sb(Lb.dA), Sb(Lb.bF)];
-       var Lb
+     function GP(PP, JP) {
+       return lP(PP, JP, SP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L695-L697` → after: `L2153-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2153-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/118.js#L2153-L2161) · [Before (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/118.js#L695-L697)

```diff
-     function Ob(bb) {
-       return null === (Lb = bb) || "object" !== typeof Lb ? Lb : [Lb.vS, Lb.RS, Lb.dS];
-       var Lb
+     function lP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       if (PP === JP || Number.isNaN(PP) && Number.isNaN(JP)) return !0;
+       if ("object" !== typeof PP || "object" !== typeof JP || null === PP || null === JP || Array.isArray(PP) !== Array.isArray(JP)) return !1;
+       const AP = PP,
+         fP = JP;
+       for (const sP of new Set([...Object.keys(AP), ...Object.keys(fP)]))
+         if (!RP.includes(sP) && !lP(AP[sP], fP[sP])) return !1;
+       return !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L4)

```diff
-   6817: (bb, Lb, Qb) => {
+   6833: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L6` → after: `L6-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L6-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L6-L505) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L6)

```diff
-       $b: () => Rb,
+       C: () => WP,
+       G: () => LP,
+       H: () => SP,
+       L: () => GP,
+       M: () => aP,
+       b: () => hP,
+       c: () => ZP,
+       g: () => OP,
+       h: () => mP,
+       i: () => xP,
+       k: () => DP,
+       n: () => HP,
+       r: () => nP,
+       u: () => YP,
+       y: () => iP
+     });
+ ... (484 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L13-L17` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L509) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L13-L17)

```diff
-       Fb: () => pb,
-       Gb: () => Kb,
-       I: () => Hb,
-       J: () => sb,
-       Jb: () => hb,
+       H: () => TP,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L19-L20` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L511-L512) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L19-L20)

```diff
-       M: () => wb,
-       Mb: () => Wb,
+       L: () => ZP,
+       P: () => nP,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L22-L25` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L514) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L22-L25)

```diff
-       Qb: () => Cb,
-       Sb: () => ub,
-       Tb: () => cb,
-       U: () => Fb,
+       R: () => YP,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L27-L30` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L516) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L27-L30)

```diff
-       Vb: () => Jb,
-       W: () => fb,
-       Wb: () => eb,
-       Xb: () => Ub,
+       Y: () => yP,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L39-L43` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L524-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L524-L525) · [Before (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L39-L43)

```diff
-       ib: () => Mb,
-       j: () => Nb,
-       kb: () => jb,
-       mb: () => Ib,
-       n: () => nb,
+       i: () => XP,
+       k: () => OP,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L45-L54` → after: `L527-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L527-L529) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L45-L54)

```diff
-       ob: () => ob,
-       p: () => gb,
-       pb: () => Eb,
-       rb: () => Db,
-       t: () => Zb,
-       tb: () => yb,
-       vb: () => qb,
-       wb: () => Ob,
-       x: () => Pb,
-       xb: () => tb
+       s: () => zP,
+       u: () => WP,
+       w: () => hP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L56-L697` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L531) · [Before (L56-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L56-L697)

```diff
-     const Yb = 32,
-       Vb = 33.333333333333336,
-       Hb = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (626 more removed lines; see GitHub link above)
+     var AP = RP(3547);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L699-L809` → after: `L533-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L533-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L533-L561) · [Before (L699-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L699-L809)

```diff
-         Ok: 0,
-         Errors: 1,
-         Fatal: 2
-       },
-       Ab = 16,
-       Fb = {
-         Draws: 1,
-         NetAll: 2,
-         StopForSends: 4
-       },
-       wb = 3,
-       Xb = {
-         ShowFog: 1,
-         Lighting: 2,
-         ChunkFade: 4,
-         CellLight: 8,
- ... (95 more removed lines; see GitHub link above)
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+       GeneralCookieSet: 72,
+       CompleteTask: 69,
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L812-L986` → after: `L564-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L564-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/119.js#L564-L697) · [Before (L812-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/119.js#L812-L986)

```diff
-       return (bb | Lb << 8) >>> 0
-     }
- 
-     function Eb(bb) {
-       return 255 & bb
-     }
- 
-     function Ob(bb) {
-       return bb >>> 8
-     }
- 
-     function Bb(bb) {
-       return bb + 3 & -4
-     }
-     const hb = 16777216,
-       tb = 20;
- ... (159 more removed lines; see GitHub link above)
+       return !ArrayBuffer.isView(PP) || PP instanceof DataView ? Array.isArray(PP) ? PP.map((PP => JP(PP))) : PP : Array.from(PP, (PP => JP(PP)))
+     }
+ 
+     function SP(PP) {
+       if ("string" !== typeof PP) return PP;
+       for (let JP = 0; JP < PP.length; JP++) {
+         const RP = PP.charCodeAt(JP);
+         if (RP >= 55296 && RP <= 57343) return lP.decode(GP.encode(PP))
+       }
+       return PP
+     }
+     const GP = new TextEncoder,
+       lP = new TextDecoder;
+ 
+     function wP(PP) {
+       return PP
+ ... (118 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L4)

```diff
-   39730: (bb, Lb, Qb) => {
+   6854: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L6-L387` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L6) · [Before (L6-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L6-L387)

```diff
-       d: () => Ab,
-       f: () => rb,
-       i: () => mb,
-       j: () => fb,
-       k: () => lb
-     });
-     var Yb = Qb(753),
-       Vb = Qb(2184),
-       Hb = Qb(6817);
-     class Sb {
-       constructor(bb, Lb) {
-         this.width = bb, this.capacity = Lb, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(bb * Lb)
-       }
-       push(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Qb = this.data,
- ... (366 more removed lines; see GitHub link above)
+       $: () => lP,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L390` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L9) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L390)

```diff
-       B: () => Sb,
+       Db: () => qP,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L395-L398` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L12-L14) · [Before (L395-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L395-L398)

```diff
-       Gb: () => Kb,
-       I: () => Hb,
-       J: () => sb,
-       Jb: () => hb,
+       G: () => GP,
+       H: () => AP,
+       Ib: () => xP,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L400-L404` → after: `L16-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L16-L21) · [Before (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L400-L404)

```diff
-       M: () => wb,
-       Mb: () => Wb,
-       Q: () => Xb,
-       Qb: () => Cb,
-       Sb: () => ub,
+       Lb: () => mP,
+       N: () => nP,
+       O: () => uP,
+       Pb: () => WP,
+       R: () => jP,
+       S: () => vP,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L408-L410` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L24) · [Before (L408-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L408-L410)

```diff
-       Vb: () => Jb,
-       W: () => fb,
-       Wb: () => eb,
+       X: () => IP,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L412-L414` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L26-L28) · [Before (L412-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L412-L414)

```diff
-       _: () => xb,
-       _b: () => Vb,
-       b: () => lb,
+       Yb: () => eP,
+       Zb: () => KP,
+       bc: () => BP,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L416` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L30-L33) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L416)

```diff
-       e: () => ab,
+       d: () => HP,
+       eb: () => wP,
+       fc: () => YP,
+       g: () => LP,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L418` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L35) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L418)

```diff
-       h: () => vb,
+       gc: () => iP,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L422-L423` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L39-L42) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L422-L423)

```diff
-       kb: () => jb,
-       mb: () => Ib,
+       jb: () => XP,
+       kc: () => UP,
+       l: () => ZP,
+       lc: () => fP,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L426-L428` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L46-L47) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L426-L428)

```diff
-       ob: () => ob,
-       p: () => gb,
-       pb: () => Eb,
+       pc: () => EP,
+       r: () => aP,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L431-L432` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L50-L51) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L431-L432)

```diff
-       tb: () => yb,
-       vb: () => qb,
+       ub: () => NP,
+       w: () => hP,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L434-L435` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/120.js#L53-L54) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/120.js#L434-L435)

```diff
-       x: () => Pb,
-       xb: () => tb
+       xb: () => QP,
+       zb: () => dP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L133` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L10) · [Before (L4-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L133)

```diff
-   54649: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       CLASSIC_MAX_PLAYERS: () => jb.b,
-       DOCS_AGENT_PART_CHARS: () => hL.e,
-       DOCS_LLMS_FULL_TXT_PATH: () => hL.g,
-       DOCS_LLMS_TXT_PATH: () => hL.h,
-       DOCS_LLMS_TXT_URL: () => hL.k,
-       ROOT_LLMS_TXT_PATH: () => hL.l,
-       allGamemodeSettings: () => Yb.d,
-       arcadeModeStaticConfig: () => Tb.b,
-       arenaStaticConfig: () => SL,
-       backroomsStaticConfig: () => HL.b,
-       battleBoxStaticConfig: () => AL,
-       bedwarsStaticConfig: () => pb.d,
-       bloxdAggregatorConfig: () => rb.d,
-       bloxdPreprodAggregatorConfig: () => fb.c,
- ... (114 more removed lines; see GitHub link above)
+   39974: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => IP,
+       f: () => GP,
+       g: () => wP,
+       h: () => lP,
+       i: () => HP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L135-L416` → after: `L12-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L12-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L12-L74) · [Before (L135-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L135-L416)

```diff
-     var Yb = Qb(127),
-       Vb = Qb(39933),
-       Hb = Qb(1353),
-       Sb = Qb(1374),
-       rb = Qb(1344),
-       fb = Qb(1334),
-       mb = Qb(1341),
-       Ab = Qb(1326),
-       Fb = Qb(1319),
-       wb = Qb(142),
-       Xb = Qb(172),
-       Gb = Qb(145),
-       Tb = Qb(153),
-       kb = Qb(161),
-       ib = Qb(164),
-       ab = Qb(177),
- ... (266 more removed lines; see GitHub link above)
+     var AP = RP(770),
+       fP = RP(2179),
+       sP = RP(6854);
+     class SP {
+       constructor(PP, JP) {
+         this.width = PP, this.capacity = JP, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(PP * JP)
+       }
+       push(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const RP = this.data,
+           AP = this.next * this.width;
+         for (let fP = 0; fP < this.width; fP++) RP[AP + fP] = PP[JP + fP];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (47 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L419-L420` → after: `L77-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L77-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L77-L197) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L419-L420)

```diff
-       return bb.map((bb => `<p>${(0,eL.g)(bb)}</p>`)).join("")
-     }
+       return "js" === PP ? IP.jsClient : IP.wasmClient
+     }
+     class LP {
+       constructor() {
+         this.steps = new SP(GP, gP), this.events = new SP(vP.length, gP), this.frames = new SP(yP.length, gP), this.cameraSets = new SP(sP.g, 256), this.changes = new SP(pP.length, 256)
+       }
+     }
+     const HP = new class {
+       constructor() {
+         this.rings = null, this.sample = new Float64Array(vP.length), this.startedClient = null, this.startedAtMs = 0
+       }
+       get client() {
+         return this.startedClient
+       }
+       start(PP, JP) {
+         this.startedClient = PP, this.startedAtMs = performance.now(), null !== this.rings ? this.change(xP(PP)) : JP && this.allocate()
+ ... (105 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L423` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L200) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L423)

```diff
-       return `<ul>${bb.map((bb=>`<li>${bb}</li>`)).join("")}</ul>`
+       return (0, sP.I)(PP).toFixed(1)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L426-L473` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L203-L207) · [Before (L426-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L426-L473)

```diff
-     function jL(bb) {
-       return oL(bb.map(eL.g))
-     }
- 
-     function IL(bb, Lb) {
-       return oL(bb.similarGames.map((bb => {
-         var Qb, Vb;
-         const Hb = null !== (Qb = null === (Vb = KL.e[bb]) || void 0 === Vb ? void 0 : Vb.name) && void 0 !== Qb ? Qb : Lb(Yb.d[bb].title);
-         return `<a href="${(0,eL.g)((0,eL.x)(bb))}">${(0,eL.g)(Hb)}</a>`
-       })))
-     }
-     async function EL(bb, Lb) {
-       const Qb = (0, eL.C)(bb);
-       if (!Qb) return null;
-       const Yb = await (0, KL.h)(Qb),
-         Vb = (0, KL.g)(Yb),
- ... (32 more removed lines; see GitHub link above)
+     function lP(PP, JP) {
+       return `camera set by ${SP.get(PP[JP+1])}: heading ${`${GP(PP[JP+2])} -> ${GP(PP[JP+4])}`} deg, pitch ${`${GP(PP[JP+3])} -> ${GP(PP[JP+5])}`} deg, at ${PP[JP].toFixed(1)} ms`
+     }
+     var wP = RP(39974);
+     const IP = 2;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L476` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L210) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L476)

```diff
-       return bb || "index"
+       return Number.isFinite(PP) ? String(Math.round(10 * PP) / 10) : String(PP)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L480-L486` → after: `L214-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L214-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L214-L356) · [Before (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L480-L486)

```diff
-       return `/docs/${mb(bb)}.md`
-     }
- 
-     function Fb(bb, Lb) {
-       return `/docs/${mb(bb)}/${Lb+1}.md`
-     }
-     const wb = /^\/docs\/([a-z0-9-]+)(?:\/(\d+))?\.md$/;
+       return Number.isFinite(PP) ? PP.toFixed(1) : String(PP)
+     }
+     class vP {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.rC = 0, this.pastLimit = 0, this.lockSkips = 0, this.Wp = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+       }
+       moved() {
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.rC > 0 || this.dropped > 0 || this.cameraSets > 0
+       }
+       unlooked() {
+         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       }
+       inputWorthLogging() {
+         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       }
+       hasEvent() {
+ ... (127 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L489-L495` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L359-L361) · [Before (L489-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L489-L495)

```diff
-       const Lb = wb.exec(bb);
-       return null === Lb ? null : {
-         name: Lb[1],
-         part: void 0 === Lb[2] ? null : Number(Lb[2])
-       }
-     }
-     const Gb = /^(?:\/studio)?\/docs(?:\/([a-z0-9-]+)(?:\/(\d+))?)?\/?$/;
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       return zP ??= new yP, zP.start(PP, JP), zP.record
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L497-L501` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L363-L365) · [Before (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L497-L501)

```diff
-     function Tb(bb) {
-       const Lb = Gb.exec(bb);
-       if (null === Lb) return null;
-       const [, Qb = "", Yb] = Lb;
-       return void 0 === Yb ? Ab(Qb) : Fb(Qb, Number(Yb) - 1)
+     function xP() {
+       var PP;
+       null === (PP = zP) || void 0 === PP || PP.endTake()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L504-L505` → after: `L368-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L368-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L368-L382) · [Before (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L504-L505)

```diff
-     function kb(bb) {
-       return `/docsHtml/${mb(bb)}.html`
+     function LP() {
+       var PP;
+       null === (PP = zP) || void 0 === PP || PP.droppedCopy()
+     }
+     async function HP(PP) {
+       var JP;
+       null === (JP = zP) || void 0 === JP || JP.takeRecords();
+       const {
+         clientHintsRead: AP,
+         debugDeviceLines: fP
+       } = await RP.e(38).then((() => RP(36846)));
+       await AP, wP.i.save({
+         ...PP,
+         device: fP()
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L508` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L385) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L508)

```diff
-   39933: (bb, Lb, Qb) => {
+   6854: (PP, JP, RP) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L510` → after: `L387-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L387-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L387-L435) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L510)

```diff
-       b: () => Vb
+       $: () => lP,
+       A: () => TP,
+       Ab: () => cP,
+       Db: () => qP,
+       E: () => SP,
+       Fb: () => FP,
+       G: () => GP,
+       H: () => AP,
+       Ib: () => xP,
+       K: () => sP,
+       Lb: () => mP,
+       N: () => nP,
+       O: () => uP,
+       Pb: () => WP,
+       R: () => jP,
+       S: () => vP,
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L512-L517` → after: `L437-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L437-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/121.js#L437-L968) · [Before (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/121.js#L512-L517)

```diff
-     var Yb = Qb(127);
- 
-     function Vb(bb) {
-       var Lb, Qb;
-       return null !== (Lb = null === (Qb = (0, Yb.n)(bb)) || void 0 === Qb ? void 0 : Qb.defaultListedVariation) && void 0 !== Lb ? Lb : bb
-     }
+     const AP = 32,
+       fP = 33.333333333333336,
+       sP = {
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
+ ... (516 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/122.js#L4)

```diff
-   6887: (bb, Lb, Qb) => {
+   55246: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L13` → after: `L6-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L6-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L133) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/122.js#L6-L13)

```diff
-       Howl: () => Vb.Howl,
-       Howler: () => Vb.Howler,
-       howlerOutput: () => fb,
-       howlerResumed: () => zb,
-       musicOutput: () => Nb,
-       readyAudioContext: () => gb,
-       resumeHowler: () => xb,
-       whenAudioOutput: () => kb
+       CLASSIC_MAX_PLAYERS: () => XP.d,
+       DOCS_AGENT_PART_CHARS: () => kJ.b,
+       DOCS_LLMS_FULL_TXT_PATH: () => kJ.e,
+       DOCS_LLMS_TXT_PATH: () => kJ.f,
+       DOCS_LLMS_TXT_URL: () => kJ.j,
+       ROOT_LLMS_TXT_PATH: () => kJ.l,
+       allGamemodeSettings: () => AP.e,
+       arcadeModeStaticConfig: () => zP.d,
+       arenaStaticConfig: () => SJ,
+       backroomsStaticConfig: () => sJ.c,
+       battleBoxStaticConfig: () => IJ,
+       bedwarsStaticConfig: () => mP.e,
+       bloxdAggregatorConfig: () => GP.b,
+       bloxdPreprodAggregatorConfig: () => lP.e,
+       bloxdStagingAggregatorConfig: () => wP.d,
+       bridgeBattleStaticConfig: () => eP.d,
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L15-L21` → after: `L135-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L135-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/122.js#L135-L514) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/122.js#L15-L21)

```diff
-     var Yb, Vb = Qb(6896),
-       Hb = Qb(5503),
-       Sb = Qb(6276);
-     const rb = Vb.Howler,
-       fb = rb;
- 
-     function mb() {
+     var AP = RP(143),
+       fP = RP(40188),
+       sP = RP(1314),
+       SP = RP(1330),
+       GP = RP(1307),
+       lP = RP(1301),
+       wP = RP(1304),
+       IP = RP(1298),
+       gP = RP(1293),
+       jP = RP(156),
+       vP = RP(181),
+       yP = RP(158),
+       zP = RP(163),
+       pP = RP(171),
+       xP = RP(179),
+       LP = RP(185),
+ ... (364 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L23-L177` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/122.js#L516-L517) · [Before (L23-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/122.js#L23-L177)

```diff
-       if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
-       const Qb = navigator.audioSession;
-       let Yb;
-       "auto" === (null === Qb || void 0 === Qb ? void 0 : Qb.type) && (Qb.type = "ambient");
-       try {
-         Yb = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Vb = Yb.createGain();
-       Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
-     }
-     rb._mobileUnloaded = !0;
-     const Ab = rb.volume.bind(Vb.Howler);
- ... (139 more removed lines; see GitHub link above)
+       return null !== (JP = null === (RP = (0, AP.n)(PP)) || void 0 === RP ? void 0 : RP.defaultListedVariation) && void 0 !== JP ? JP : PP
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/123.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/123.js#L2)

```diff
- export const ids = [122, 123];
+ export const ids = [123];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/123.js#L4-L77)

```diff
-   39772: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       countDecodesAs: () => Fb,
-       decodedAudio: () => wb
-     });
-     var Yb = Qb(5095),
-       Vb = Qb(6887);
-     const Hb = Vb.Howler,
-       Sb = new Map;
-     let rb = 0;
-     const fb = {
-         song: 0,
-         sound: 0
-       },
-       mb = new WeakMap,
-       Ab = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   6921: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/123.js#L15-L17) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/123.js#L88-L90)

```diff
-     var Yb, Vb = Qb(6896),
-       Hb = Qb(5503),
-       Sb = Qb(6276);
+     var AP, fP = RP(6930),
+       sP = RP(5610),
+       SP = RP(6333);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/123.js#L23) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/123.js#L96)

```diff
-       if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
+       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/123.js#L35) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/123.js#L108)

```diff
-       Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
+       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/123.js#L79) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/123.js#L152)

```diff
-     }, (0, Sb.g)() && (rb._unlockAudio = () => {
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/123.js#L112) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/123.js#L185)

```diff
-       for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [122, 123, 124];
+ export const ids = [123, 124];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   39772: (bb, Lb, Qb) => {
+   40015: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L9-L10)

```diff
-     var Yb = Qb(5095),
-       Vb = Qb(6887);
+     var AP = RP(5199),
+       fP = RP(6921);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L47)

```diff
-               rb += Qb - (null !== (Yb = Sb.get(Lb)) && void 0 !== Yb ? Yb : 0), Sb.set(Lb, Qb);
+               GP += RP - (null !== (AP = SP.get(JP)) && void 0 !== AP ? AP : 0), SP.set(JP, RP);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L60)

```diff
-     }(0, Yb.g)(wb);
+     }(0, AP.f)(jP);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L77-L90` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L77) · [Before (L77-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L77-L90)

```diff
-   39808: (bb, Lb, Qb) => {
-     async function Yb(bb) {
-       const Lb = await fetch(bb, {
-         priority: "low"
-       });
-       if (!Lb.ok) throw new Error(`Fetching ${bb} failed: HTTP ${Lb.status}`);
-       const Qb = Lb.body.getReader();
-       for (; !(await Qb.read()).done;);
-     }
-     Qb.d(Lb, {
-       c: () => Yb
-     })
-   },
-   6887: (bb, Lb, Qb) => {
+   6921: (PP, JP, RP) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L101-L103` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L88-L90) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L101-L103)

```diff
-     var Yb, Vb = Qb(6896),
-       Hb = Qb(5503),
-       Sb = Qb(6276);
+     var AP, fP = RP(6930),
+       sP = RP(5610),
+       SP = RP(6333);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L109` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L96) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L109)

```diff
-       if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
+       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L121` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L108) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L121)

```diff
-       Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
+       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L165` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L152) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L165)

```diff
-     }, (0, Sb.g)() && (rb._unlockAudio = () => {
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L198` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/124.js#L185) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/124.js#L198)

```diff
-       for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [122, 125];
+ export const ids = [123, 124, 125];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L4)

```diff
-   39894: (bb, Lb, Qb) => {
+   40015: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L11` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L31) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L11)

```diff
-       recoverAudio: () => rb
-     });
-     var Yb = Qb(5503),
-       Vb = Qb(6887),
-       Hb = Qb(6276);
-     let Sb = null;
+       countDecodesAs: () => gP,
+       decodedAudio: () => jP
+     });
+     var AP = RP(5199),
+       fP = RP(6921);
+     const sP = fP.Howler,
+       SP = new Map;
+     let GP = 0;
+     const lP = {
+         song: 0,
+         sound: 0
+       },
+       wP = new WeakMap,
+       IP = new WeakSet;
+ 
+     function gP(PP, JP) {
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L14-L25` → after: `L34-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L34-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L34-L80) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L14-L25)

```diff
-       var Lb;
-       const Qb = Vb.howlerOutput.ctx;
-       if (!Qb) return;
-       if (null === (Lb = Sb) || void 0 === Lb || Lb.abort(), Sb = null, "hidden" !== document.visibilityState && ("running" === Qb.state ? (0, Vb.howlerResumed)() : (0, Vb.resumeHowler)(), bb()), "running" === Qb.state) return;
-       const rb = new AbortController;
-       Sb = rb;
-       const fb = bb => {
-         "running" !== Qb.state ? (0, Yb.e)(bb.timeStamp, Vb.resumeHowler) : rb.abort()
-       };
-       for (const Yb of Hb.c) document.addEventListener(Yb, fb, {
-         capture: !0,
-         signal: rb.signal
+       if (IP.has(PP)) return;
+       IP.add(PP);
+       const JP = 1 === PP.decodeAudioData.length,
+         RP = PP.decodeAudioData.bind(PP);
+       PP.decodeAudioData = (PP, AP, fP) => {
+         const IP = PP => {
+           const JP = sP._howls.filter((PP => "loaded" !== PP._state));
+           try {
+             null === AP || void 0 === AP || AP(PP)
+           } finally {
+             const RP = JP.find((PP => "loaded" === PP._state));
+             void 0 !== RP && "string" === typeof RP._src && function(PP, JP, RP) {
+               var AP;
+               GP += RP - (null !== (AP = SP.get(JP)) && void 0 !== AP ? AP : 0), SP.set(JP, RP);
+               const fP = wP.get(PP);
+               void 0 !== fP && lP[fP]++
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L27-L34` → after: `L82-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L82-L90) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L27-L34)

```diff
-       Qb.addEventListener("statechange", (() => {
-         "running" === Qb.state && rb.abort()
-       }), {
-         signal: rb.signal
-       })
-     }
-   },
-   6887: (bb, Lb, Qb) => {
+       if (!JP.ok) throw new Error(`Fetching ${PP} failed: HTTP ${JP.status}`);
+       const RP = JP.body.getReader();
+       for (; !(await RP.read()).done;);
+     }
+     RP.d(JP, {
+       c: () => AP
+     })
+   },
+   6921: (PP, JP, RP) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L45-L47` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L101-L103) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L45-L47)

```diff
-     var Yb, Vb = Qb(6896),
-       Hb = Qb(5503),
-       Sb = Qb(6276);
+     var AP, fP = RP(6930),
+       sP = RP(5610),
+       SP = RP(6333);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L53` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L109) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L53)

```diff
-       if (rb.ctx || !rb.usingWebAudio || "undefined" === typeof AudioContext || !(0, Sb.g)()) return;
+       if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L65` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L121) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L65)

```diff
-       Vb.gain.setValueAtTime(rb._muted ? 0 : null !== (bb = rb._volume) && void 0 !== bb ? bb : 1, Yb.currentTime), Vb.connect(Yb.destination), rb.ctx = Yb, rb.masterGain = Vb, null === (Lb = rb._setup) || void 0 === Lb || Lb.call(rb)
+       fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L109` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L165) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L109)

```diff
-     }, (0, Sb.g)() && (rb._unlockAudio = () => {
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L142` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/125.js#L198) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/125.js#L142)

```diff
-       for (const Hb of Sb.b) document.addEventListener(Hb, mb, {
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/126.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/126.js#L3)

```diff
- export const ids = [126];
+ export const ids = [123, 126];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/126.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/126.js#L5-L9)

```diff
-   6896: (bb, Lb, Qb) => {
-     var Yb;
-     ! function() {
-       var Vb = function() {
-         this.init()
+   40134: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       recoverAudio: () => GP
+     });
+     var AP = RP(5610),
+       fP = RP(6921),
+       sP = RP(6333);
+     let SP = null;
+ 
+     function GP(PP) {
+       var JP;
+       const RP = fP.howlerOutput.ctx;
+       if (!RP) return;
+       if (null === (JP = SP) || void 0 === JP || JP.abort(), SP = null, "hidden" !== document.visibilityState && ("running" === RP.state ? (0, fP.howlerResumed)() : (0, fP.resumeHowler)(), PP()), "running" === RP.state) return;
+       const GP = new AbortController;
+       SP = GP;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/126.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/126.js#L11-L163)

```diff
-       Vb.prototype = {
-         init: function() {
-           var bb = this || Hb;
-           return bb._counter = 1e3, bb._html5AudioPool = [], bb.html5PoolSize = 10, bb._codecs = {}, bb._howls = [], bb._muted = !1, bb._volume = 1, bb._canPlayEvent = "canplaythrough", bb._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, b … [truncated]
-         },
-         volume: function(bb) {
-           var Lb = this || Hb;
-           if (bb = parseFloat(bb), Lb.ctx || Xb(), "undefined" !== typeof bb && bb >= 0 && bb <= 1) {
-             if (Lb._volume = bb, Lb._muted) return Lb;
-             Lb.usingWebAudio && Lb.masterGain.gain.setValueAtTime(bb, Hb.ctx.currentTime);
-             for (var Qb = 0; Qb < Lb._howls.length; Qb++)
-               if (!Lb._howls[Qb]._webAudio)
-                 for (var Yb = Lb._howls[Qb]._getSoundIds(), Vb = 0; Vb < Yb.length; Vb++) {
-                   var Sb = Lb._howls[Qb]._soundById(Yb[Vb]);
-                   Sb && Sb._node && (Sb._node.volume = Sb._volume * bb)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const AP of sP.f) document.addEventListener(AP, lP, {
+         capture: !0,
+         signal: GP.signal
+       });
+       RP.addEventListener("statechange", (() => {
+         "running" === RP.state && GP.abort()
+       }), {
+         signal: GP.signal
+       })
+     }
+   },
+   6921: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Howl: () => fP.Howl,
+       Howler: () => fP.Howler,
+       howlerOutput: () => lP,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/126.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/126.js#L165-L168)

```diff
-       };
-       var Hb = new Vb,
-         Sb = function(bb) {
-           bb.src && 0 !== bb.src.length ? this.init(bb) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, SP.k)() && (GP._unlockAudio = () => {
+       const PP = GP.ctx;
+       if (GP._audioUnlocked || !PP) return;
+       GP.autoUnlock = !1;
+       const JP = PP.createBuffer(1, 1, 22050);
+       GP._scratchBuffer = JP;
+       const RP = new AbortController;
+       let AP = "afterPaint";
+       const fP = () => {
+           var AP;
+           if (GP._audioUnlocked) return;
+           null === (AP = GP._autoResume) || void 0 === AP || AP.call(GP);
+           const fP = PP.createBufferSource();
+           fP.buffer = JP, fP.connect(PP.destination), fP.start(0), PP.resume().catch((() => {})), fP.onended = () => {
+             fP.disconnect(0), GP._audioUnlocked = !0, RP.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/126.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/126.js#L170-L266)

```diff
-       Sb.prototype = {
-         init: function(bb) {
-           var Lb = this;
-           return Hb.ctx || Xb(), Lb._autoplay = bb.autoplay || !1, Lb._format = "string" !== typeof bb.format ? bb.format : [bb.format], Lb._html5 = bb.html5 || !1, Lb._muted = bb.mute || !1, Lb._loop = bb.loop || !1, Lb._pool = bb.pool || 5, Lb._preload = "boolean" !== typeof bb … [truncated]
-             method: bb.xhr && bb.xhr.method ? bb.xhr.method : "GET",
-             headers: bb.xhr && bb.xhr.headers ? bb.xhr.headers : null,
-             withCredentials: !(!bb.xhr || !bb.xhr.withCredentials) && bb.xhr.withCredentials
-           }, Lb._duration = 0, Lb._state = "unloaded", Lb._sounds = [], Lb._endTimers = {}, Lb._queue = [], Lb._playLock = !1, Lb._onend = bb.onend ? [{
-             AF: bb.onend
-           }] : [], Lb._onfade = bb.onfade ? [{
-             AF: bb.onfade
-           }] : [], Lb._onload = bb.onload ? [{
-             AF: bb.onload
-           }] : [], Lb._onloaderror = bb.onloaderror ? [{
-             AF: bb.onloaderror
-           }] : [], Lb._onplayerror = bb.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const sP of ["touchstart", "touchend"]) document.addEventListener(sP, lP, {
+         capture: !0,
+         signal: RP.signal
+       });
+       for (const sP of SP.c) document.addEventListener(sP, wP, {
+         capture: !0,
+         signal: RP.signal
+       })
+     });
+     let LP = 0;
+     const HP = null === (AP = GP._autoSuspend) || void 0 === AP ? void 0 : AP.bind(fP.Howler);
+ 
+     function ZP() {
+       aP();
+       const {
+         ctx: PP,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/126.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/126.js#L268-L891)

```diff
-           if (!(mb >= Xb)) {
-             var Tb = rb._node;
-             if (Qb._webAudio) {
-               var kb = function() {
-                 Qb._playLock = !1, Gb(), Qb._refreshBuffer(rb);
-                 var bb = rb._muted || Qb._muted ? 0 : rb._volume;
-                 Tb.gain.setValueAtTime(bb, Hb.ctx.currentTime), rb._playStart = Hb.ctx.currentTime, "undefined" === typeof Tb.bufferSource.start ? rb._loop ? Tb.bufferSource.noteGrainOn(0, mb, 86400) : Tb.bufferSource.noteGrainOn(0, mb, Ab) : rb._loop ? Tb.bufferSource.start(0, m … [truncated]
-                   Qb._emit("play", rb._id), Qb._loadQueue()
-                 }), 0)
-               };
-               "running" === Hb.state && "interrupted" !== Hb.ctx.state ? kb() : (Qb._playLock = !0, Qb.once("resume", kb), Qb._clearTimer(rb._id))
-             } else {
-               var ib = function() {
-                 Tb.currentTime = mb, Tb.muted = rb._muted || Qb._muted || Hb._muted || Tb.muted, Tb.volume = rb._volume * Hb.volume(), Tb.playbackRate = rb._rate;
-                 try {
-                   var Yb = Tb.play();
- ... (608 more removed lines; see GitHub link above)
+           PP.suspend().then(AP, AP)
+         },
+         wake: DP
+       } : null
+     }
+ 
+     function nP() {
+       GP._suspendTimer && (clearTimeout(GP._suspendTimer), GP._suspendTimer = null)
+     }
+ 
+     function DP() {
+       const PP = GP.ctx;
+       if (PP && "running" !== PP.state) {
+         if ("suspending" === GP.state) return GP._resumeAfterSuspend = !0, void PP.resume().catch((() => {}));
+         nP(), PP.resume().then(hP, (() => {}))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L893` → after: `L190-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L190-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/126.js#L190-L207) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/126.js#L893)

```diff
-     }()
+     }
+ 
+     function TP() {
+       "suspending" !== GP.state ? hP() : GP._resumeAfterSuspend = !0
+     }
+ 
+     function hP() {
+       var PP;
+       GP.state = "running";
+       for (const JP of GP._howls) JP._emit("resume");
+       null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
+     }
+ 
+     function aP() {
+       var PP;
+       (GP.volume(), GP.ctx && GP.autoUnlock) && (null === (PP = GP._unlockAudio) || void 0 === PP || PP.call(GP))
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L39` → after: `L5-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/127.js#L5-L9) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L39)

```diff
-   6902: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => Nb
-     });
-     var Yb = Qb(1905),
-       Vb = Qb(73),
-       Hb = Qb(1477),
-       Sb = Qb(1400),
-       rb = Qb(1395),
-       fb = Qb(2612),
-       mb = Qb(1889),
-       Ab = Qb(1821),
-       Fb = Qb(1390),
-       wb = Qb(23),
-       Xb = Qb(1811),
-       Gb = Qb(1729),
- ... (20 more removed lines; see GitHub link above)
+   6930: (PP, JP, RP) => {
+     var AP;
+     ! function() {
+       var fP = function() {
+         this.init()
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L41-L47` → after: `L11-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L11-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/127.js#L11-L737) · [Before (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/127.js#L41-L47)

```diff
- 
-     function Nb() {
-       const {
-         t: bb
-       } = (0, Hb.F)(), Lb = (0, mb.useNavigatePreserveSearch)(), Qb = (0, Yb.v)(), {
-         isUserContextUpdating: Nb
-       } = (0, Sb.e)(), sb = (0, fb.d)("studio"), xb = (0, rb.k)(), zb = (Pb = Qb.pathname).startsWith(kb.t) ? null : Pb.startsWith(lb.docs) ? "docs" : Pb.startsWith(lb.leaderboard) ? "leaderboard" : "myGames";
+       fP.prototype = {
+         init: function() {
+           var PP = this || sP;
+           return PP._counter = 1e3, PP._html5AudioPool = [], PP.html5PoolSize = 10, PP._codecs = {}, PP._howls = [], PP._muted = !1, PP._volume = 1, PP._canPlayEvent = "canplaythrough", PP._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, P … [truncated]
+         },
+         volume: function(PP) {
+           var JP = this || sP;
+           if (PP = parseFloat(PP), JP.ctx || vP(), "undefined" !== typeof PP && PP >= 0 && PP <= 1) {
+             if (JP._volume = PP, JP._muted) return JP;
+             JP.usingWebAudio && JP.masterGain.gain.setValueAtTime(PP, sP.ctx.currentTime);
+             for (var RP = 0; RP < JP._howls.length; RP++)
+               if (!JP._howls[RP]._webAudio)
+                 for (var AP = JP._howls[RP]._getSoundIds(), fP = 0; fP < AP.length; fP++) {
+                   var SP = JP._howls[RP]._soundById(AP[fP]);
+                   SP && SP._node && (SP._node.volume = SP._volume * PP)
+                 }
+ ... (711 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L49-L57` → after: `L739-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L739-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/127.js#L739-L887) · [Before (L49-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/127.js#L49-L57)

```diff
-       const gb = function(bb) {
-         return bb.startsWith(kb.t) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: lb.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(PP) {
+         var JP = this;
+         if (!JP.ctx || !JP.ctx.listener) return JP;
+         for (var RP = JP._howls.length - 1; RP >= 0; RP--) JP._howls[RP].stereo(PP);
+         return JP
+       }, HowlerGlobal.prototype.pos = function(PP, JP, RP) {
+         var AP = this;
+         return AP.ctx && AP.ctx.listener ? (JP = "number" !== typeof JP ? AP._pos[1] : JP, RP = "number" !== typeof RP ? AP._pos[2] : RP, "number" !== typeof PP ? AP._pos : (AP._pos = [PP, JP, RP], "undefined" !== typeof AP.ctx.listener.positionX ? (AP.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(PP, JP, RP, AP, fP, sP) {
+         var SP = this;
+         if (!SP.ctx || !SP.ctx.listener) return SP;
+         var GP = SP._orientation;
+         return JP = "number" !== typeof JP ? GP[1] : JP, RP = "number" !== typeof RP ? GP[2] : RP, AP = "number" !== typeof AP ? GP[3] : AP, fP = "number" !== typeof fP ? GP[4] : fP, sP = "number" !== typeof sP ? GP[5] : sP, "number" !== typeof PP ? GP : (SP._orientation = [PP, J … [truncated]
+       }, Howl.prototype.init = (PP = Howl.prototype.init, function(JP) {
+         var RP = this;
+         return RP._orientation = JP.orientation || [1, 0, 0], RP._stereo = JP.stereo || null, RP._pos = JP.pos || null, RP._pannerAttr = {
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L59-L111` → after: `L889-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L889-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/127.js#L889-L893) · [Before (L59-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/127.js#L59-L111)

```diff
-       }(Qb.pathname);
-       return (0, Vb.useEffect)((() => {
-         wb.c.set({
-           gameState: "studio",
-           openEverythingMenuName: null
-         })
-       }), []), (0, ib.jsxs)("div", {
-         className: "StudioLayout AnimFadeIn",
-         children: [sb && (0, ib.jsx)("aside", {
-           className: "StudioLayoutLeft",
-           children: (0, ib.jsx)(Tb.d, {})
-         }), (0, ib.jsxs)("div", {
-           className: "StudioLayoutRight",
-           children: [(0, ib.jsxs)("div", {
-             className: "StudioTop",
-             children: [(0, ib.jsx)(Fb.d, {
- ... (37 more removed lines; see GitHub link above)
+       }(Sound.prototype.reset);
+       var JP = function(PP, JP) {
+         "spatial" === (JP = JP || "spatial") ? (PP._panner = Howler.ctx.createPanner(), PP._panner.coneInnerAngle = PP._pannerAttr.coneInnerAngle, PP._panner.coneOuterAngle = PP._pannerAttr.coneOuterAngle, PP._panner.coneOuterGain = PP._pannerAttr.coneOuterGain, PP._panner.distan … [truncated]
+       }
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L47` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/128.js#L4) · [Before (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L47)

```diff
-   6921: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => wb
-     });
-     var Yb = Qb(1385),
-       Vb = Qb.n(Yb),
-       Hb = Qb(1729),
-       Sb = Qb(1821),
-       rb = Qb(4551),
-       fb = Qb(810),
-       mb = Qb(4515),
-       Ab = Qb(5607),
-       Fb = Qb(1569);
- 
-     function wb(bb) {
-       let {
- ... (28 more removed lines; see GitHub link above)
+   6939: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L51-L72` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/128.js#L8-L40) · [Before (L51-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/128.js#L51-L72)

```diff
-     Qb(6917);
-     var Yb = Qb(73),
-       Vb = Qb(1385),
-       Hb = Qb.n(Vb),
-       Sb = Qb(430),
-       rb = Qb(1360),
-       fb = Qb(424),
-       mb = Qb(1477),
-       Ab = Qb(1400),
-       Fb = Qb(1868),
-       wb = Qb(6921),
-       Xb = Qb(1811),
-       Gb = Qb(6928),
-       Tb = Qb(1821),
-       kb = Qb(1889),
-       ib = Qb(6212),
- ... (6 more removed lines; see GitHub link above)
+     var AP = RP(1871),
+       fP = RP(71),
+       sP = RP(1442),
+       SP = RP(1357),
+       GP = RP(1348),
+       lP = RP(2632),
+       wP = RP(1857),
+       IP = RP(1797),
+       gP = RP(1345),
+       jP = RP(16),
+       vP = RP(1784),
+       yP = RP(1706),
+       zP = RP(4733),
+       pP = RP(1890),
+       xP = RP(1536);
+     const LP = [{
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L77-L114` → after: `L45-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L45-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/128.js#L45-L96) · [Before (L77-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/128.js#L77-L114)

```diff
-       } = (0, mb.F)(), Lb = (0, kb.useNavigatePreserveSearch)(), Qb = (0, Nb.j)(), Vb = (0, Yb.useMemo)((() => [...lb.c].sort(((Lb, Yb) => {
-         var Vb, Hb;
-         const Sb = (null !== (Vb = (0, Nb.c)(Yb, Qb)) && void 0 !== Vb ? Vb : 0) - (null !== (Hb = (0, Nb.c)(Lb, Qb)) && void 0 !== Hb ? Hb : 0);
-         return 0 !== Sb ? Sb : (0, xb.o)(Lb, bb).localeCompare((0, xb.o)(Yb, bb))
-       }))), [Qb, bb]);
-       return (0, zb.jsxs)(zb.Fragment, {
-         children: [(0, zb.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, zb.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: bb("studio:firstPartyGames")
-           })
-         }), (0, zb.jsx)(Gb.e, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
- ... (22 more removed lines; see GitHub link above)
+       } = (0, sP.A)(), JP = (0, wP.useNavigatePreserveSearch)(), RP = (0, AP.s)(), {
+         isUserContextUpdating: ZP
+       } = (0, SP.e)(), nP = (0, lP.e)("studio"), DP = (0, GP.o)(), TP = (hP = RP.pathname).startsWith(pP.w) ? null : hP.startsWith(HP.docs) ? "docs" : hP.startsWith(HP.leaderboard) ? "leaderboard" : "myGames";
+       var hP;
+       const aP = function(PP) {
+         return PP.startsWith(pP.w) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: HP.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
+         }
+       }(RP.pathname);
+       return (0, fP.useEffect)((() => {
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L116-L117` → after: `L98-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L98-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/128.js#L98-L108) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/128.js#L116-L117)

```diff
-             })
-           }
+             })]
+           }), (0, xP.jsxs)("main", {
+             className: "StudioBottom",
+             children: [ZP && (0, xP.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, xP.jsx)(IP.b, {})
+             }), !ZP && (0, xP.jsx)("div", {
+               className: "StudioContent",
+               children: (0, xP.jsx)(AP.h, {})
+             })]
+           })]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L121-L304` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/128.js#L112) · [Before (L121-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/128.js#L121-L304)

```diff
- 
-     function gb() {
-       const {
-         t: bb
-       } = (0, mb.F)(), Lb = (0, kb.useNavigatePreserveSearch)(), {
-         userContext: Qb,
-         isUserContextUpdating: Vb
-       } = (0, Ab.e)(), {
-         isCreating: lb,
-         create: Nb
-       } = (0, ib.d)(), [gb, Jb] = (0, Yb.useState)(null), [eb, Kb] = (0, Yb.useState)(null), [pb, Mb] = (0, Yb.useState)(!1);
-       (0, Yb.useEffect)((() => {
-         Vb || (Mb(!1), Fb.c.getPublishedGamePreviews(Qb, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
- ... (168 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L4)

```diff
-   6921: (bb, Lb, Qb) => {
+   6957: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L6)

```diff
-       d: () => wb
+       e: () => jP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L8)

```diff
-     var Yb = Qb(1385),
+     var AP = RP(1337),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L10-L16)

```diff
-       Hb = Qb(1729),
-       Sb = Qb(1821),
-       rb = Qb(4551),
-       fb = Qb(810),
-       mb = Qb(4515),
-       Ab = Qb(5607),
-       Fb = Qb(1569);
+       sP = RP(1706),
+       SP = RP(1797),
+       GP = RP(4639),
+       lP = RP(832),
+       wP = RP(4610),
+       IP = RP(5716),
+       gP = RP(1536);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L23-L24)

```diff
-         Yb = (0, mb.g)(Lb, Qb),
-         wb = (0, rb.c)(Yb),
+         AP = (0, wP.d)(JP, RP),
+         jP = (0, GP.f)(AP),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L28)

```diff
-         children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
+         children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L31)

```diff
-           className: Vb()("SchematicImage", Ab.e, {
+           className: fP()("SchematicImage", IP.j, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L34-L35)

```diff
-           style: (0, Ab.d)(wb),
-           children: (0, Fb.jsx)(Ab.b, {
+           style: (0, IP.f)(jP),
+           children: (0, gP.jsx)(IP.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L47)

```diff
-   8521: (bb, Lb, Qb) => {
+   6946: (PP, JP, RP) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L51-L53)

```diff
-     Qb(6917);
-     var Yb = Qb(73),
-       Vb = Qb(1385),
+     RP(6949);
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L55-L143` → after: `L55-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L55-L72) · [Before (L55-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L55-L143)

```diff
-       Sb = Qb(430),
-       rb = Qb(1360),
-       fb = Qb(424),
-       mb = Qb(1353),
-       Ab = Qb(1477),
-       Fb = Qb(1868),
-       wb = Qb(5640),
-       Xb = Qb(1400),
-       Gb = Qb(6921),
-       Tb = Qb(4343),
-       kb = Qb(1811),
-       ib = Qb(6148),
-       ab = Qb(6928),
-       lb = Qb(1821),
-       Nb = Qb(1889),
-       sb = Qb(6142),
- ... (73 more removed lines; see GitHub link above)
+       SP = RP(445),
+       GP = RP(1316),
+       lP = RP(433),
+       wP = RP(1442),
+       IP = RP(1357),
+       gP = RP(1843),
+       jP = RP(6957),
+       vP = RP(1784),
+       yP = RP(6963),
+       zP = RP(1797),
+       pP = RP(1857),
+       xP = RP(6276),
+       LP = RP(1706),
+       HP = RP(1314),
+       ZP = RP(4088),
+       nP = RP(6968),
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L149-L252` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L77-L82) · [Before (L149-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L149-L252)

```diff
-       } = (0, Ab.F)(), Vb = (0, Nb.useNavigatePreserveSearch)(), {
-         userContext: Hb,
-         isUserContextUpdating: Pb
-       } = (0, Xb.e)(), Ib = (0, xb.j)(), [hb, tb] = (0, sb.k)(), Cb = (qb = hb.get(pb), eb.some((bb => bb.scope === qb)) ? qb : ob);
-       var qb;
-       const ub = function(bb) {
-           return Sb.W.includes(bb) ? bb : null
-         }(hb.get(Mb)),
-         cb = (0, sb.e)(hb.get(sb.d)),
-         [yb, Wb] = (0, Yb.useState)(null),
-         [Db, Ub] = (0, Yb.useState)(!1);
- 
-       function Zb(bb) {
-         tb((Lb => {
-           (0, sb.g)(Lb, pb, bb.scope === ob ? null : bb.scope), (0, sb.g)(Lb, Mb, bb.category), (0, sb.j)(Lb, bb.page)
-         }))
- ... (88 more removed lines; see GitHub link above)
+       } = (0, wP.A)(), JP = (0, pP.useNavigatePreserveSearch)(), RP = (0, ZP.l)(), fP = (0, AP.useMemo)((() => [...HP.d].sort(((JP, AP) => {
+         var fP, sP;
+         const SP = (null !== (fP = (0, ZP.c)(AP, RP)) && void 0 !== fP ? fP : 0) - (null !== (sP = (0, ZP.c)(JP, RP)) && void 0 !== sP ? sP : 0);
+         return 0 !== SP ? SP : (0, DP.r)(JP, PP).localeCompare((0, DP.r)(AP, PP))
+       }))), [RP, PP]);
+       return (0, TP.jsxs)(TP.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L257-L352` → after: `L87-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L87-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L87-L102) · [Before (L257-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L257-L352)

```diff
-             children: Qb("studio:leaderboard")
-           })
-         }), (0, Jb.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!Rb && (0, Jb.jsx)("div", {
-             children: Qb("studio:leaderboardBanner")
-           }), Rb && (0, Jb.jsx)("div", {
-             children: Qb("studio:leaderboardDormantBanner")
-           }), (0, Jb.jsx)("div", {
-             children: Qb("studio:leaderboardMetricsBanner", {
-               days: jb
-             })
-           })]
-         }), nb && (0, Jb.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: eb.map((bb => (0, Jb.jsx)(kb.ab, {
- ... (80 more removed lines; see GitHub link above)
+             children: PP("studio:firstPartyGames")
+           })
+         }), (0, TP.jsx)(yP.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: PP("general:game")
+           }, {
+             key: "ccu",
+             header: PP("studio:metricCcu")
+           }],
+           rows: fP,
+           getRowKey: PP => PP,
+           renderRow: AP => {
+             var fP;
+             return (0, TP.jsxs)("tr", {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L354` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L104) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L354)

```diff
-                 Vb(bb.url)
+                 JP((0, DP.v)((0, GP.f)(AP, !0)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L356-L357` → after: `L106-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L106-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L106-L112) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L356-L357)

```diff
-               children: [(0, Jb.jsx)(Eb, {
-                 position: bb.position
+               children: [(0, TP.jsx)("td", {
+                 children: (0, TP.jsx)(nP.f, {
+                   thumbnail: (0, TP.jsx)(nP.b, {
+                     game: AP
+                   }),
+                   name: (0, DP.r)(AP, PP)
+                 })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L359-L379` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L114) · [Before (L359-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L359-L379)

```diff
-                 children: (0, Jb.jsx)(zb.f, {
-                   thumbnail: bb.thumbnail,
-                   name: bb.name
-                 })
-               }), (0, Jb.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === bb.owner && "-", null !== bb.owner && (0, Jb.jsx)(Tb.f, {
-                   playerSocialPreview: bb.owner,
-                   showLocation: !1,
-                   opensProfileCard: !1
-                 })]
-               }), null === ub && (0, Jb.jsx)("td", {
-                 children: (0, Sb.kb)(bb.category)
-               }), nb && (0, Jb.jsx)(Bb, {
-                 discoverability: bb.discoverability
-               }), (0, Jb.jsx)(Ob, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, lP.X)(null !== (fP = (0, ZP.c)(AP, RP)) && void 0 !== fP ? fP : 0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L398` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L235) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L398)

```diff
-   6934: (bb, Lb, Qb) => {
+   6968: (PP, JP, RP) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L400` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L237) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L400)

```diff
-       d: () => Sb,
+       b: () => SP,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L403-L404` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L240-L241) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L403-L404)

```diff
-     var Yb = Qb(1916),
-       Vb = Qb(1569);
+     var AP = RP(1890),
+       fP = RP(1536);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L429` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L266) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L429)

```diff
-         src: (0, Yb.n)(Lb),
+         src: (0, AP.p)(JP),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L434` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L271) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L434)

```diff
-   8409: (bb, Lb, Qb) => {
+   6963: (PP, JP, RP) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L436` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L273) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L436)

```diff
-       e: () => Yb
+       c: () => GP
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L438-L449` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L275-L276) · [Before (L438-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L438-L449)

```diff
-     const Yb = {
-       1: Qb(8417),
-       2: Qb(8421),
-       3: Qb(8430)
-     }
-   },
-   6928: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => rb
-     });
-     var Yb = Qb(73),
-       Vb = Qb(1385),
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L451` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L278) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L451)

```diff
-       Sb = Qb(1569);
+       SP = RP(1536);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L477-L486` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/129.js#L304) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/129.js#L477-L486)

```diff
-   6917: () => {},
-   8417: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   8421: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   8430: bb => {
-     bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   6949: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L4)

```diff
-   6921: (bb, Lb, Qb) => {
+   6957: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L6)

```diff
-       d: () => wb
+       e: () => jP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L8)

```diff
-     var Yb = Qb(1385),
+     var AP = RP(1337),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L10-L16) · [Before (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L10-L16)

```diff
-       Hb = Qb(1729),
-       Sb = Qb(1821),
-       rb = Qb(4551),
-       fb = Qb(810),
-       mb = Qb(4515),
-       Ab = Qb(5607),
-       Fb = Qb(1569);
+       sP = RP(1706),
+       SP = RP(1797),
+       GP = RP(4639),
+       lP = RP(832),
+       wP = RP(4610),
+       IP = RP(5716),
+       gP = RP(1536);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L23-L24)

```diff
-         Yb = (0, mb.g)(Lb, Qb),
-         wb = (0, rb.c)(Yb),
+         AP = (0, wP.d)(JP, RP),
+         jP = (0, GP.f)(AP),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L28)

```diff
-         children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
+         children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L31)

```diff
-           className: Vb()("SchematicImage", Ab.e, {
+           className: fP()("SchematicImage", IP.j, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L34-L35)

```diff
-           style: (0, Ab.d)(wb),
-           children: (0, Fb.jsx)(Ab.b, {
+           style: (0, IP.f)(jP),
+           children: (0, gP.jsx)(IP.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L47-L49)

```diff
-   7064: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => kb
+   8607: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => kP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L51-L52` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L51-L53) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L51-L52)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(1385),
+     RP(6949);
+     var AP = RP(71),
+       fP = RP(1337),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L54-L72` → after: `L55-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L55-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L55-L146) · [Before (L54-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L54-L72)

```diff
-       Sb = Qb(6988),
-       rb = Qb(1821),
-       fb = Qb(1477),
-       mb = Qb(5234),
-       Ab = Qb(5368),
-       Fb = Qb(1729),
-       wb = Qb(5238),
-       Xb = Qb(7066),
-       Gb = Qb(7070),
-       Tb = Qb(1569);
- 
-     function kb(bb) {
-       let {
-         folderName: Lb,
-         onTexturePackUpdated: Vb,
-         disabled: kb = !1,
- ... (3 more removed lines; see GitHub link above)
+       SP = RP(445),
+       GP = RP(1316),
+       lP = RP(433),
+       wP = RP(1314),
+       IP = RP(1442),
+       gP = RP(1843),
+       jP = RP(5734),
+       vP = RP(1357),
+       yP = RP(6957),
+       zP = RP(4418),
+       pP = RP(1784),
+       xP = RP(6218),
+       LP = RP(6963),
+       HP = RP(1797),
+       ZP = RP(1857),
+       nP = RP(6212),
+ ... (76 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L75-L86` → after: `L149-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L149-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L149-L392) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L75-L86)

```diff
-       } = (0, fb.F)(), [Nb, sb] = (0, Yb.useState)(!1), [xb, zb] = (0, Yb.useState)(null), [Pb, gb] = (0, Yb.useState)(null), Jb = (0, Yb.useRef)(null);
-       async function eb(bb) {
-         sb(!0);
-         try {
-           const Lb = await (0, mb.p)(bb);
-           if ("customGame" === ab && (0, Ab.k)(Lb)) return void zb(lb(Ab.c));
-           if (void 0 !== ib) {
-             const bb = JSON.stringify(Lb).length / 1048576;
-             if (bb > ib) return void zb(lb("customTexturePack:packTooBig", {
-               size: bb.toFixed(1),
-               max: ib
-             }))
+       } = (0, IP.A)(), fP = (0, ZP.useNavigatePreserveSearch)(), {
+         userContext: sP,
+         isUserContextUpdating: hP
+       } = (0, vP.e)(), oP = (0, DP.l)(), [kP, qP] = (0, nP.q)(), eP = (dP = kP.get(mP), iP.some((PP => PP.scope === dP)) ? dP : rP);
+       var dP;
+       const KP = function(PP) {
+           return SP.cb.includes(PP) ? PP : null
+         }(kP.get(OP)),
+         BP = (0, nP.h)(kP.get(nP.e)),
+         [QP, CP] = (0, AP.useState)(null),
+         [MP, UP] = (0, AP.useState)(!1);
+ 
+       function tP(PP) {
+         qP((JP => {
+           (0, nP.i)(JP, mP, PP.scope === rP ? null : PP.scope), (0, nP.i)(JP, OP, PP.category), (0, nP.m)(JP, PP.page)
+         }))
+ ... (228 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L187` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/130.js#L398) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/130.js#L187)

```diff
-   7070: (bb, Lb, Qb) => {
+   6968: (PP, JP, RP) => {
```
