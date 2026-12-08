# Changed — Bundle Modifications Report (Part 019 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `19 / 85` (**325** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 29. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L560-L563` → after: `L367-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L367-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L367-L386) · [Before (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L560-L563)

```diff
-     var Yb = Qb(10385);
-     class Vb {
-       constructor() {
-         this.fullTiltSinceMs = null
+     var AP = RP(71),
+       fP = RP(4067),
+       sP = RP(45487),
+       SP = RP(39930),
+       GP = RP(45493);
+     const lP = 6e4,
+       wP = 60 * lP,
+       IP = 24 * wP;
+ 
+     function gP(PP, JP) {
+       const RP = PP - JP;
+       return RP <= 0 ? null : RP >= IP ? {
+         unit: "days",
+         count: Math.floor(RP / IP)
+       } : RP >= wP ? {
+         unit: "hours",
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L565-L571` → after: `L388-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L388-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L388-L409) · [Before (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L565-L571)

```diff
-       update(bb, Lb, Qb) {
-         const Vb = (0, Yb.i)(bb, Lb.lookDeadzone);
-         if (Math.hypot(Vb.x, Vb.y) < .9 || Math.abs(Vb.x) < Math.abs(Vb.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Qb);
-         const Hb = (Sb = Lb.lookSensitivityX, Math.min(1, 100 / Sb));
-         var Sb;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Qb - this.fullTiltSinceMs - 250 * Hb) / (200 * Hb)))
+     }
+ 
+     function jP(PP) {
+       let {
+         retiresAt: JP
+       } = PP;
+       return void 0 === JP ? null : Date.parse(JP)
+     }
+ 
+     function vP(PP) {
+       return PP.hidesCountdown ? null : jP(PP)
+     }
+ 
+     function yP(PP, JP) {
+       return (0, fP.rb)(PP, JP) ? null : vP(PP)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L573-L574` → after: `L411-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L411-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L411-L460) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L573-L574)

```diff
-       reset() {
-         this.fullTiltSinceMs = null
+       return RP
+     }
+ 
+     function pP(PP) {
+       const JP = Object.values(PP.achievements).map((PP => {
+         var JP;
+         return null !== (JP = vP(PP)) && void 0 !== JP ? JP : Number.NaN
+       }));
+       return JP.length > 0 && !Number.isNaN(JP[0]) && JP.every((PP => PP === JP[0])) ? JP[0] : null
+     }
+ 
+     function xP(PP) {
+       if (void 0 === PP.retiresAt) return null;
+       const JP = void 0 === PP.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(PP.addedAt);
+       return Math.max(JP, Date.parse(PP.retiresAt) - IP)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L577-L621` → after: `L467-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L467-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L467-L474) · [Before (L577-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L577-L621)

```diff
-     const Hb = (bb, Lb, Qb, Vb, Hb) => {
-         let Sb = 1;
-         return "boost" === Qb.lookCurve ? Sb = bb.update(Lb, Qb, Hb) : bb.reset(),
-           function(bb, Lb) {
-             let {
-               yawBoost: Qb = 1,
-               aiming: Vb = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const Hb = (0, Yb.h)((0, Yb.i)(bb, Lb.lookDeadzone), Lb.lookCurve),
-               Sb = 220 * Math.PI / 180,
-               rb = Vb ? Lb.aimLookSensitivity / 100 : 1,
-               fb = Lb.lookSensitivityX / 100 * rb,
-               mb = Lb.lookSensitivityY / 100 * rb;
-             return {
-               yawRadPerSec: Hb.x * Sb * fb * Qb * (Lb.invertLookX ? -1 : 1),
-               pitchRadPerSec: Hb.y * Sb * .7 * mb * (Lb.invertLookY ? -1 : 1)
- ... (29 more removed lines; see GitHub link above)
+ 
+     function nP(PP) {
+       const [JP, RP] = (0, AP.useState)(Date.now);
+       let sP = Number.POSITIVE_INFINITY;
+       for (const AP of PP)
+         for (const PP of Object.values(AP.achievements)) {
+           const RP = (0, fP.rb)(PP, JP) ? null : jP(PP);
+           sP = Math.min(sP, null !== RP && void 0 !== RP ? RP : Number.POSITIVE_INFINITY)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L623-L648` → after: `L476-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L476-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L476-L482) · [Before (L623-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L623-L648)

```diff
-       },
-       mb = (bb, Lb) => {
-         let {
-           sprintPressed: Qb,
-           magnitude: Yb,
-           autoSprint: Vb,
-           nowMs: Hb
-         } = Lb;
-         const Sb = Qb ? Hb : bb.latchedAtMs,
-           rb = (bb => {
-             let {
-               running: Lb,
-               magnitude: Qb,
-               sprintPressed: Yb,
-               autoSprint: Vb
-             } = bb;
- ... (10 more removed lines; see GitHub link above)
+       return (0, AP.useEffect)((() => {
+         if (sP === Number.POSITIVE_INFINITY) return;
+         const PP = setTimeout((() => {
+           RP(Date.now())
+         }), Math.min(lP, sP - JP));
+         return () => {
+           clearTimeout(PP)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L650-L658` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L484-L485) · [Before (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L650-L658)

```diff
-       },
-       Ab = (bb, Lb, Qb) => Qb && bb.gyroAiming && "button" === bb.gyroActivation && bb.gyroButton !== Lb ? bb.gyroButton : null,
-       Fb = (bb, Lb) => Lb ? {
-         ...bb,
-         isHeld: Qb => Qb !== Lb && bb.isHeld(Qb),
-         wasPressed: Qb => Qb !== Lb && bb.wasPressed(Qb),
-         wasReleased: Qb => Qb !== Lb && bb.wasReleased(Qb),
-         value: Qb => Qb === Lb ? 0 : bb.value(Qb)
-       } : bb
+       }), [JP, sP]), JP
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L660` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L487) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L660)

```diff
-   44763: (bb, Lb, Qb) => {
+   45493: (PP, JP, RP) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L663` → after: `L490-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L490-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L490-L498) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L663)

```diff
-       e: () => Yb
+       c: () => TP,
+       d: () => xP,
+       g: () => vP,
+       k: () => pP,
+       m: () => HP,
+       p: () => zP,
+       q: () => DP,
+       s: () => ZP,
+       u: () => aP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L665-L686` → after: `L500-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L500-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L500-L519) · [Before (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L665-L686)

```diff
-     const Yb = bb => {
-       let {
-         mode: Lb,
-         sneakHeld: Qb,
-         sneakPressed: Yb,
-         sneakTogglePressed: Vb,
-         descending: Hb,
-         canCrouch: Sb,
-         toggled: rb
-       } = bb;
-       return Sb ? Hb ? {
-         crouchHeld: Qb,
-         toggled: !1
-       } : "hold" === Lb ? {
-         crouchHeld: Qb,
-         toggled: Vb ? !rb : rb
- ... (6 more removed lines; see GitHub link above)
+     var AP = RP(151),
+       fP = RP(4067),
+       sP = RP(4063),
+       SP = RP(39921),
+       GP = RP(45450),
+       lP = RP(39953),
+       wP = RP(4049);
+     const IP = new Map;
+ 
+     function gP(PP) {
+       let JP = IP.get(PP);
+       if (!JP) {
+         JP = new Map;
+         for (const RP of (0, fP.gb)(PP)) RP.ids.forEach(((PP, AP) => {
+           JP.set(PP, {
+             index: AP + 1,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L688-L691` → after: `L521-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L521-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L521-L563) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L688-L691)

```diff
-     };
-     class Vb {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       return JP
+     }
+ 
+     function jP(PP, JP) {
+       var RP;
+       const AP = null === (RP = JP.progress) || void 0 === RP ? void 0 : RP.counter;
+       return PP.scope === fP.nb && void 0 !== AP && fP.E.includes(AP)
+     }
+ 
+     function vP(PP, JP, RP) {
+       var GP, lP, wP, IP;
+       const vP = JP.achievements[RP],
+         yP = (0, sP.d)(JP.scope, RP),
+         zP = Object.hasOwn(PP.unlocks, yP) ? PP.unlocks[yP] : null,
+         pP = null !== zP && !Object.hasOwn(PP.claims, yP),
+         xP = null !== (GP = null === (lP = vP.progress) || void 0 === lP ? void 0 : lP.target) && void 0 !== GP ? GP : 0,
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L693-L694` → after: `L565-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L565-L590) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L693-L694)

```diff
-       lostToPadScreen() {
-         this.regainPending = !0
+     }
+ 
+     function yP(PP, JP, RP) {
+       var fP, sP;
+       const wP = (0, AP.h)();
+       for (const AP of JP.achUnlocked) wP[AP] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: RP,
+         shown: (0, GP.c)(SP.g, RP).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: wP,
+         claims: wP,
+         counters: (0, AP.h)(),
+         xp: null !== (fP = PP.achXp) && void 0 !== fP ? fP : 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L696-L702` → after: `L592-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L592-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L592-L602) · [Before (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L696-L702)

```diff
-       filter(bb, Lb) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = Lb, this.graceEndsMs = Lb + 500);
-         const Qb = Lb < this.graceEndsMs;
-         return Qb && (bb.sneakPressed || bb.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Lb + 300))), bb.sneakHeld ? Qb && bb.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
-           sneakHeld: bb.sneakHeld && !this.ignoringHeld,
-           sneakPressed: bb.sneakPressed && !this.ignoringHeld,
-           sneakTogglePressed: bb.sneakTogglePressed && !Qb
+     }
+ 
+     function zP(PP, JP) {
+       var RP, fP, sP;
+       return null !== (RP = (0, AP.b)(null !== (fP = null === (sP = PP.otherPlayer) || void 0 === sP ? void 0 : sP.secrets) && void 0 !== fP ? fP : {}, JP)) && void 0 !== RP ? RP : 0
+     }
+ 
+     function pP(PP) {
+       const JP = new Map;
+       for (const {
+           definition: AP
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L707-L710` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L681) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L707-L710)

```diff
-   44738: (bb, Lb, Qb) => {
-     Qb(11034)
-   },
-   44740: (bb, Lb, Qb) => {
+   40695: (PP, JP, RP) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L712` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L683-L685) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L712)

```diff
-       e: () => lb
+       e: () => fP,
+       i: () => AP,
+       j: () => GP
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L714-L802` → after: `L687-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L687-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/291.js#L687-L699) · [Before (L714-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/291.js#L714-L802)

```diff
-     var Yb = Qb(30),
-       Vb = Qb(10976),
-       Hb = Qb(10987),
-       Sb = Qb(10394),
-       rb = Qb(10423),
-       fb = Qb(10404),
-       mb = Qb(44742),
-       Ab = Qb(44751),
-       Fb = Qb(10431),
-       wb = Qb(10385),
-       Xb = Qb(10907),
-       Gb = Qb(11005);
-     const Tb = [{
-         isOpen: Vb.k,
-         openButton: () => (0, Sb.h)("emoteWheel"),
-         aim: bb => {
- ... (73 more removed lines; see GitHub link above)
+     const AP = "Plugin|Achievements",
+       fP = 8,
+       sP = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function SP(PP) {
+       return "object" === typeof PP && null !== PP && !Array.isArray(PP)
+     }
+ 
+     function GP(PP) {
+       return SP(PP) && sP.includes(PP.achKind) ? PP : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   45539: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L7) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L10)

```diff
-   43966: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       getBlockFaces: () => wb,
-       getIngameIconUrl: () => Tb,
-       getItemIconUrl: () => Gb,
-       getItemTextureUrl: () => Xb,
-       getParticleTextureUrl: () => kb
+   40804: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => nP,
+       f: () => ZP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L12-L18` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L9-L26) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L12-L18)

```diff
-     var Yb = Qb(6028),
-       Vb = Qb(40555),
-       Hb = Qb(11503),
-       Sb = Qb(5234);
-     const rb = new Set,
-       fb = new Set;
-     let mb = null;
+     var AP = RP(3626),
+       fP = RP(1781),
+       sP = RP(71),
+       SP = RP(8524),
+       GP = RP(3592),
+       lP = RP(1548),
+       wP = RP(2404),
+       IP = RP(2359),
+       gP = RP(1784),
+       jP = RP(1442),
+       vP = RP(40810),
+       yP = RP(1337),
+       zP = RP.n(yP),
+       pP = RP(1630),
+       xP = RP(1706),
+       LP = RP(1521),
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L20-L23` → after: `L28-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L28-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L28-L139) · [Before (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L20-L23)

```diff
-     function Ab(bb) {
-       rb.has(bb) || (rb.add(bb), fb.add(bb), mb ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${fb.size} names`, [...fb]), fb.clear(), mb = null
-       }), 1e3))
+     function nP() {
+       const {
+         t: PP
+       } = (0, jP.A)(), [JP, RP] = (0, sP.useState)(!1), [yP, nP] = (0, sP.useState)(null), [TP, hP] = (0, sP.useState)(1), [aP, YP] = (0, sP.useState)(!1), [iP, WP] = (0, sP.useState)(!1), mP = (0, sP.useRef)(0), OP = (0, sP.useRef)(!1), rP = (0, sP.useRef)(!1), XP = (0, sP.useRe … [truncated]
+ 
+       function NP() {
+         const PP = null !== yP && void 0 !== yP ? yP : "Rested Speed";
+         wP.gameBridge.send("wakeUp", iP ? PP : null), oP.current = null, RP(!1), nP(null), hP(1), YP(!1), WP(!1)
+       }
+ 
+       function cP() {
+         return !aP && (NP(), !0)
+       }
+       return (0, fP.h)("PlayerPhysicsTypeUpdate", (PP => {
+         PP !== oP.current && (oP.current = PP, PP === SP.s.SLEEPING ? (rP.current || (mP.current = wP.gameBridge.lookup("cameraZoom", null), rP.current = !0), OP.current = !0, wP.gameBridge.send("setCameraZoom", 3), RP(!0), hP(function() {
+           for (const PP of wP.gameBridge.lookup("blocksStandingOn", null)) {
+ ... (96 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L25-L30` → after: `L141-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L141-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L141-L196) · [Before (L25-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L25-L30)

```diff
- 
-     function Fb(bb, Lb) {
-       try {
-         return (0, Hb.getDefaultTexture)(bb, Lb).url
-       } catch {
-         return Ab(bb), null
+     const DP = (0, sP.memo)((function(PP) {
+       let {
+         children: JP,
+         restedEffect: RP,
+         pI: AP,
+         setChosenRestedEffect: fP
+       } = PP;
+       return RP === AP ? (0, HP.jsx)(gP.j, {
+         onClick: PP => {
+           PP.stopPropagation()
+         },
+         children: JP
+       }) : (0, HP.jsx)(gP.f, {
+         onClick: PP => {
+           fP(RP), PP.stopPropagation()
+         },
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L33-L49` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L199-L219) · [Before (L33-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L33-L49)

```diff
- 
-     function wb(bb) {
-       var Lb, Qb;
-       const Hb = Vb.n[bb];
-       if (!Hb || Hb.itemTexture || !Hb.textureInfo) return null;
-       const {
-         textureInfo: rb,
-         texturePerSide: fb
-       } = Hb, mb = bb => {
-         return "string" === typeof(Lb = fb && Array.isArray(rb) ? rb[fb[bb]] : rb) ? Fb(Lb, Sb.h.BLOCK) : Lb && "object" === typeof Lb && "animTextures" in Lb ? Fb((0, Yb.k)(Lb), Sb.h.BLOCK) : null;
-         var Lb
-       }, Ab = mb(2);
-       return Ab ? {
-         top: Ab,
-         left: null !== (Lb = mb(4)) && void 0 !== Lb ? Lb : Ab,
-         right: null !== (Qb = mb(0)) && void 0 !== Qb ? Qb : Ab
- ... (1 more removed lines; see GitHub link above)
+     class iP {
+       constructor(PP, JP) {
+         this.press = PP, this.release = JP, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(PP, JP, RP, AP) {
+         if (PP && null === this.downAtMs) return this.downAtMs = RP, this.latched = AP, void(this.token = this.press(AP));
+         null !== this.downAtMs && (this.latched ? PP && this.end() : !JP && RP - this.downAtMs >= 40 && this.end())
+       }
+       isLatched() {
+         return null !== this.downAtMs && this.latched
+       }
+       unlatch() {
+         this.latched = !1
+       }
+       cancel() {
+         null !== this.downAtMs && this.end()
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L51-L55` → after: `L221-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L221-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L221-L319) · [Before (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L51-L55)

```diff
- 
-     function Xb(bb) {
-       var Lb;
-       const Qb = Vb.n[bb];
-       return Fb(null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.itemTexture) && void 0 !== Lb ? Lb : "string" === typeof(null === Qb || void 0 === Qb ? void 0 : Qb.textureInfo) ? Qb.textureInfo : bb, Sb.h.ITEM)
+     const WP = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       mP = PP => {
+         let JP = null;
+         const RP = new aP.b,
+           AP = () => {
+             JP && (((PP, JP, RP) => {
+               switch (RP.kind) {
+                 case "reload":
+                   return void JP.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void JP.specialActionUp(RP.action);
+                 case "customButton":
+                   return void nP.gameBridge.send("pressCustomButton", {
+ ... (83 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L57-L60` → after: `L321-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L321-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L321-L575) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L57-L60)

```diff
- 
-     function Gb(bb) {
-       var Lb, Qb;
-       return Vb.n[bb] ? null !== (Lb = null === (Qb = wb(bb)) || void 0 === Qb ? void 0 : Qb.top) && void 0 !== Lb ? Lb : Xb(bb) : null
+     var CP = RP(11002),
+       MP = RP(11056);
+     const UP = () => CP.c[(0, jP.k)().tapHoldTime].wheelMs,
+       tP = () => ((0, IP.b)(), (0, MP.c)("controllerMenuKey")),
+       bP = (PP, JP, RP) => new iP((RP => {
+         const AP = PP.bodies();
+         return {
+           bodies: AP,
+           press: JP(AP, RP)
+         }
+       }), (PP => {
+         let {
+           bodies: JP,
+           press: AP
+         } = PP;
+         RP(JP, AP)
+ ... (239 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L62-L71` → after: `L577-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L577-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L577-L703) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L62-L71)

```diff
- 
-     function Tb(bb) {
-       return Fb(bb, Sb.h.ICON)
-     }
- 
-     function kb(bb) {
-       try {
-         return Qb(5386)(`./${bb}.png`)
-       } catch {
-         return Ab(bb), null
+     const sP = (PP, JP, RP, fP, sP) => {
+         let SP = 1;
+         return "boost" === RP.lookCurve ? SP = PP.update(JP, RP, sP) : PP.reset(),
+           function(PP, JP) {
+             let {
+               yawBoost: RP = 1,
+               aiming: fP = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const sP = (0, AP.h)((0, AP.i)(PP, JP.lookDeadzone), JP.lookCurve),
+               SP = 220 * Math.PI / 180,
+               GP = fP ? JP.aimLookSensitivity / 100 : 1,
+               lP = JP.lookSensitivityX / 100 * GP,
+               wP = JP.lookSensitivityY / 100 * GP;
+             return {
+               yawRadPerSec: sP.x * SP * lP * RP * (JP.invertLookX ? -1 : 1),
+               pitchRadPerSec: sP.y * SP * .7 * wP * (JP.invertLookY ? -1 : 1)
+ ... (111 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L75` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L707-L710) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L75)

```diff
-   40584: (bb, Lb, Qb) => {
+   45090: (PP, JP, RP) => {
+     RP(11203)
+   },
+   45095: (PP, JP, RP) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L77` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L712) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L77)

```diff
-       c: () => Yb
+       d: () => HP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L79-L85` → after: `L714-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L714-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L714-L766) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L79-L85)

```diff
-     const Yb = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
+     var AP = RP(23),
+       fP = RP(11134),
+       sP = RP(11139),
+       SP = RP(10529),
+       GP = RP(10562),
+       lP = RP(10541),
+       wP = RP(45103),
+       IP = RP(45106),
+       gP = RP(10573),
+       jP = RP(10502),
+       vP = RP(11046),
+       yP = RP(11164);
+     const zP = [{
+         isOpen: fP.k,
+         openButton: () => (0, SP.j)("emoteWheel"),
+         aim: PP => {
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L87-L237` → after: `L768-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L768-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/292.js#L768-L801) · [Before (L87-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/292.js#L87-L237)

```diff
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
-         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
-         damageMultiplier: 1.65,
-         cooldownMultiplier: .83,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-sanguine-magmasteel": {
-         name: "Triune Flame",
- ... (135 more removed lines; see GitHub link above)
+       xP = PP => (0, SP.U)(PP.openButton()),
+       LP = (PP, JP) => !(0, jP.F)(PP.frame.values, JP),
+       HP = () => {
+         let PP = null,
+           JP = !1,
+           RP = !1;
+         return GP.d.register({
+           name: "wheel",
+           isActive: () => null !== pP(),
+           peek: () => {
+             const PP = pP();
+             return PP && xP(PP) ? null : {
+               over: "gameplay",
+               stick: (0, lP.k)().swapSticks ? "right" : "left"
+             }
+           },
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/293.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   40630: (bb, Lb, Qb) => {
+   44357: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       getBlockFaces: () => jP,
+       getIngameIconUrl: () => zP,
+       getItemIconUrl: () => yP,
+       getItemTextureUrl: () => vP,
+       getParticleTextureUrl: () => pP
+     });
+     var AP = RP(6095),
+       fP = RP(40906),
+       sP = RP(11643),
+       SP = RP(5324);
+     const GP = new Set,
+       lP = new Set;
+     let wP = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L8` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/293.js#L77) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L8)

```diff
-       b: () => Hb,
-       f: () => Yb,
-       i: () => Vb
+       b: () => AP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L10-L207` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/293.js#L79-L178) · [Before (L10-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/293.js#L10-L207)

```diff
-     const Yb = 1 / 2.2,
-       Vb = 2.2;
-     Math.sqrt(5);
-     let Hb = .001
-   },
-   40659: (bb, Lb, Qb) => {
-     function Yb(bb) {
-       return parseInt(bb.toString().replace(/\W/g, ""))
-     }
- 
-     function Vb(bb, Lb) {
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(bb - Lb) <= Qb
-     }
- 
-     function Hb(bb, Lb, Qb) {
- ... (182 more removed lines; see GitHub link above)
+     const AP = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L209-L211` → after: `L180-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L180-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/293.js#L180-L235) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/293.js#L209-L211)

```diff
-       }(bb, Qb, Lb)));
-       return () => {
-         for (const bb of Qb) bb?.()
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L3)

```diff
- export const ids = [294, 301];
+ export const ids = [294];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L5-L25` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L8) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L5-L25)

```diff
-   41869: bb => {
-     bb.exports = function(bb) {
-       return null != bb && null != bb.constructor && "function" === typeof bb.constructor.isBuffer && bb.constructor.isBuffer(bb)
-     }
-   },
-   41848: (bb, Lb, Qb) => {
-     var Yb = Qb(41856),
-       Vb = Qb(41865),
-       Hb = Qb(41869);
-     Qb.g.__TYPEDARRAY_POOL || (Qb.g.__TYPEDARRAY_POOL = {
-       UINT8: Vb([32, 0]),
-       UINT16: Vb([32, 0]),
-       UINT32: Vb([32, 0]),
-       INT8: Vb([32, 0]),
-       INT16: Vb([32, 0]),
-       INT32: Vb([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   40976: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => sP,
+       h: () => AP,
+       j: () => fP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L27-L133` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L10-L13) · [Before (L27-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L27-L133)

```diff
-     var Sb = "undefined" !== typeof Uint8ClampedArray,
-       rb = Qb.g.__TYPEDARRAY_POOL;
-     rb.UINT8C || (rb.UINT8C = Vb([32, 0])), rb.BUFFER || (rb.BUFFER = Vb([32, 0]));
-     var fb = rb.DATA,
-       mb = rb.BUFFER;
- 
-     function Ab(bb) {
-       if (bb) {
-         var Lb = bb.length || bb.byteLength,
-           Qb = Yb.log2(Lb);
-         fb[Qb].push(bb)
-       }
-     }
- 
-     function Fb(bb) {
-       bb = Yb.nextPow2(bb);
- ... (91 more removed lines; see GitHub link above)
+     const AP = 1 / 2.2,
+       fP = 2.2;
+     Math.sqrt(5);
+     let sP = .001
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L135` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L15) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L135)

```diff
-   41856: (bb, Lb) => {
+   41003: (PP, JP, RP) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L137-L186` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L17) · [Before (L137-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L137-L186)

```diff
-       var Lb = 32;
-       return (bb &= -bb) && Lb--, 65535 & bb && (Lb -= 16), 16711935 & bb && (Lb -= 8), 252645135 & bb && (Lb -= 4), 858993459 & bb && (Lb -= 2), 1431655765 & bb && (Lb -= 1), Lb
-     }
-     Lb.INT_BITS = 32, Lb.INT_MAX = 2147483647, Lb.INT_MIN = -1 << 31, Lb.sign = function(bb) {
-       return (bb > 0) - (bb < 0)
-     }, Lb.abs = function(bb) {
-       var Lb = bb >> 31;
-       return (bb ^ Lb) - Lb
-     }, Lb.min = function(bb, Lb) {
-       return Lb ^ (bb ^ Lb) & -(bb < Lb)
-     }, Lb.max = function(bb, Lb) {
-       return bb ^ (bb ^ Lb) & -(bb < Lb)
-     }, Lb.isPow2 = function(bb) {
-       return !(bb & bb - 1) && !!bb
-     }, Lb.log2 = function(bb) {
-       var Lb, Qb;
- ... (34 more removed lines; see GitHub link above)
+       return parseInt(PP.toString().replace(/\W/g, ""))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L210-L212` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L21-L22) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L210-L212)

```diff
-       for (var Qb = 0; Qb < bb; ++Qb)
-         if (!(Lb[Qb] <= Lb[Qb + bb])) return !0;
-       return !1
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(PP - JP) <= RP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L215-L245` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L25-L27) · [Before (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L215-L245)

```diff
-     function fb(bb, Lb, Qb, Yb) {
-       for (var Vb = 0, Hb = 0, Sb = 0, fb = bb.length; Sb < fb; ++Sb) {
-         var mb = bb[Sb];
-         if (!rb(Lb, mb)) {
-           for (var Ab = 0; Ab < 2 * Lb; ++Ab) Qb[Vb++] = mb[Ab];
-           Yb[Hb++] = Sb
-         }
-       }
-       return Hb
-     }
- 
-     function mb(bb, Lb, Qb, Yb) {
-       var rb = bb.length,
-         mb = Lb.length;
-       if (!(rb <= 0 || mb <= 0)) {
-         var Ab = bb[0].length >>> 1;
- ... (15 more removed lines; see GitHub link above)
+     function sP(PP, JP, RP) {
+       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return PP < JP - AP || PP > RP + AP
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L249-L435` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L31) · [Before (L249-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L249-L435)

```diff
-       Yb.push([bb, Lb])
-     }
-   },
-   41886: (bb, Lb) => {
-     var Qb = "d",
-       Yb = "ax",
-       Vb = "fp",
-       Hb = "es",
-       Sb = "rs",
-       rb = "re",
-       fb = "rb",
-       mb = "bs",
-       Ab = "be",
-       Fb = "bb",
-       wb = [Qb, Yb, "vv", Sb, rb, fb, "ri", mb, Ab, Fb, "bi"];
- 
- ... (171 more removed lines; see GitHub link above)
+       return PP === JP ? PP : Math.random() * (JP - PP) + PP
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L513-L522` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L35) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L513-L522)

```diff
-       for (var Yb = 2 * (bb + 1), Vb = bb + 1; Vb <= Lb; ++Vb) {
-         for (var Hb = Qb[Yb++], Sb = Qb[Yb++], rb = Vb, fb = Yb - 2; rb-- > bb;) {
-           var mb = Qb[fb - 2],
-             Ab = Qb[fb - 1];
-           if (mb < Hb) break;
-           if (mb === Hb && Ab < Sb) break;
-           Qb[fb] = mb, Qb[fb + 1] = Ab, fb -= 2
-         }
-         Qb[fb] = Hb, Qb[fb + 1] = Sb
-       }
+       return PP + (JP - PP) * RP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L526-L529` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L39-L40) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L526-L529)

```diff
-       Lb *= 2;
-       var Yb = Qb[bb *= 2],
-         Vb = Qb[bb + 1];
-       Qb[bb] = Qb[Lb], Qb[bb + 1] = Qb[Lb + 1], Qb[Lb] = Yb, Qb[Lb + 1] = Vb
+       let AP = pP(JP - PP, 360);
+       return AP > 180 && (AP -= 360), PP + AP * jP(RP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L533-L540` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L44-L45) · [Before (L533-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L533-L540)

```diff
-       Lb *= 2, Qb[bb *= 2] = Qb[Lb], Qb[bb + 1] = Qb[Lb + 1]
-     }
- 
-     function Hb(bb, Lb, Qb, Yb) {
-       Lb *= 2, Qb *= 2;
-       var Vb = Yb[bb *= 2],
-         Hb = Yb[bb + 1];
-       Yb[bb] = Yb[Lb], Yb[bb + 1] = Yb[Lb + 1], Yb[Lb] = Yb[Qb], Yb[Lb + 1] = Yb[Qb + 1], Yb[Qb] = Vb, Yb[Qb + 1] = Hb
+       let AP;
+       return AP = PP != JP ? jP((RP - PP) / (JP - PP)) : 0, AP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L544-L1099` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L49-L51) · [Before (L544-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L544-L1099)

```diff
-       Lb *= 2, Vb[bb *= 2] = Vb[Lb], Vb[Lb] = Qb, Vb[bb + 1] = Vb[Lb + 1], Vb[Lb + 1] = Yb
-     }
- 
-     function rb(bb, Lb, Qb) {
-       Lb *= 2;
-       var Yb = Qb[bb *= 2],
-         Vb = Qb[Lb];
-       return !(Yb < Vb) && (Yb !== Vb || Qb[bb + 1] > Qb[Lb + 1])
-     }
- 
-     function fb(bb, Lb, Qb, Yb) {
-       var Vb = Yb[bb *= 2];
-       return Vb < Lb || Vb === Lb && Yb[bb + 1] < Qb
-     }
- 
-     function mb(bb, Ab, Fb) {
- ... (540 more removed lines; see GitHub link above)
+       const sP = fP * fP,
+         SP = fP * sP;
+       return PP * (2 * SP - 3 * sP + 1) + RP * (-2 * SP + 3 * sP) + JP * (SP - 2 * sP + fP) + AP * (SP - sP)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1102-L1113` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L54-L56) · [Before (L1102-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1102-L1113)

```diff
-     function Db(bb, Lb) {
-       return function(Qb) {
-         return bb(Lb(Qb))
-       }
-     }
- 
-     function Ub(bb) {
-       var Lb = -1,
-         Qb = Array(bb.size);
-       return bb.forEach((function(bb) {
-         Qb[++Lb] = bb
-       })), Qb
+     function gP(PP, JP, RP, AP, fP) {
+       const sP = fP * fP;
+       return 6 * (sP - fP) * PP + (3 * sP - 4 * fP + 1) * JP + 6 * (-sP + fP) * RP + (3 * sP - 2 * fP) * AP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1152-L1157` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L60-L62) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1152-L1157)

```diff
-       var Lb = -1,
-         Qb = bb ? bb.length : 0;
-       for (this.clear(); ++Lb < Qb;) {
-         var Yb = bb[Lb];
-         this.set(Yb[0], Yb[1])
-       }
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(RP, Math.max(JP, PP))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1161-L1166` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L66) · [Before (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1161-L1166)

```diff
-       var Lb = -1,
-         Qb = bb ? bb.length : 0;
-       for (this.clear(); ++Lb < Qb;) {
-         var Yb = bb[Lb];
-         this.set(Yb[0], Yb[1])
-       }
+       return PP -= 2 * Math.PI * Math.floor((PP + Math.PI) / (2 * Math.PI))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1170-L1175` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L70-L71) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1170-L1175)

```diff
-       var Lb = -1,
-         Qb = bb ? bb.length : 0;
-       for (this.clear(); ++Lb < Qb;) {
-         var Yb = bb[Lb];
-         this.set(Yb[0], Yb[1])
-       }
+       const JP = PP.toString(16);
+       return PP <= 15 ? ("0" + JP).toUpperCase() : JP.toUpperCase()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1179-L1195` → after: `L75-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L75-L83) · [Before (L1179-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1179-L1195)

```diff
-       this.__data__ = new KL(bb)
-     }
- 
-     function oL(bb, Lb) {
-       var Qb = UL(bb) || function(bb) {
-           return function(bb) {
-             return function(bb) {
-               return !!bb && "object" == typeof bb
-             }(bb) && ZL(bb)
-           }(bb) && LL.call(bb, "callee") && (!mL.call(bb, "callee") || QL.call(bb) == Hb)
-         }(bb) ? function(bb, Lb) {
-           for (var Qb = -1, Yb = Array(bb); ++Qb < bb;) Yb[Qb] = Lb(Qb);
-           return Yb
-         }(bb.length, String) : [],
-         Yb = Qb.length,
-         Vb = !!Yb;
- ... (1 more removed lines; see GitHub link above)
+       if (Math.log2) return Math.floor(Math.log2(PP));
+       if (PP < 0) return NaN;
+       if (0 === PP) return -1 / 0;
+       let JP = 0;
+       if (PP < 1) {
+         for (; PP < 1;) JP++, PP *= 2;
+         JP = -JP
+       } else if (PP > 1)
+         for (; PP > 1;) JP++, PP = Math.floor(PP / 2);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1205-L1207` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L88) · [Before (L1205-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1205-L1207)

```diff
-       for (var Qb = bb.length; Qb--;)
-         if (DL(bb[Qb][0], Lb)) return Qb;
-       return -1
+       return PP - Math.floor(PP / JP) * JP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1210-L1335` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L91-L92) · [Before (L1210-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1210-L1335)

```diff
-     function EL(bb, Lb, Qb, Yb, Vb, Xb, ab) {
-       var ob;
-       if (Yb && (ob = Xb ? Yb(bb, Vb, Xb, ab) : Yb(bb)), void 0 !== ob) return ob;
-       if (!RL(bb)) return bb;
-       var jb = UL(bb);
-       if (jb) {
-         if (ob = function(bb) {
-             var Lb = bb.length,
-               Qb = bb.constructor(Lb);
-             Lb && "string" == typeof bb[0] && LL.call(bb, "index") && (Qb.index = bb.index, Qb.input = bb.input);
-             return Qb
-           }(bb), !Lb) return function(bb, Lb) {
-           var Qb = -1,
-             Yb = bb.length;
-           Lb || (Lb = Array(Yb));
-           for (; ++Qb < Yb;) Lb[Qb] = bb[Qb];
- ... (110 more removed lines; see GitHub link above)
+     function xP(PP, JP, RP) {
+       return (PP - JP) / (RP - JP)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1338-L1343` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L95-L96) · [Before (L1338-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1338-L1343)

```diff
-     function tL(bb, Lb) {
-       var Qb = bb.__data__;
-       return function(bb) {
-         var Lb = typeof bb;
-         return "string" == Lb || "number" == Lb || "symbol" == Lb || "boolean" == Lb ? "__proto__" !== bb : null === bb
-       }(Lb) ? Qb["string" == typeof Lb ? "string" : "hash"] : Qb.map
+     function LP(PP, JP, RP) {
+       return PP * (RP - JP) + JP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1347-L1350` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L100-L101) · [Before (L1347-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1347-L1350)

```diff
-       var Qb = function(bb, Lb) {
-         return null == bb ? void 0 : bb[Lb]
-       }(bb, Lb);
-       return OL(Qb) ? Qb : void 0
+       let RP = pP(JP - PP, 360);
+       return RP > 180 && (RP -= 360), RP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1423-L1428` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L105-L106) · [Before (L1423-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1423-L1428)

```diff
-       return !!(Lb = null == Lb ? Vb : Lb) && ("number" == typeof bb || jb.test(bb)) && bb > -1 && bb % 1 == 0 && bb < Lb
-     }
- 
-     function yL(bb) {
-       var Lb = bb && bb.constructor;
-       return bb === ("function" == typeof Lb && Lb.prototype || vb)
+       const RP = pP(PP, 2 * JP);
+       return JP - Math.abs(RP - JP)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1431-L1440` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L109-L111) · [Before (L1431-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1431-L1440)

```diff
-     function WL(bb) {
-       if (null != bb) {
-         try {
-           return bL.call(bb)
-         } catch (Lb) {}
-         try {
-           return bb + ""
-         } catch (Lb) {}
-       }
-       return ""
+     function nP(PP, JP, RP) {
+       let AP = jP(RP);
+       return AP = -2 * AP * AP * AP + 3 * AP * AP, JP * AP + PP * (1 - AP)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1443-L1468` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L114-L116) · [Before (L1443-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1443-L1468)

```diff
-     function DL(bb, Lb) {
-       return bb === Lb || bb !== bb && Lb !== Lb
-     }(GL && uL(new GL(new ArrayBuffer(1))) != Nb || TL && uL(new TL) != Ab || kL && uL(kL.resolve()) != Xb || iL && uL(new iL) != Tb || aL && uL(new aL) != ab) && (uL = function(bb) {
-       var Lb = QL.call(bb),
-         Qb = Lb == wb ? bb.constructor : void 0,
-         Yb = Qb ? WL(Qb) : void 0;
-       if (Yb) switch (Yb) {
-         case NL:
-           return Nb;
-         case sL:
-           return Ab;
-         case xL:
-           return Xb;
-         case zL:
-           return Tb;
-         case PL:
- ... (10 more removed lines; see GitHub link above)
+     function DP(PP, JP, RP) {
+       let AP;
+       return AP = Math.abs(JP - PP) <= RP ? JP : PP + Math.sign(JP - PP) * RP, AP
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1474-L1476` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L119-L122) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1474-L1476)

```diff
-     function vL(bb) {
-       var Lb = RL(bb) ? QL.call(bb) : "";
-       return Lb == fb || Lb == mb
+     function TP(PP, JP, RP) {
+       const AP = HP(PP, JP);
+       let fP;
+       return fP = -RP < AP && AP < RP ? JP : DP(PP, JP = PP + AP, RP), fP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1479-L1481` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L125-L126) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1479-L1481)

```diff
-     function RL(bb) {
-       var Lb = typeof bb;
-       return !!bb && ("object" == Lb || "function" == Lb)
+     function hP(PP, JP, RP) {
+       return (PP - JP) / (RP - JP)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1498-L1508` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L130) · [Before (L1498-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1498-L1508)

```diff
-       for (var Yb = bb.length, Vb = -1 / 0, Hb = 1 / 0, Sb = 0; Sb < Yb; Sb++) {
-         var rb = (Qb[0][Sb] - bb[Sb]) / Lb[Sb],
-           fb = (Qb[1][Sb] - bb[Sb]) / Lb[Sb];
-         if (rb > fb) {
-           var mb = rb;
-           rb = fb, fb = mb
-         }
-         if (fb < Vb || rb > Hb) return 1 / 0;
-         rb > Vb && (Vb = rb), fb < Hb && (Hb = fb)
-       }
-       return Vb > Hb ? 1 / 0 : Vb
+       return (RP - JP) * PP + JP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1523-L1604` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L133-L135) · [Before (L1523-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1523-L1604)

```diff
-     function Vb(bb) {
-       for (var Lb, Qb, Vb = 0, Hb = bb.length, Sb = 0; Sb < bb.length;) {
-         for (Lb = bb[Sb], Qb = 0; Sb < Hb && bb[Sb] === Lb;) ++Sb, ++Qb;
-         Vb += Yb.log2(Qb) / 7 | 0, Vb += Yb.log2(Lb >>> 0) / 7 | 0, Vb += 2
-       }
-       return Vb
-     }
-     Lb.size = Vb, Lb.encode = function(bb, Lb) {
-       Lb || (Lb = new Uint8Array(Vb(bb)));
-       for (var Qb, Yb, Hb = 0, Sb = Lb.length, rb = 0; rb < bb.length;) {
-         for (Qb = bb[rb], Yb = 0; rb < bb.length && bb[rb] === Qb;) ++rb, ++Yb;
-         for (; Hb < Sb && Yb >= 128;) Lb[Hb++] = 128 + (127 & Yb), Yb >>>= 7;
-         if (Hb >= Sb) throw new Error("RLE buffer overflow");
-         for (Lb[Hb++] = Yb, Qb >>>= 0; Hb < Sb && Qb >= 128;) Lb[Hb++] = 128 + (127 & Qb), Qb >>>= 7;
-         if (Hb >= Sb) throw new Error("RLE buffer overflow");
-         Lb[Hb++] = Qb
- ... (66 more removed lines; see GitHub link above)
+     function YP(PP, JP) {
+       const RP = PP % JP;
+       return 0 === RP ? JP : YP(JP, RP)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1607-L1610` → after: `L164-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L164-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L164-L172) · [Before (L1607-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1607-L1610)

```diff
-   40741: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       Color3: () => Yb.c,
-       c: () => Yb.e
+   40965: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1612-L1613` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L174-L175) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1612-L1613)

```diff
-     var Yb = Qb(40749);
-     (0, Yb.h)()
+     var AP = RP(40968);
+     (0, AP.j)()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1615-L1657` → after: `L177-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L177-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L177-L185) · [Before (L1615-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1615-L1657)

```diff
-   41345: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Vb
-     });
-     var Yb = Qb(41349);
-     class Vb {
-       static GetPlanes(bb) {
-         const Lb = [];
-         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
-         return Vb.GetPlanesToRef(bb, Lb), Lb
-       }
-       static GetNearPlaneToRef(bb, Lb) {
-         const Qb = bb.m;
-         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
-       }
-       static GetFarPlaneToRef(bb, Lb) {
- ... (27 more removed lines; see GitHub link above)
+   40981: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       const RP = [];
+       for (let AP = 0; AP < PP; ++AP) RP.push(JP());
+       return RP
+     }
+ 
+     function fP(PP, JP) {
+       return AP(PP, JP)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1662` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L188-L190) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1662)

```diff
-       e: () => Vb
+       b: () => AP,
+       e: () => fP,
+       g: () => SP
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1664-L1740` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L192-L211) · [Before (L1664-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1664-L1740)

```diff
-     var Yb = Qb(40628);
-     class Vb {
-       constructor(bb, Lb, Qb, Vb) {
-         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
-       }
-       hrb() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let bb = this.normal.getHashCode();
- ... (61 more removed lines; see GitHub link above)
+     const sP = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function SP(PP, JP) {
+       const RP = sP.map((RP => function(PP, JP, RP) {
+         const AP = PP[JP];
+         if ("function" !== typeof AP) return null;
+         const fP = function() {
+           const AP = PP.length,
+             sP = fP.previous.apply(PP, arguments);
+           return RP(JP, AP), sP
+         };
+         return AP.next = fP, fP.previous = AP, PP[JP] = fP, () => {
+           const RP = fP.previous;
+           if (!RP) return;
+           const AP = fP.next;
+           AP ? (RP.next = AP, AP.previous = RP) : (RP.next = void 0, PP[JP] = RP), fP.next = void 0, fP.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1745-L1758` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L215) · [Before (L1745-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1745-L1758)

```diff
-   40620: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       Matrix: () => Yb.c,
-       Quaternion: () => Yb.d,
-       RegisterMathVector: () => Yb.g,
-       TmpVectors: () => Yb.h,
-       Vector2: () => Yb.i,
-       jG: () => Yb.l,
-       Vector4: () => Yb.m
-     });
-     var Yb = Qb(40628);
-     (0, Yb.g)()
-   },
-   41678: (bb, Lb, Qb) => {
+   41014: (PP, JP, RP) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1760` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L217-L218) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1760)

```diff
-       e: () => Yb
+       c: () => sP,
+       f: () => fP
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1762-L1774` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L220-L223) · [Before (L1762-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1762-L1774)

```diff
-     class Yb {
-       constructor(bb, Lb, Qb, Yb) {
-         this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
-       }
-       toGlobal(bb, Lb) {
-         return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
-       }
-       toGlobalToRef(bb, Lb, Qb) {
-         return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
-       }
-       clone() {
-         return new Yb(this.x, this.y, this.width, this.height)
-       }
+     const AP = {};
+ 
+     function fP(PP, JP) {
+       AP[PP] = JP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L1776-L1782` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/294.js#L225-L227) · [Before (L1776-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/294.js#L1776-L1782)

```diff
-   },
-   41507: (bb, Lb, Qb) => {
-     function Yb() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
-         const Lb = 16 * Math.random() | 0;
-         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
-       }))
+ 
+     function sP(PP) {
+       return AP[PP]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295, 301, 305];
+ export const ids = [295, 302];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L5-L25) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   44437: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Sb,
-       e: () => rb
+   42228: PP => {
+     PP.exports = function(PP) {
+       return null != PP && null != PP.constructor && "function" === typeof PP.constructor.isBuffer && PP.constructor.isBuffer(PP)
+     }
+   },
+   42213: (PP, JP, RP) => {
+     var AP = RP(42216),
+       fP = RP(42224),
+       sP = RP(42228);
+     RP.g.__TYPEDARRAY_POOL || (RP.g.__TYPEDARRAY_POOL = {
+       UINT8: fP([32, 0]),
+       UINT16: fP([32, 0]),
+       UINT32: fP([32, 0]),
+       INT8: fP([32, 0]),
+       INT16: fP([32, 0]),
+       INT32: fP([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L19` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L27-L37) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L19)

```diff
-     var Yb = Qb(42366),
-       Vb = Qb(44202),
-       Hb = Qb(44413),
-       Sb = {};
-     class rb {
-       constructor(bb) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = bb, this.checkInputs = () => {}
-       }
-       add(bb) {
-         const Lb = bb.getSimpleName();
-         this.attached[Lb] ? Yb.d.Warn("camera input of type " + Lb + " already exists on camera") : (this.attached[Lb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(t … [truncated]
+     var SP = "undefined" !== typeof Uint8ClampedArray,
+       GP = RP.g.__TYPEDARRAY_POOL;
+     GP.UINT8C || (GP.UINT8C = fP([32, 0])), GP.BUFFER || (GP.BUFFER = fP([32, 0]));
+     var lP = GP.DATA,
+       wP = GP.BUFFER;
+ 
+     function IP(PP) {
+       if (PP) {
+         var JP = PP.length || PP.byteLength,
+           RP = AP.log2(JP);
+         lP[RP].push(PP)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L21-L24` → after: `L39-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L39-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L39-L220) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L21-L24)

```diff
-       remove(bb) {
-         for (const Lb in this.attached) {
-           const Qb = this.attached[Lb];
-           if (Qb === bb) return Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], void this.rebuildInputCheck()
+     }
+ 
+     function gP(PP) {
+       PP = AP.nextPow2(PP);
+       var JP = AP.log2(PP),
+         RP = lP[JP];
+       return RP.length > 0 ? RP.pop() : new ArrayBuffer(PP)
+     }
+ 
+     function jP(PP) {
+       return new Uint8Array(gP(PP), 0, PP)
+     }
+ 
+     function vP(PP) {
+       return new Uint16Array(gP(2 * PP), 0, PP)
+     }
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L27-L30` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L223-L243) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L27-L30)

```diff
-       removeByType(bb) {
-         for (const Lb in this.attached) {
-           const Qb = this.attached[Lb];
-           Qb.getClassName() === bb && (Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], this.rebuildInputCheck())
+       return sP
+     }
+ 
+     function wP(PP, JP, RP, AP) {
+       var GP = PP.length,
+         wP = JP.length;
+       if (!(GP <= 0 || wP <= 0)) {
+         var IP = PP[0].length >>> 1;
+         if (!(IP <= 0)) {
+           var gP, jP = fP.mallocDouble(2 * IP * GP),
+             vP = fP.mallocInt32(GP);
+           if ((GP = lP(PP, IP, jP, vP)) > 0) {
+             if (1 === IP && AP) sP.init(GP), gP = sP.sweepComplete(IP, RP, 0, GP, jP, vP, 0, GP, jP, vP);
+             else {
+               var yP = fP.mallocDouble(2 * IP * wP),
+                 zP = fP.mallocInt32(wP);
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L33-L37` → after: `L246-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L246-L283) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L33-L37)

```diff
-       _addCheckInputs(bb) {
-         const Lb = this.checkInputs;
-         return () => {
-           Lb(), bb()
-         }
+     }
+ 
+     function IP(PP, JP) {
+       AP.push([PP, JP])
+     }
+   },
+   42245: (PP, JP) => {
+     var RP = "d",
+       AP = "ax",
+       fP = "fp",
+       sP = "es",
+       SP = "rs",
+       GP = "re",
+       lP = "rb",
+       wP = "bs",
+       IP = "be",
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L39-L40` → after: `L285-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L285-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L285-L364) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L39-L40)

```diff
-       attachInput(bb) {
-         this.attachedToElement && bb.attachControl(this.noPreventDefault)
+       GP.push("if(re-rs>be-bs){"), PP ? (lP(!0, !1), GP.push("}else{"), lP(!1, !1)) : (GP.push("if(fp){"), lP(!0, !0), GP.push("}else{"), lP(!0, !1), GP.push("}}else{if(fp){"), lP(!1, !0), GP.push("}else{"), lP(!1, !1), GP.push("}")), GP.push("}}return " + JP);
+       var wP = AP.join("") + GP.join("");
+       return new Function(wP)()
+     }
+     JP.partial = vP(!1), JP.full = vP(!0)
+   },
+   42242: (PP, JP, RP) => {
+     PP.exports = function(PP, JP, RP, sP, IP, iP, WP, mP, OP) {
+       ! function(PP, JP) {
+         var RP = 8 * fP.log2(JP + 1) * (PP + 1) | 0,
+           sP = fP.nextPow2(ZP * RP);
+         DP.length < sP && (AP.free(DP), DP = AP.mallocInt32(sP));
+         var SP = fP.nextPow2(nP * RP);
+         TP.length < SP && (AP.free(TP), TP = AP.mallocDouble(SP))
+       }(PP, sP + WP);
+       var rP, XP = 0,
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L42-L46` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L366-L410) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L42-L46)

```diff
-       attachElement() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
-           for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
+     };
+     var AP = RP(42213),
+       fP = RP(42216),
+       sP = RP(42245),
+       SP = sP.partial,
+       GP = sP.full,
+       lP = RP(42230),
+       wP = RP(42253),
+       IP = RP(42260),
+       gP = 128,
+       jP = 1 << 22,
+       vP = 1 << 22,
+       yP = IP("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       zP = IP("lo===p0", ["p0"]),
+       pP = IP("lo<p0", ["p0"]),
+       xP = IP("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L49-L52` → after: `L413-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L413-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L413-L434) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L49-L52)

```diff
-       detachElement() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
-         this.attachedToElement = !1
+     }
+ 
+     function YP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
+       var IP = 2 * PP,
+         gP = GP * IP,
+         jP = lP[gP + JP];
+       PP: for (var vP = AP, yP = AP * IP; vP < fP; ++vP, yP += IP) {
+         var zP = SP[vP];
+         if (zP !== wP) {
+           var pP = sP[yP + JP],
+             xP = sP[yP + JP + PP];
+           if (!(jP < pP || xP < jP)) {
+             for (var LP = JP + 1; LP < PP; ++LP) {
+               pP = sP[yP + LP], xP = sP[yP + LP + PP];
+               var HP = lP[gP + LP],
+                 ZP = lP[gP + LP + PP];
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L54-L58` → after: `L436-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L436-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L436-L476) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const bb in this.attached) {
-           const Lb = this.attached[bb];
-           Lb.checkInputs && (this.checkInputs = this._addCheckInputs(Lb.checkInputs.bind(Lb)))
+     }
+   },
+   42253: (PP, JP, RP) => {
+     PP.exports = function(PP, JP, RP, SP, GP, lP) {
+       if (SP <= RP + 1) return RP;
+       var wP = RP,
+         IP = SP,
+         gP = SP + RP >>> 1,
+         jP = 2 * PP,
+         vP = gP,
+         yP = GP[jP * gP + JP];
+       for (; wP < IP;) {
+         if (IP - wP < fP) {
+           sP(PP, JP, wP, IP, GP, lP), yP = GP[jP * gP + JP];
+           break
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L61-L62` → after: `L479-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L479-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L479-L521) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       return AP(PP, JP, RP, gP, GP, lP, GP[jP * gP + JP])
+     };
+     var AP = RP(42260)("lo<p0", ["p0"]),
+       fP = 8;
+ 
+     function sP(PP, JP, RP, AP, fP, sP) {
+       for (var SP = 2 * PP, GP = SP * (RP + 1) + JP, lP = RP + 1; lP < AP; ++lP, GP += SP)
+         for (var wP = fP[GP], IP = lP, gP = SP * (lP - 1); IP > RP && fP[gP + JP] > wP; --IP, gP -= SP) {
+           for (var jP = gP, vP = gP + SP, yP = 0; yP < SP; ++yP, ++jP, ++vP) {
+             var zP = fP[jP];
+             fP[jP] = fP[vP], fP[vP] = zP
+           }
+           var pP = sP[IP];
+           sP[IP] = sP[IP - 1], sP[IP - 1] = pP
+         }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L64-L69` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L523-L590) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L64-L69)

```diff
-       serialize(bb) {
-         const Lb = {};
-         for (const Qb in this.attached) {
-           const bb = this.attached[Qb],
-             Yb = Vb.b.Serialize(bb);
-           Lb[bb.getClassName()] = Yb
+     }
+ 
+     function AP(PP, JP, RP) {
+       JP *= 2;
+       var AP = RP[PP *= 2],
+         fP = RP[PP + 1];
+       RP[PP] = RP[JP], RP[PP + 1] = RP[JP + 1], RP[JP] = AP, RP[JP + 1] = fP
+     }
+ 
+     function fP(PP, JP, RP) {
+       JP *= 2, RP[PP *= 2] = RP[JP], RP[PP + 1] = RP[JP + 1]
+     }
+ 
+     function sP(PP, JP, RP, AP) {
+       JP *= 2, RP *= 2;
+       var fP = AP[PP *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L71-L82` → after: `L592-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L592-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L592-L637) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L71-L82)

```diff
-         bb.inputsmgr = Lb
-       }
-       parse(bb) {
-         const Lb = bb.inputsmgr;
-         if (Lb) {
-           this.clear();
-           for (const bb in Lb) {
-             const Qb = Sb[bb];
-             if (Qb) {
-               const Yb = Lb[bb],
-                 Hb = Vb.b.Parse((() => new Qb), Yb, null);
-               this.add(Hb)
+       SP(PP, TP - 1, YP, iP, gP), SP(IP, hP + 1, WP, mP, gP), TP - 2 - PP <= JP ? RP(PP, TP - 2, gP) : wP(PP, TP - 2, gP), IP - (hP + 2) <= JP ? RP(hP + 2, IP, gP) : wP(hP + 2, IP, gP), hP - TP <= JP ? RP(TP, hP, gP) : wP(TP, hP, gP)
+     }
+   },
+   42230: (PP, JP, RP) => {
+     PP.exports = {
+       init: function(PP) {
+         var JP = fP.nextPow2(PP);
+         lP.length < JP && (AP.free(lP), lP = AP.mallocInt32(JP));
+         wP.length < JP && (AP.free(wP), wP = AP.mallocInt32(JP));
+         IP.length < JP && (AP.free(IP), IP = AP.mallocInt32(JP));
+         gP.length < JP && (AP.free(gP), gP = AP.mallocInt32(JP));
+         jP.length < JP && (AP.free(jP), jP = AP.mallocInt32(JP));
+         vP.length < JP && (AP.free(vP), vP = AP.mallocInt32(JP));
+         var RP = 8 * JP;
+         yP.length < RP && (AP.free(yP), yP = AP.mallocDouble(RP))
+       },
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L85-L90` → after: `L641-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L641-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L641-L664) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L85-L90)

```diff
-         } else
-           for (const Qb in this.attached) {
-             const Lb = Sb[this.attached[Qb].getClassName()];
-             if (Lb) {
-               const Yb = Vb.b.Parse((() => new Lb), bb, null);
-               this.remove(this.attached[Qb]), this.add(Yb)
+         }
+       },
+       sweepComplete: function(PP, JP, RP, AP, fP, SP, GP, xP, LP, HP) {
+         for (var ZP = 0, nP = 2 * PP, DP = PP - 1, TP = nP - 1, hP = RP; hP < AP; ++hP) {
+           var aP = SP[hP] + 1 << 1,
+             YP = nP * hP;
+           yP[ZP++] = fP[YP + DP], yP[ZP++] = -aP, yP[ZP++] = fP[YP + TP], yP[ZP++] = aP
+         }
+         for (hP = GP; hP < xP; ++hP) {
+           aP = HP[hP] + 1 << 1;
+           var iP = nP * hP;
+           yP[ZP++] = LP[iP + DP], yP[ZP++] = 1 | -aP, yP[ZP++] = LP[iP + TP], yP[ZP++] = 1 | aP
+         }
+         var WP = ZP >>> 1;
+         sP(yP, WP);
+         var mP = 0,
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L96-L101` → after: `L796-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L796-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L796-L820) · [Before (L96-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L96-L101)

```diff
-   44442: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Yb.b
-     });
-     var Yb = Qb(44444);
-     (0, Yb.e)()
+   42224: PP => {
+     function JP(PP, RP, AP) {
+       var fP = 0 | PP[AP];
+       if (fP <= 0) return [];
+       var sP, SP = new Array(fP);
+       if (AP === PP.length - 1)
+         for (sP = 0; sP < fP; ++sP) SP[sP] = RP;
+       else
+         for (sP = 0; sP < fP; ++sP) SP[sP] = JP(PP, RP, AP + 1);
+       return SP
+     }
+     PP.exports = function(PP, RP) {
+       switch ("undefined" === typeof RP && (RP = 0), typeof PP) {
+         case "number":
+           if (PP > 0) return function(PP, JP) {
+             var RP, AP;
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L103-L147` → after: `L822-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L822-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L822-L864) · [Before (L103-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L103-L147)

```diff
-   44444: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => Ab,
-       e: () => wb
-     });
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(40628),
-       Sb = Qb(40749),
-       rb = Qb(44450),
-       fb = Qb(44415),
-       mb = Qb(40674);
-     let Ab = (() => {
-         var bb;
-         let Lb, Qb, fb = rb.e,
-           mb = [],
- ... (29 more removed lines; see GitHub link above)
+   42175: (PP, JP, RP) => {
+     PP.exports = function() {
+       var PP = this;
+       this.components = {}, this.comps = this.components;
+       var JP = this.components,
+         RP = 1,
+         fP = {},
+         sP = [],
+         SP = [],
+         GP = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+         };
+ 
+       function lP(PP, RP) {
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L149-L150` → after: `L866-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L866-L869) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L149-L150)

```diff
-           getTypeID() {
-             return rb.e.LIGHTTYPEID_HEMISPHERICLIGHT
+           PP.length = 0
+         }(GP.multiComps), GP.removals.length && function(PP) {
+           for (var JP = 0; JP < PP.length; JP++) {
+             PP[JP].flush()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L152-L153` → after: `L871-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L871-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L871-L986) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L152-L153)

```diff
-           prepareLightSpecificDefines(bb, Lb) {
-             bb["HEMILIGHT" + Lb] = !0
+           PP.length = 0
+         }(GP.removals)
+       }
+       this.Oz = fP, this._systems = sP, this._renderSystems = SP, this.cPP = function(JP) {
+         var AP = RP++;
+         return Array.isArray(JP) && JP.forEach((JP => PP.oV(AP, JP))), AP
+       }, this.deleteEntity = function(JP) {
+         return Object.keys(fP).forEach((PP => {
+           fP[PP].hash[JP] && lP(JP, PP)
+         })), PP
+       }, this.nsP = function(PP) {
+         if (!PP) throw new Error("Missing component definition");
+         var RP = PP.name;
+         if (!RP) throw new Error("Component definition must have a name property.");
+         if ("string" !== typeof RP) throw new Error("Component name must be a string.");
+         if ("" === RP) throw new Error("Component name must be a non-empty string.");
+ ... (100 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L155-L191` → after: `L988-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L988-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L988-L1069) · [Before (L155-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L155-L191)

```diff
-         }, (() => {
-           const Hb = "function" === typeof Symbol && Symbol.metadata ? Object.create(fb[Symbol.metadata] ?? null) : void 0;
-           Lb = [(0, Vb.k)()], Qb = [(0, Vb.A)()], (0, Yb.i)(null, null, Lb, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: bb => "groundColor" in bb,
-               get: bb => bb.groundColor,
-               set: (bb, Lb) => {
-                 bb.groundColor = Lb
-               }
-             },
-             metadata: Hb
-           }, mb, Ab), (0, Yb.i)(null, null, Qb, {
- ... (21 more removed lines; see GitHub link above)
+         }(RP, SP, lP, sP), PP
+       }
+     };
+     var AP = RP(42183)
+   },
+   42183: PP => {
+     function JP(PP, JP) {
+       var RP = PP._map[JP];
+       if (delete PP.hash[JP], delete PP._map[JP], RP === PP.list.length - 1) PP.list.pop(), PP._idList.pop();
+       else {
+         var AP = PP.list.pop();
+         PP.list[RP] = AP;
+         var fP = PP._idList.pop();
+         PP._idList[RP] = fP, PP._map[fP] = RP
+       }
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L193-L194` → after: `L1071-L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1071-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1071-L1604) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L193-L194)

```diff
-     function wb() {
-       Fb || (Fb = !0, fb.d.AddNodeConstructor("Light_Type_3", ((bb, Lb) => () => new Ab(bb, Hb.l.Zero(), Lb))), (0, mb.e)("BABYLON.HemisphericLight", Ab))
+     function dP(PP, JP) {
+       return PP.set(JP[0], JP[1]), PP
+     }
+ 
+     function KP(PP, JP) {
+       return PP.add(JP), PP
+     }
+ 
+     function BP(PP, JP, RP, AP) {
+       var fP = -1,
+         sP = PP ? PP.length : 0;
+       for (AP && sP && (RP = PP[++fP]); ++fP < sP;) RP = JP(RP, PP[fP], fP, PP);
+       return RP
+     }
+ 
+     function QP(PP) {
+ ... (518 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L197` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1607) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L197)

```diff
-   40741: (bb, Lb, Qb) => {
+   41084: (PP, JP, RP) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L200` → after: `L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1610) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L200)

```diff
-       c: () => Yb.e
+       c: () => AP.g
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L202` → after: `L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1612) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L202)

```diff
-     var Yb = Qb(40749);
+     var AP = RP(41088);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L205` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1615) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L205)

```diff
-   41345: (bb, Lb, Qb) => {
+   41681: (PP, JP, RP) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L207` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1617) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L207)

```diff
-       c: () => Vb
+       d: () => fP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L209` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1619) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L209)

```diff
-     var Yb = Qb(41349);
+     var AP = RP(41688);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L213` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1623) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L213)

```diff
-         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L250` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1660) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L250)

```diff
-   41349: (bb, Lb, Qb) => {
+   41688: (PP, JP, RP) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L252` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1662) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L252)

```diff
-       e: () => Vb
+       b: () => fP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L254` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1664) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L254)

```diff
-     var Yb = Qb(40628);
+     var AP = RP(40968);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L257` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1667) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L257)

```diff
-         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L259` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1669) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L259)

```diff
-       hrb() {
+       sGP() {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L306` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1716) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L306)

```diff
-         return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L309` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1719) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L309)

```diff
-         return Yb.l.Dot(this.normal, bb) <= Lb
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L312` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1722) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L312)

```diff
-         return Yb.l.Dot(bb, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L326` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1736) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L326)

```diff
-         return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L330` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1740) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L330)

```diff
-         return Yb.l.Dot(Qb, Lb) + Vb
+         return AP.s.Dot(RP, JP) + fP
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L333` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1743) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L333)

```diff
-     Vb._TmpMatrix = Yb.c.Identity()
+     fP._TmpMatrix = AP.d.Identity()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L335` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1745) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L335)

```diff
-   40620: (bb, Lb, Qb) => {
+   40965: (PP, JP, RP) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L337-L343` → after: `L1747-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1747-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1747-L1753) · [Before (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L337-L343)

```diff
-       Matrix: () => Yb.c,
-       Quaternion: () => Yb.d,
-       RegisterMathVector: () => Yb.g,
-       TmpVectors: () => Yb.h,
-       Vector2: () => Yb.i,
-       jG: () => Yb.l,
-       Vector4: () => Yb.m
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L345-L346` → after: `L1755-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1755-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1755-L1756) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L345-L346)

```diff
-     var Yb = Qb(40628);
-     (0, Yb.g)()
+     var AP = RP(40968);
+     (0, AP.j)()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L348` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1758) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L348)

```diff
-   41678: (bb, Lb, Qb) => {
+   42036: (PP, JP, RP) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L350` → after: `L1760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1760) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L350)

```diff
-       e: () => Yb
+       b: () => AP
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L367-L751` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1777) · [Before (L367-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L367-L751)

```diff
-   44596: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => mb
-     });
-     var Yb = Qb(40628),
-       Vb = Qb(40749),
-       Hb = Qb(44600),
-       Sb = Qb(44613),
-       rb = Qb(44625);
- 
-     function fb(bb) {
-       let Lb = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Qb = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Hb = [],
-         fb = bb.width || bb.size || 1,
-         mb = bb.height || bb.size || 1,
- ... (369 more removed lines; see GitHub link above)
+   41835: (PP, JP, RP) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L755` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1781) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L755)

```diff
-         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L759` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/295.js#L1785) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/295.js#L759)

```diff
-       b: () => Yb
+       e: () => AP
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/296.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/296.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296, 301];
+ export const ids = [296, 302, 306];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L4)

```diff
-   57452: (bb, Lb, Qb) => {
+   44792: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L10` → after: `L9-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L9-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L9-L191) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L8-L10)

```diff
-     var Yb = Qb(57397),
-       Vb = Qb(44180);
-     let Hb = !1;
+     var AP = RP(42702),
+       fP = RP(44574),
+       sP = RP(44764),
+       SP = {};
+     class GP {
+       constructor(PP) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = PP, this.checkInputs = () => {}
+       }
+       add(PP) {
+         const JP = PP.getSimpleName();
+         this.attached[JP] ? AP.e.Warn("camera input of type " + JP + " already exists on camera") : (this.attached[JP] = PP, PP.camera = this.camera, PP.checkInputs && (this.checkInputs = this._addCheckInputs(PP.checkInputs.bind(PP))), this.attachedToElement && PP.attachControl(t … [truncated]
+       }
+       remove(PP) {
+         for (const JP in this.attached) {
+           const RP = this.attached[JP];
+           if (RP === PP) return RP.detachControl(), RP.camera = null, delete this.attached[JP], void this.rebuildInputCheck()
+ ... (167 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L13-L30` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L194) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L13-L30)

```diff
-       Hb || (Hb = !0, Vb.e.prototype._sphericalPolynomialTargetSize = 0, Vb.e.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(Vb.e.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Yb.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = bb, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(bb) {
-           this._texture && (this._texture._sphericalPolynomial = bb)
-         },
-         enumerable: !0,
- ... (2 more removed lines; see GitHub link above)
+       gP || (gP = !0, lP.e.AddNodeConstructor("Light_Type_3", ((PP, JP) => () => new IP(PP, sP.s.Zero(), JP))), (0, wP.f)("BABYLON.HemisphericLight", IP))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L33` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L197) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L33)

```diff
-   40741: (bb, Lb, Qb) => {
+   41084: (PP, JP, RP) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L36` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L200) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L36)

```diff
-       c: () => Yb.e
+       c: () => AP.g
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L38` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L202) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L38)

```diff
-     var Yb = Qb(40749);
+     var AP = RP(41088);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L41` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L205) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L41)

```diff
-   41345: (bb, Lb, Qb) => {
+   41681: (PP, JP, RP) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L43` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L207) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L43)

```diff
-       c: () => Vb
+       d: () => fP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L45` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L209) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L45)

```diff
-     var Yb = Qb(41349);
+     var AP = RP(41688);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L49` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L213) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L49)

```diff
-         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L86` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L250) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L86)

```diff
-   41349: (bb, Lb, Qb) => {
+   41688: (PP, JP, RP) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L88` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L252) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L88)

```diff
-       e: () => Vb
+       b: () => fP
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L90` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L254) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L90)

```diff
-     var Yb = Qb(40628);
+     var AP = RP(40968);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L93` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L257) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L93)

```diff
-         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L95` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L259) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L95)

```diff
-       hrb() {
+       sGP() {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L142` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L306) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L142)

```diff
-         return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L145` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L309) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L145)

```diff
-         return Yb.l.Dot(this.normal, bb) <= Lb
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L148` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L312) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L148)

```diff
-         return Yb.l.Dot(bb, this.normal) + this.d
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L162` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L326) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L162)

```diff
-         return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L166` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L330) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L166)

```diff
-         return Yb.l.Dot(Qb, Lb) + Vb
+         return AP.s.Dot(RP, JP) + fP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L169` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L333) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L169)

```diff
-     Vb._TmpMatrix = Yb.c.Identity()
+     fP._TmpMatrix = AP.d.Identity()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L171` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L335) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L171)

```diff
-   40620: (bb, Lb, Qb) => {
+   40965: (PP, JP, RP) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L173-L179` → after: `L337-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L337-L343) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L173-L179)

```diff
-       Matrix: () => Yb.c,
-       Quaternion: () => Yb.d,
-       RegisterMathVector: () => Yb.g,
-       TmpVectors: () => Yb.h,
-       Vector2: () => Yb.i,
-       jG: () => Yb.l,
-       Vector4: () => Yb.m
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L181-L182` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L345-L346) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L181-L182)

```diff
-     var Yb = Qb(40628);
-     (0, Yb.g)()
+     var AP = RP(40968);
+     (0, AP.j)()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L184` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L348) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L184)

```diff
-   41678: (bb, Lb, Qb) => {
+   42036: (PP, JP, RP) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L186` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L350) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L186)

```diff
-       e: () => Yb
+       b: () => AP
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L203` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L367) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L203)

```diff
-   57397: (bb, Lb, Qb) => {
+   44952: (PP, JP, RP) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L205` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L369) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L205)

```diff
-       b: () => mb
+       d: () => wP
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L207-L214` → after: `L371-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L371-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L371-L425) · [Before (L207-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L207-L214)

```diff
-     var Yb = Qb(40628),
-       Vb = Qb(40659),
-       Hb = Qb(44178),
-       Sb = Qb(40630),
-       rb = Qb(40749);
-     class fb {
-       constructor(bb, Lb, Qb, Yb) {
-         this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
+     var AP = RP(40968),
+       fP = RP(41088),
+       sP = RP(44955),
+       SP = RP(44969),
+       GP = RP(44984);
+ 
+     function lP(PP) {
+       let JP = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const RP = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         sP = [],
+         lP = PP.width || PP.size || 1,
+         wP = PP.height || PP.size || 1,
+         IP = PP.depth || PP.size || 1,
+         gP = PP.wrap || !1;
+       let jP = void 0 === PP.topBaseAt ? 1 : PP.topBaseAt,
+         vP = void 0 === PP.bottomBaseAt ? 0 : PP.bottomBaseAt;
+ ... (39 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L217-L283` → after: `L429-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L429-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L429-L480) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L217-L283)

```diff
-     class mb {
-       static _NearestPow2Floor(bb) {
-         return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(bb) {
-         if (!bb.isCube) return null;
-         bb.N_()?.MG().flushFramebuffer();
-         const Lb = bb.getSize().width,
-           Qb = bb._sphericalPolynomialTargetSize,
-           Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
-           Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
-           Hb = Yb > 0 && Yb < Lb && Vb,
-           Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
-           rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
-           fb = bb.readPixels(0, Sb, void 0, !1),
-           mb = bb.readPixels(1, Sb, void 0, !1);
- ... (51 more removed lines; see GitHub link above)
+ 
+     function wP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const AP = new sP.c(PP, RP);
+       JP.sideOrientation = sP.c._GetDefaultSideOrientation(JP.sideOrientation), AP._originalBuilderSideOrientation = JP.sideOrientation;
+       return lP(JP).applyToMesh(AP, JP.updatable), AP
+     }
+     let IP = !1;
+     IP || (IP = !0, SP.b.CreateBox = lP, sP.c.CreateBox = function(PP, JP) {
+       return wP(PP, {
+         size: JP,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     })
+ ... (36 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L291-L338` → after: `L485-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L485-L523) · [Before (L291-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L291-L338)

```diff
-       static ConvertCubeMapToSphericalPolynomial(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Qb = Lb > 0 ? this._NearestPow2Floor(Lb) : 0;
-         if (Qb > 0 && bb.size > Qb) {
-           const Lb = 5 === bb.format ? 4 : 3,
-             Yb = ["right", "left", "up", "down", "front", "back"],
-             Vb = {};
-           for (const Hb of Yb) Vb[Hb] = this._DownsampleFace(bb[Hb], bb.size, Qb, Lb);
-           bb = {
-             ...bb,
-             ...Vb,
-             size: Qb
-           }
-         }
-         const Yb = new Hb.e;
-         let fb = 0;
- ... (32 more removed lines; see GitHub link above)
+       const lP = new sP.b;
+       return lP.indices = JP, lP.positions = RP, fP && (lP.colors = SP), lP
+     }
+ 
+     function IP(PP) {
+       const JP = PP.dashSize || 3,
+         RP = PP.gapSize || 1,
+         fP = PP.dashNb || 200,
+         SP = PP.points,
+         GP = [],
+         lP = [],
+         wP = AP.s.Zero();
+       let IP, gP, jP, vP = 0,
+         yP = 0;
+       for (jP = 0; jP < SP.length - 1; jP++) SP[jP + 1].subtractToRef(SP[jP], wP), vP += wP.length();
+       const zP = vP / fP,
+ ... (23 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L340-L341` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L525) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L340-L341)

```diff
-         const Xb = 6 * (4 * Math.PI) / 6 / fb;
-         return Yb.scaleInPlace(Xb), Yb.convertIncidentRadianceToIrradiance(), Yb.convertIrradianceToLambertianRadiance(), Hb.h.FromHarmonics(Yb)
+         return AP.updateVerticesData(GP.k.PositionKind, PP, !1, !1), sP && JP && AP.updateVerticesData(GP.k.ColorKind, JP, !1, !1), AP.refreshBoundingInfo(), AP
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L344-L359` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L531-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L531-L542) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L344-L359)

```diff
-     mb._FileFaces = [new fb("right", new Yb.l(1, 0, 0), new Yb.l(0, 0, -1), new Yb.l(0, -1, 0)), new fb("left", new Yb.l(-1, 0, 0), new Yb.l(0, 0, 1), new Yb.l(0, -1, 0)), new fb("up", new Yb.l(0, 1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, 1)), new fb("down", new Yb.l(0, -1, 0), ne … [truncated]
-   },
-   57268: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Yb.f,
-       e: () => Yb.n
-     });
-     var Yb = Qb(44226);
-     (0, Yb.p)()
-   },
-   41507: (bb, Lb, Qb) => {
-     function Yb() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
-         const Lb = 16 * Math.random() | 0;
-         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
-       }))
+ 
+     function jP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const AP = JP.colors ? [JP.colors] : null;
+       return gP(PP, {
+         lines: [JP.points],
+         updatable: JP.updatable,
+         instance: JP.instance,
+         colors: AP,
+         useVertexAlpha: JP.useVertexAlpha,
+         material: JP.material
+       }, RP)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L361-L400` → after: `L544-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L544-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L544-L563) · [Before (L361-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L361-L400)

```diff
-     Qb.d(Lb, {
-       b: () => Yb
-     })
-   },
-   57424: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Hb
-     });
-     var Yb = Qb(57417),
-       Vb = Qb(57427);
-     class Hb {
-       static ExpandRGBDTexture(bb) {
-         const Lb = bb._texture;
-         if (!Lb || !bb.isRGBD) return;
-         const Vb = Lb.MG(),
-           Hb = Vb.getCaps(),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function vP(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const sP = JP.points,
+         GP = JP.instance,
+         wP = JP.gapSize || 1,
+         gP = JP.dashSize || 3;
+       if (GP) {
+         const PP = PP => {
+           const JP = AP.s.Zero(),
+             RP = PP.length / 6;
+           let fP, SP, lP, wP, IP = 0,
+             gP = 0;
+           for (lP = 0; lP < sP.length - 1; lP++) sP[lP + 1].subtractToRef(sP[lP], JP), IP += JP.length();
+           const jP = IP / RP,
+             vP = GP._creationDataStorage.dashSize,
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L402-L406` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L565) · [Before (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L402-L406)

```diff
-         rb && (Sb ? fb() : bb.onLoadObservable.addOnce(fb))
-       }
-       static async EncodeTextureToRGBD(bb, Lb) {
-         let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return Lb.MG().isWebGPU ? await Qb.e(703).then((() => Qb(68202))) : await Qb.e(685).then((() => Qb(68197))), await (0, Vb.d)("rgbdEncode", bb, Lb, Yb, 1, 5)
+         return (JP.dashNb || JP.dashSize || JP.gapSize || JP.useVertexAlpha || JP.material) && lP.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), GP.updateMeshPositions(PP, !1), GP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L410-L420` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L588) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L410-L420)

```diff
-   68019: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       AsyncLoop: () => Yb.e,
-       RegisterTools: () => Yb.f,
-       Tools: () => Yb.g,
-       className: () => Yb.k
-     });
-     var Yb = Qb(44290);
-     (0, Yb.f)()
-   },
-   57466: (bb, Lb, Qb) => {
+   45010: (PP, JP, RP) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L422` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L590-L591) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L422)

```diff
-       b: () => Vb
+       b: () => jP,
+       c: () => zP
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L424` → after: `L593-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L593-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L593-L603) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L424)

```diff
-     class Yb {
+     var AP, fP, sP = RP(41088),
+       SP = RP(44680),
+       GP = RP(44955),
+       lP = RP(45013),
+       wP = RP(44842),
+       IP = RP(45017),
+       gP = RP(44430);
+     class jP extends GP.c {
+       _isShaderMaterial(PP) {
+         return !!PP && "ShaderMaterial" === PP.getClassName()
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L426-L429` → after: `L605-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L605-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L605-L625) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L426-L429)

```diff
-         this._pendingActions = new Array, this._workerInfos = bb.map((bb => ({
-           workerPromise: Promise.resolve(bb),
-           idle: !0
-         })))
+         let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           AP = arguments.length > 5 ? arguments[5] : void 0,
+           fP = arguments.length > 6 ? arguments[6] : void 0,
+           GP = arguments.length > 7 ? arguments[7] : void 0;
+         super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JP, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = AP, this.useVertexAlpha = fP, this.color = new  … [truncated]
+         const lP = {
+           attributes: [SP.k.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? lP.defines.push("#define VERTEXALPHA") : lP.needAlphaBlending = !1, this.useVertexColor ? (lP.defines.push("#define VERTEXCOLOR"), lP.attributes.push(SP.k.ColorKind)) : (lP.uniforms.push("color"), this._color4 = new sP.g), GP) this.material = GP;
+         else {
+           this.YM().Ky().isWebGPU && !jP.ForceGLSL && (this._shaderLanguage = 1), lP.shaderLanguage = this._shaderLanguage, lP.extraInitializationsAsync = async () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L431-L435` → after: `L627-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L627-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L627-L631) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L431-L435)

```diff
-       dispose() {
-         for (const bb of this._workerInfos) bb.workerPromise.then((bb => {
-           bb.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
+       getClassName() {
+         return "LinesMesh"
+       }
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L437-L438` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L633-L637) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L437-L438)

```diff
-       push(bb) {
-         this._executeOnIdleWorker(bb) || this._pendingActions.push(bb)
+       set material(PP) {
+         const JP = this.material;
+         if (JP === PP) return;
+         const RP = JP && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(PP), RP && JP?.dispose()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L440-L442` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L639-L642) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L440-L442)

```diff
-       _executeOnIdleWorker(bb) {
-         for (const Lb of this._workerInfos)
-           if (Lb.idle) return this._execute(Lb, bb), !0;
+       _setInternalMaterial(PP) {
+         this._setMaterial(PP), this.material && (this.material.fillMode = wP.c.LineListDrawMode, this.material.disableLighting = !0)
+       }
+       get checkCollisions() {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L445-L451` → after: `L645-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L645-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L645-L662) · [Before (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L445-L451)

```diff
-       _execute(bb, Lb) {
-         bb.idle = !1, bb.workerPromise.then((Qb => {
-           Lb(Qb, (() => {
-             const Lb = this._pendingActions.shift();
-             Lb ? this._execute(bb, Lb) : bb.idle = !0
-           }))
-         }))
+       set checkCollisions(PP) {}
+       _bind(PP, JP) {
+         if (!this._geometry) return this;
+         const RP = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JP, RP) : this._geometry._bind(JP, RP, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: PP,
+             g: JP,
+             b: RP
+           } = this.color;
+           this._color4.set(PP, JP, RP, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
+       }
+       _draw(PP, JP, RP) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L453-L457` → after: `L664-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L664-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L664-L683) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L453-L457)

```diff
-     }
-     class Vb extends Yb {
-       constructor(bb, Lb) {
-         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.DefaultOptions;
-         super([]), this._maxWorkers = bb, this._createWorkerAsync = Lb, this._options = Qb
+       dispose(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JP) && this.material?.dispose(!1, !1, !0), super.dispose(PP)
+       }
+       clone(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           RP = arguments.length > 2 ? arguments[2] : void 0;
+         if (JP && void 0 === JP._addToSceneRootNodes) {
+           const RP = JP;
+           return RP.source = this, new jP(PP, this.YM(), RP.parent, RP.source, RP.doNotCloneChildren)
+         }
+         return new jP(PP, this.YM(), JP, this, RP)
+       }
+       createInstance(PP) {
+         const JP = new vP(PP, this);
+         if (this.sE) {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L459-L467` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L685-L686) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L459-L467)

```diff
-       push(bb) {
-         if (!this._executeOnIdleWorker(bb))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const Lb = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(Lb), this._execute(Lb, bb)
-           } else this._pendingActions.push(bb)
+       serialize(PP) {
+         super.serialize(PP), PP.color = this.color.sGP(), PP.alpha = this.alpha
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L469-L479` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L688-L690) · [Before (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L469-L479)

```diff
-       _execute(bb, Lb) {
-         bb.timeoutId && (clearTimeout(bb.timeoutId), delete bb.timeoutId), super._execute(bb, ((Qb, Yb) => {
-           Lb(Qb, (() => {
-             Yb(), bb.idle && (bb.timeoutId = setTimeout((() => {
-               bb.workerPromise.then((bb => {
-                 bb.terminate()
-               }));
-               const Lb = this._workerInfos.indexOf(bb); - 1 !== Lb && this._workerInfos.splice(Lb, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
-           }))
-         }))
+       static Parse(PP, JP) {
+         const RP = new jP(PP.name, JP);
+         return RP.color = sP.c.FromArray(PP.color), RP.alpha = PP.alpha, RP
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L482-L483` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L693-L700) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L482-L483)

```diff
-     Vb.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+     jP.ForceGLSL = !1;
+     class vP extends lP.e {
+       constructor(PP, JP) {
+         super(PP, JP), this.intersectionThreshold = JP.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L486-L613` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L708-L710) · [Before (L486-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L486-L613)

```diff
-   68045: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       AbstractThreeMfSerializer: () => Wr,
-       BVHExporter: () => gS,
-       ContentTypeFileName: () => Xr,
-       DefaultXmlSerializerFormatOptions: () => qS,
-       DefaultXmlSerializerNumberOptions: () => CS,
-       EXT_lights_area: () => kV,
-       EXT_mesh_gpu_instancing: () => hY,
-       EXT_texture_avif: () => VS,
-       EXT_texture_webp: () => bS,
-       GLTF2Export: () => EY,
-       GLTFData: () => mb,
-       GetXmlFieldMeta: () => ES,
-       GetXmlName: () => OS,
-       IsQualifiedName: () => JS,
- ... (112 more removed lines; see GitHub link above)
+   42694: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => sP
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L615-L617` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L712-L715) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L615-L617)

```diff
-     var Yb = Qb(40620),
-       Vb = Qb(68019),
-       Hb = Qb(44475);
+     var AP = RP(42702);
+     const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
+       ...PP
+     } : null : PP.clone(JP) : null;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L619-L624` → after: `L717-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L717-L730) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L619-L624)

```diff
-       static OBJ(bb, Lb, Qb, Sb) {
-         const rb = [];
-         let fb = 1,
-           mb = 1;
-         Lb && (Qb || (Qb = "mat"), rb.push("mtllib " + Qb + ".mtl"));
-         for (let Ab = 0; Ab < bb.length; Ab++) {
+       static DeepCopy(PP, JP, RP, sP) {
+         let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const GP = function(PP) {
+           const JP = [];
+           do {
+             const RP = Object.getOwnPropertyNames(PP);
+             for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
+           } while (PP = Object.getPrototypeOf(PP));
+           return JP
+         }(PP);
+         for (const wP of GP) {
+           if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
+           if (wP.endsWith("Observable")) continue;
+           if (RP && -1 !== RP.indexOf(wP)) continue;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L626-L667` → after: `L732-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L732-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L732-L745) · [Before (L626-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L626-L667)

```diff
-             Fb = Qb.name || `mesh${Ab}}`;
-           rb.push(`o ${Fb}`);
-           let wb = null;
-           if (Sb) {
-             const bb = Qb.computeWorldMatrix(!0);
-             wb = new Yb.Matrix, bb.invertToRef(wb), Qb.bakeTransformIntoVertices(bb)
-           }
-           if (Lb) {
-             const bb = Qb.material;
-             bb && rb.push("usemtl " + bb.id)
-           }
-           const Xb = Qb.geometry;
-           if (!Xb) {
-             Vb.Tools.Warn("No geometry is present on the mesh");
-             continue
-           }
- ... (26 more removed lines; see GitHub link above)
+             IP = typeof GP;
+           if ("function" !== IP) try {
+             if ("object" === IP)
+               if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
+               else if (GP instanceof Array) {
+               if (JP[wP] = [], GP.length > 0)
+                 if ("object" == typeof GP[0])
+                   for (let PP = 0; PP < GP.length; PP++) {
+                     const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
+                   } else JP[wP] = GP.slice(0)
+             } else JP[wP] = fP(GP, JP, SP);
+             else JP[wP] = GP
+           } catch (lP) {
+             AP.e.Warn(lP.message)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L701-L763` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L750-L756) · [Before (L701-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L701-L763)

```diff
-     var Ab = Qb(45270),
-       Fb = Qb(45212),
-       wb = Qb(57256),
-       Xb = Qb(45222),
-       Gb = Qb(43994),
-       Tb = Qb(40647),
-       kb = Qb(40741),
-       ib = Qb(40659);
-     const ab = ib.HighestCommonFactor,
-       lb = {
-         ...ib,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: ab
-       };
- ... (47 more removed lines; see GitHub link above)
+   },
+   41835: (PP, JP, RP) => {
+     function AP() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
+         const JP = 16 * Math.random() | 0;
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
+       }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L765-L16076` → after: `L758-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L758-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L758-L765) · [Before (L765-L16076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L765-L16076)

```diff
-     let cb = (() => {
-       var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
-       let Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb = qb.c,
-         Nb = [],
-         sb = [],
-         xb = [],
-         zb = [],
-         Pb = [],
-         eb = [],
-         Kb = [],
-         pb = [],
-         Mb = [],
-         ob = [],
-         jb = [],
-         Ib = [],
-         Eb = [],
- ... (15296 more removed lines; see GitHub link above)
+     RP.d(JP, {
+       e: () => AP
+     })
+   },
+   42702: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
+     });
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/296.js` (Changed code · before: `L16078-L16197` → after: `L767-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-2eb5f4991fc9d3a0e350a61a1182b63958737b24ccbd03aac1ca13e5cde798f4) · [After (L767-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/296.js#L767-L838) · [Before (L16078-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/296.js#L16078-L16197)

```diff
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = bb, this._to = Lb, this._step = Qb, this._i = bb
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const bb = this._i;
-         return this._i += this._step, bb
-       }
-       reset() {
-         return this._i = this._from, this
-       }
-     }
-     class nr extends Wr {
- ... (104 more removed lines; see GitHub link above)
+       static _CheckLimit(PP, JP) {
+         let RP = AP._LogLimitOutputs[PP];
+         return RP ? RP.current++ : (RP = {
+           limit: JP,
+           current: 1
+         }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
+       }
+       static _GenerateLimitMessage(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const RP = AP._LogLimitOutputs[PP];
+         if (!RP || !AP.MessageLimitReached) return;
+         const fP = this._Levels[JP];
+         RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
+       }
+       static _AddLogEntry(PP) {
+         AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
+ ... (56 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/297.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/297.js` (428 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297];
+ export const ids = [297, 302];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L4-L19)

```diff
-   40647: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Vb
-     });
-     var Yb = Qb(40655);
-     class Vb {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     Vb.Instances = [], Vb.OnEnginesDisposedObservable = new Yb.c, Vb._LastCreatedScene = null, Vb.UseFallbackTexture = !0, Vb.FallbackTexture = ""
-   },
-   40642: (bb, Lb, Qb) => {
+   57891: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L23-L30` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8-L21) · [Before (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L23-L30)

```diff
-     class Yb {
-       static SetMatrixPrecision(bb) {
-         if (Yb.MatrixTrackPrecisionChange = !1, bb && !Yb.MatrixUse64Bits && Yb.MatrixTrackedMatrices)
-           for (let Lb = 0; Lb < Yb.MatrixTrackedMatrices.length; ++Lb) {
-             const bb = Yb.MatrixTrackedMatrices[Lb],
-               Qb = bb._m;
-             bb._m = new Array(16);
-             for (let Lb = 0; Lb < 16; ++Lb) bb._m[Lb] = Qb[Lb]
+     var AP = RP(57818),
+       fP = RP(44543);
+     let sP = !1;
+ 
+     function SP() {
+       sP || (sP = !0, fP.e.prototype._sphericalPolynomialTargetSize = 0, fP.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(fP.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = AP.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = PP, this._texture._sphericalPolynomialComputed = !0
+             }))), null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L32-L33` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L23-L30) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L32-L33)

```diff
-         Yb.MatrixUse64Bits = bb, Yb.MatrixCurrentType = Yb.MatrixUse64Bits ? Array : Float32Array, Yb.MatrixTrackedMatrices = null
-       }
+           return null
+         },
+         set: function(PP) {
+           this._texture && (this._texture._sphericalPolynomial = PP)
+         },
+         enumerable: !0,
+         configurable: !0
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L37` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L33) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L37)

```diff
-   40665: (bb, Lb, Qb) => {
+   41084: (PP, JP, RP) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L39-L44` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L35-L36) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L39-L44)

```diff
-       b: () => rb,
-       d: () => mb,
-       f: () => fb,
-       h: () => Yb,
-       j: () => Hb,
-       m: () => Sb
+       Color3: () => AP.c,
+       c: () => AP.g
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L46-L164` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L38-L39) · [Before (L46-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L46-L164)

```diff
-     class Yb {}
- 
-     function Vb(bb) {
-       bb.updateFlag = Yb._UpdateFlagSeed++
-     }
- 
-     function Hb(bb, Lb, Qb) {
-       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const Vb = bb.hrb(),
-         Hb = Lb.hrb(),
-         Sb = Vb[0],
-         rb = Vb[1],
-         fb = Vb[2],
-         mb = Vb[3],
-         Ab = Vb[4],
-         Fb = Vb[5],
- ... (103 more removed lines; see GitHub link above)
+     var AP = RP(41088);
+     (0, AP.h)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L166` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L41) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L166)

```diff
-   40628: (bb, Lb, Qb) => {
+   41681: (PP, JP, RP) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L168-L174` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L43) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L168-L174)

```diff
-       c: () => Tb,
-       d: () => Gb,
-       g: () => Nb,
-       h: () => ib,
-       i: () => Fb,
-       l: () => wb,
-       m: () => Xb
+       d: () => fP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L176-L183` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L45) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L176-L183)

```diff
-     var Yb = Qb(40630),
-       Vb = Qb(40638),
-       Hb = Qb(40642),
-       Sb = Qb(40647),
-       rb = Qb(40659),
-       fb = Qb(40665),
-       mb = Qb(40674);
-     const Ab = bb => parseInt(bb.toString().replace(/\W/g, ""));
+     var AP = RP(41688);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L185-L448` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L47-L50) · [Before (L185-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L185-L448)

```diff
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = bb, this.y = Lb
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
-       }
-       getClassName() {
-         return "Vector2"
-       }
-       getHashCode() {
-         let bb = Ab(this.x);
-         return bb = 397 * bb ^ Ab(this.y), bb
-       }
-       toArray(bb) {
- ... (248 more removed lines; see GitHub link above)
+       static GetPlanes(PP) {
+         const JP = [];
+         for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
+         return fP.GetPlanesToRef(PP, JP), JP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L450-L451` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L52-L54) · [Before (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L450-L451)

```diff
-       static Transform(bb, Lb) {
-         return Fb.TransformToRef(bb, Lb, new Fb)
+       static GetNearPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L453-L457` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L56-L58) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L453-L457)

```diff
-       static TransformToRef(bb, Lb, Qb) {
-         const Yb = Lb.m,
-           Vb = bb.x * Yb[0] + bb.y * Yb[4] + Yb[12],
-           Hb = bb.x * Yb[1] + bb.y * Yb[5] + Yb[13];
-         return Qb.x = Vb, Qb.y = Hb, Qb
+       static GetFarPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L459-L464` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L60-L62) · [Before (L459-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L459-L464)

```diff
-       static PointInTriangle(bb, Lb, Qb, Yb) {
-         const Vb = .5 * (-Qb.y * Yb.x + Lb.y * (-Qb.x + Yb.x) + Lb.x * (Qb.y - Yb.y) + Qb.x * Yb.y),
-           Hb = Vb < 0 ? -1 : 1,
-           Sb = (Lb.y * Yb.x - Lb.x * Yb.y + (Yb.y - Lb.y) * bb.x + (Lb.x - Yb.x) * bb.y) * Hb,
-           rb = (Lb.x * Qb.y - Lb.y * Qb.x + (Lb.y - Qb.y) * bb.x + (Qb.x - Lb.x) * bb.y) * Hb;
-         return Sb > 0 && rb > 0 && Sb + rb < 2 * Vb * Hb
+       static GetLeftPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L466-L467` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L64-L66) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L466-L467)

```diff
-       static Distance(bb, Lb) {
-         return Math.sqrt(Fb.DistanceSquared(bb, Lb))
+       static GetRightPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L469-L472` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L68-L70) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L469-L472)

```diff
-       static DistanceSquared(bb, Lb) {
-         const Qb = bb.x - Lb.x,
-           Yb = bb.y - Lb.y;
-         return Qb * Qb + Yb * Yb
+       static GetTopPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L474-L475` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L72-L74) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L474-L475)

```diff
-       static Center(bb, Lb) {
-         return Fb.CenterToRef(bb, Lb, new Fb)
+       static GetBottomPlaneToRef(PP, JP) {
+         const RP = PP.m;
+         JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L477-L478` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L76-L77) · [Before (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L477-L478)

```diff
-       static CenterToRef(bb, Lb, Qb) {
-         return Qb.vYb((bb.x + Lb.x) / 2, (bb.y + Lb.y) / 2)
+       static GetPlanesToRef(PP, JP) {
+         fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L480-L486` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L79-L82) · [Before (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L480-L486)

```diff
-       static DistanceOfPointFromSegment(bb, Lb, Qb) {
-         const Yb = Fb.DistanceSquared(Lb, Qb);
-         if (0 === Yb) return Fb.Distance(bb, Lb);
-         const Vb = Qb.subtract(Lb),
-           Hb = Math.max(0, Math.min(1, Fb.Dot(bb.subtract(Lb), Vb) / Yb)),
-           Sb = Lb.add(Vb.multiplyByFloats(Hb, Hb));
-         return Fb.Distance(bb, Sb)
+       static IsPointInFrustum(PP, JP) {
+         for (let RP = 0; RP < 6; RP++)
+           if (JP[RP].dotCoordinate(PP) < 0) return !1;
+         return !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L489` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L85-L90) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L489)

```diff
-     Fb._V8PerformanceHack = new Fb(.5, .5), Fb._ZeroReadOnly = Fb.Zero();
+   },
+   41688: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40968);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L491-L495` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L92-L93) · [Before (L491-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L491-L495)

```diff
-       get x() {
-         return this._x
-       }
-       set x(bb) {
-         this._x = bb, this._isDirty = !0
+       constructor(PP, JP, RP, fP) {
+         this.normal = new AP.s(PP, JP, RP), this.d = fP
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L497-L498` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L95-L96) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L497-L498)

```diff
-       get y() {
-         return this._y
+       sGP() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L500-L516` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L98-L99) · [Before (L500-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L500-L516)

```diff
-       set y(bb) {
-         this._y = bb, this._isDirty = !0
-       }
-       get z() {
-         return this._z
-       }
-       set z(bb) {
-         this._z = bb, this._isDirty = !0
-       }
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb
-       }
-       toString() {
- ... (1 more removed lines; see GitHub link above)
+       clone() {
+         return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L519` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L102) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L519)

```diff
-         return "jG"
+         return "Plane"
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L522-L540` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L105-L106) · [Before (L522-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L522-L540)

```diff
-         let bb = Ab(this._x);
-         return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb
-       }
-       hrb() {
-         return [this._x, this._y, this._z]
-       }
-       toArray(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, this
-       }
-       HF(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return wb.FromArrayToRef(bb, Lb, this), this
-       }
-       toQuaternion() {
-         return Gb.RotationYawPitchRoll(this._y, this._x, this._z)
- ... (3 more removed lines; see GitHub link above)
+         let PP = this.normal.getHashCode();
+         return PP = 397 * PP ^ this.d, PP
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L542-L555` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L108-L111) · [Before (L542-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L542-L555)

```diff
-       addInPlaceFromFloats(bb, Lb, Qb) {
-         return this._x += bb, this._y += Lb, this._z += Qb, this._isDirty = !0, this
-       }
-       add(bb) {
-         return new wb(this._x + bb._x, this._y + bb._y, this._z + bb._z)
-       }
-       addToRef(bb, Lb) {
-         return Lb._x = this._x + bb._x, Lb._y = this._y + bb._y, Lb._z = this._z + bb._z, Lb._isDirty = !0, Lb
-       }
-       EAb(bb) {
-         return this._x -= bb._x, this._y -= bb._y, this._z -= bb._z, this._isDirty = !0, this
-       }
-       subtract(bb) {
-         return new wb(this._x - bb._x, this._y - bb._y, this._z - bb._z)
+       normalize() {
+         const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let JP = 0;
+         return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L557-L558` → after: `L113-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L113-L125) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L557-L558)

```diff
-       subtractToRef(bb, Lb) {
-         return this.subtractFromFloatsToRef(bb._x, bb._y, bb._z, Lb)
+       transform(PP) {
+         const JP = fP._TmpMatrix;
+         PP.invertToRef(JP);
+         const RP = JP.m,
+           AP = this.normal.x,
+           sP = this.normal.y,
+           SP = this.normal.z,
+           GP = this.d,
+           lP = AP * RP[0] + sP * RP[1] + SP * RP[2] + GP * RP[3],
+           wP = AP * RP[4] + sP * RP[5] + SP * RP[6] + GP * RP[7],
+           IP = AP * RP[8] + sP * RP[9] + SP * RP[10] + GP * RP[11],
+           gP = AP * RP[12] + sP * RP[13] + SP * RP[14] + GP * RP[15];
+         return new fP(lP, wP, IP, gP)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L560-L561` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L127-L128) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L560-L561)

```diff
-       subtractFromFloats(bb, Lb, Qb) {
-         return new wb(this._x - bb, this._y - Lb, this._z - Qb)
+       dotCoordinate(PP) {
+         return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L563-L564` → after: `L130-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L130-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L130-L142) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L563-L564)

```diff
-       subtractFromFloatsToRef(bb, Lb, Qb, Yb) {
-         return Yb._x = this._x - bb, Yb._y = this._y - Lb, Yb._z = this._z - Qb, Yb._isDirty = !0, Yb
+       copyFromPoints(PP, JP, RP) {
+         const AP = JP.x - PP.x,
+           fP = JP.y - PP.y,
+           sP = JP.z - PP.z,
+           SP = RP.x - PP.x,
+           GP = RP.y - PP.y,
+           lP = RP.z - PP.z,
+           wP = fP * lP - sP * GP,
+           IP = sP * SP - AP * lP,
+           gP = AP * GP - fP * SP,
+           jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
+         let vP;
+         return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L566-L567` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L144-L145) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L566-L567)

```diff
-       dT() {
-         return new wb(-this._x, -this._y, -this._z)
+       isFrontFacingTo(PP, JP) {
+         return AP.s.Dot(this.normal, PP) <= JP
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L569-L570` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L147-L148) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L569-L570)

```diff
-       negateInPlace() {
-         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
+       signedDistanceTo(PP) {
+         return AP.s.Dot(PP, this.normal) + this.d
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L572-L573` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L150-L151) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L572-L573)

```diff
-       negateToRef(bb) {
-         return bb._x = -1 * this._x, bb._y = -1 * this._y, bb._z = -1 * this._z, bb._isDirty = !0, bb
+       static FromArray(PP) {
+         return new fP(PP[0], PP[1], PP[2], PP[3])
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L575-L576` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L153-L155) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L575-L576)

```diff
-       scaleInPlace(bb) {
-         return this._x *= bb, this._y *= bb, this._z *= bb, this._isDirty = !0, this
+       static FromPoints(PP, JP, RP) {
+         const AP = new fP(0, 0, 0, 0);
+         return AP.copyFromPoints(PP, JP, RP), AP
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L578-L579` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L157-L159) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L578-L579)

```diff
-       scale(bb) {
-         return new wb(this._x * bb, this._y * bb, this._z * bb)
+       static FromPositionAndNormal(PP, JP) {
+         const RP = new fP(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(PP, JP, RP)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L581-L582` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L161-L162) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L581-L582)

```diff
-       scaleToRef(bb, Lb) {
-         return Lb._x = this._x * bb, Lb._y = this._y * bb, Lb._z = this._z * bb, Lb._isDirty = !0, Lb
+       static FromPositionAndNormalToRef(PP, JP, RP) {
+         return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L584-L592` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L164-L166) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L584-L592)

```diff
-       getNormalToRef(bb) {
-         const Lb = this.length();
-         let Qb = Math.acos(this._y / Lb);
-         const Yb = Math.atan2(this._z, this._x);
-         Qb > Math.PI / 2 ? Qb -= Math.PI / 2 : Qb += Math.PI / 2;
-         const Vb = Lb * Math.sin(Qb) * Math.cos(Yb),
-           Hb = Lb * Math.cos(Qb),
-           Sb = Lb * Math.sin(Qb) * Math.sin(Yb);
-         return bb.set(Vb, Hb, Sb), bb
+       static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
+         const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
+         return AP.s.Dot(RP, JP) + fP
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L594-L605` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L168-L190) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L594-L605)

```diff
-       applyRotationQuaternionToRef(bb, Lb) {
-         const Qb = this._x,
-           Yb = this._y,
-           Vb = this._z,
-           Hb = bb._x,
-           Sb = bb._y,
-           rb = bb._z,
-           fb = bb._w,
-           mb = 2 * (Sb * Vb - rb * Yb),
-           Ab = 2 * (rb * Qb - Hb * Vb),
-           Fb = 2 * (Hb * Yb - Sb * Qb);
-         return Lb._x = Qb + fb * mb + Sb * Fb - rb * Ab, Lb._y = Yb + fb * Ab + rb * mb - Hb * Fb, Lb._z = Vb + fb * Fb + Hb * Ab - Sb * mb, Lb._isDirty = !0, Lb
+     }
+     fP._TmpMatrix = AP.d.Identity()
+   },
+   40965: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       Matrix: () => AP.d,
+       Quaternion: () => AP.g,
+       RegisterMathVector: () => AP.j,
+       TmpVectors: () => AP.m,
+       Vector2: () => AP.o,
+       Cy: () => AP.s,
+       Vector4: () => AP.v
+     });
+     var AP = RP(40968);
+     (0, AP.j)()
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L607-L608` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L192-L193) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L607-L608)

```diff
-       applyRotationQuaternionInPlace(bb) {
-         return this.applyRotationQuaternionToRef(bb, this)
+       toGlobal(PP, JP) {
+         return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L610-L611` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L195-L196) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L610-L611)

```diff
-       applyRotationQuaternion(bb) {
-         return this.applyRotationQuaternionToRef(bb, new wb)
+       toGlobalToRef(PP, JP, RP) {
+         return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L613-L614` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L198-L199) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L613-L614)

```diff
-       scaleAndAddToRef(bb, Lb) {
-         return Lb._x += this._x * bb, Lb._y += this._y * bb, Lb._z += this._z * bb, Lb._isDirty = !0, Lb
+       clone() {
+         return new AP(this.x, this.y, this.width, this.height)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L616-L617` → after: `L201-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L201-L214) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L616-L617)

```diff
-       projectOnPlane(bb, Lb) {
-         return this.projectOnPlaneToRef(bb, Lb, new wb)
+     }
+   },
+   57818: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => wP
+     });
+     var AP = RP(40968),
+       fP = RP(41003),
+       sP = RP(44538),
+       SP = RP(40976),
+       GP = RP(41088);
+     class lP {
+       constructor(PP, JP, RP, AP) {
+         this.name = PP, this.worldAxisForNormal = JP, this.worldAxisForFileX = RP, this.worldAxisForFileY = AP
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L619-L629` → after: `L216-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L216-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L216-L284) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L619-L629)

```diff
-       projectOnPlaneToRef(bb, Lb, Qb) {
-         const Yb = bb.normal,
-           Vb = bb.d,
-           Hb = kb.jG[0];
-         this.subtractToRef(Lb, Hb), Hb.normalize();
-         const Sb = wb.Dot(Hb, Yb);
-         if (Math.abs(Sb) < 1e-10) Qb.sYb(1 / 0);
-         else {
-           const bb = -(wb.Dot(Lb, Yb) + Vb) / Sb,
-             rb = Hb.scaleInPlace(bb);
-           Lb.addToRef(rb, Qb)
+     }
+     class wP {
+       static _NearestPow2Floor(PP) {
+         return PP <= 1 ? 1 : 1 << Math.floor(Math.log2(PP))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(PP) {
+         if (!PP.isCube) return null;
+         PP.YM()?.Ky().flushFramebuffer();
+         const JP = PP.getSize().width,
+           RP = PP._sphericalPolynomialTargetSize,
+           AP = RP > 0 ? this._NearestPow2Floor(RP) : 0,
+           fP = !PP.noMipmap && !0 === PP._texture?.generateMipMaps,
+           sP = AP > 0 && AP < JP && fP,
+           SP = sP ? Math.max(0, Math.round(Math.log2(JP / AP))) : 0,
+           GP = sP ? Math.max(1, Math.floor(JP / Math.pow(2, SP))) : JP,
+           lP = PP.readPixels(0, SP, void 0, !1),
+ ... (53 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L633-L653` → after: `L291-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L291-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L291-L341) · [Before (L633-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L633-L653)

```diff
-       equals(bb) {
-         return bb && this._x === bb._x && this._y === bb._y && this._z === bb._z
-       }
-       equalsWithEpsilon(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
-         return bb && (0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb)
-       }
-       wFb(bb, Lb, Qb) {
-         return this._x === bb && this._y === Lb && this._z === Qb
-       }
-       multiplyInPlace(bb) {
-         return this._x *= bb._x, this._y *= bb._y, this._z *= bb._z, this._isDirty = !0, this
-       }
-       multiply(bb) {
-         return this.multiplyByFloats(bb._x, bb._y, bb._z)
-       }
- ... (5 more removed lines; see GitHub link above)
+       static ConvertCubeMapToSphericalPolynomial(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const RP = JP > 0 ? this._NearestPow2Floor(JP) : 0;
+         if (RP > 0 && PP.size > RP) {
+           const JP = 5 === PP.format ? 4 : 3,
+             AP = ["right", "left", "up", "down", "front", "back"],
+             fP = {};
+           for (const sP of AP) fP[sP] = this._DownsampleFace(PP[sP], PP.size, RP, JP);
+           PP = {
+             ...PP,
+             ...fP,
+             size: RP
+           }
+         }
+         const AP = new sP.b;
+         let lP = 0;
+ ... (35 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L655-L656` → after: `L343-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L343-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L343-L402) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L655-L656)

```diff
-       divide(bb) {
-         return new wb(this._x / bb._x, this._y / bb._y, this._z / bb._z)
+     }
+     wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), ne … [truncated]
+   },
+   57690: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => AP.h,
+       d: () => AP.q
+     });
+     var AP = RP(44591);
+     (0, AP.v)()
+   },
+   41835: (PP, JP, RP) => {
+     function AP() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
+         const JP = 16 * Math.random() | 0;
+         return ("x" === PP ? JP : 3 & JP | 8).toString(16)
+ ... (44 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L658-L659` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L404-L406) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L658-L659)

```diff
-       divideToRef(bb, Lb) {
-         return Lb._x = this._x / bb._x, Lb._y = this._y / bb._y, Lb._z = this._z / bb._z, Lb._isDirty = !0, Lb
+       static async EncodeTextureToRGBD(PP, JP) {
+         let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         return JP.Ky().isWebGPU ? await RP.e(705).then((() => RP(68389))) : await RP.e(687).then((() => RP(68383))), await (0, fP.d)("rgbdEncode", PP, JP, AP, 1, 5)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L661-L662` → after: `L408-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L408-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L408-L443) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L661-L662)

```diff
-       divideInPlace(bb) {
-         return this._x = this._x / bb._x, this._y = this._y / bb._y, this._z = this._z / bb._z, this._isDirty = !0, this
+     }
+   },
+   68222: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       AsyncLoop: () => AP.c,
+       RegisterTools: () => AP.d,
+       Tools: () => AP.e,
+       className: () => AP.g
+     });
+     var AP = RP(44651);
+     (0, AP.d)()
+   },
+   57909: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => fP
+     });
+ ... (20 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L664-L665` → after: `L445-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L445-L451) · [Before (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L664-L665)

```diff
-       minimizeInPlace(bb) {
-         return this.minimizeInPlaceFromFloats(bb._x, bb._y, bb._z)
+       _execute(PP, JP) {
+         PP.idle = !1, PP.workerPromise.then((RP => {
+           JP(RP, (() => {
+             const JP = this._pendingActions.shift();
+             JP ? this._execute(PP, JP) : PP.idle = !0
+           }))
+         }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L667-L668` → after: `L453-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L453-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L453-L479) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L667-L668)

```diff
-       maximizeInPlace(bb) {
-         return this.maximizeInPlaceFromFloats(bb._x, bb._y, bb._z)
+     }
+     class fP extends AP {
+       constructor(PP, JP) {
+         let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.DefaultOptions;
+         super([]), this._maxWorkers = PP, this._createWorkerAsync = JP, this._options = RP
+       }
+       push(PP) {
+         if (!this._executeOnIdleWorker(PP))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const JP = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(JP), this._execute(JP, PP)
+           } else this._pendingActions.push(PP)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L670-L671` → after: `L481-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L481-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L481-L671) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L670-L671)

```diff
-       minimizeInPlaceFromFloats(bb, Lb, Qb) {
-         return bb < this._x && (this.x = bb), Lb < this._y && (this.y = Lb), Qb < this._z && (this.z = Qb), this
+     }
+     fP.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     }
+   },
+   68253: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       AbstractThreeMfSerializer: () => bG,
+       BVHExporter: () => mS,
+       ContentTypeFileName: () => xG,
+       DefaultXmlSerializerFormatOptions: () => CS,
+       DefaultXmlSerializerNumberOptions: () => QS,
+       EXT_lights_area: () => pf,
+       EXT_mesh_gpu_instancing: () => kA,
+       EXT_texture_avif: () => lS,
+       EXT_texture_webp: () => fS,
+ ... (175 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L673-L674` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L673-L679) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L673-L674)

```diff
-       maximizeInPlaceFromFloats(bb, Lb, Qb) {
-         return bb > this._x && (this.x = bb), Lb > this._y && (this.y = Lb), Qb > this._z && (this.z = Qb), this
+       static MTL(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const RP = [],
+           AP = PP.material;
+         RP.push("newmtl " + JP), RP.push("  Ns " + AP.specularPower.toFixed(4)), RP.push("  Ni 1.5000"), RP.push("  d " + AP.alpha.toFixed(4)), RP.push("  Tr 0.0000"), RP.push("  Tf 1.0000 1.0000 1.0000"), RP.push("  illum 2"), RP.push("  Ka " + AP.ambientColor.r.toFixed(4) + " " … [truncated]
+         AP.ambientTexture && RP.push("  map_Ka " + AP.ambientTexture.name), AP.diffuseTexture && RP.push("  map_Kd " + AP.diffuseTexture.name), AP.specularTexture && RP.push("  map_Ks " + AP.specularTexture.name), AP.bumpTexture && RP.push("  map_bump -imfchan z " + AP.bumpTextur … [truncated]
+         return RP.join("\n")
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L676-L681` → after: `L681-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L681-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L681-L698) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L676-L681)

```diff
-       isNonUniformWithinEpsilon(bb) {
-         const Lb = Math.abs(this._x),
-           Qb = Math.abs(this._y);
-         if (!(0, rb.WithinEpsilon)(Lb, Qb, bb)) return !0;
-         const Yb = Math.abs(this._z);
-         return !(0, rb.WithinEpsilon)(Lb, Yb, bb) || !(0, rb.WithinEpsilon)(Qb, Yb, bb)
+     }
+     var GP = 0,
+       lP = RP(57690);
+     class wP {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const PP in this.files) {
+           const JP = this.files[PP],
+             RP = new Blob([JP], {
+               type: (0, lP.b)(PP)
+             });
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L683-L686` → after: `L700-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L700-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L700-L762) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L683-L686)

```diff
-       get isNonUniform() {
-         const bb = Math.abs(this._x);
-         if (bb !== Math.abs(this._y)) return !0;
-         return bb !== Math.abs(this._z)
+     }
+     var IP = RP(45675),
+       gP = RP(45623),
+       jP = RP(57682),
+       vP = RP(45641),
+       yP = RP(44379),
+       zP = RP(40988),
+       pP = RP(41084),
+       xP = RP(41003);
+     const LP = xP.HighestCommonFactor,
+       HP = {
+         ...xP,
+         TwoPi: 2 * Math.PI,
+         Sign: Math.sign,
+         Log2: Math.log2,
+         HCF: LP
+ ... (47 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L688-L689` → after: `L764-L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L764-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L764-L7016) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L688-L689)

```diff
-       floorToRef(bb) {
-         return bb._x = Math.floor(this._x), bb._y = Math.floor(this._y), bb._z = Math.floor(this._z), bb._isDirty = !0, bb
+     }
+     let BP = (() => {
+       var PP, JP, RP, AP, fP, sP, SP, GP, lP, wP;
+       let IP, gP, jP, vP, yP, zP, pP, xP, LP, HP = dP.b,
+         ZP = [],
+         nP = [],
+         DP = [],
+         TP = [],
+         hP = [],
+         iP = [],
+         WP = [],
+         mP = [],
+         OP = [],
+         rP = [],
+         XP = [],
+         oP = [],
+ ... (6237 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L691-L692` → after: `L7018-L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7018-L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7018-L7046) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L691-L692)

```diff
-       floor() {
-         return new wb(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
+       wP.forEach((PP => {
+         lP.push(`USE_TEXTURE${PP}`)
+       }));
+       const IP = {
+           type: 2,
+           format: 5,
+           samplingMode: 1,
+           generateDepthBuffer: !1,
+           generateMipMaps: !1,
+           shaderLanguage: AP.Ky().isWebGPU ? 1 : 0,
+           extraInitializationsAsync: async () => {
+             AP.Ky().isWebGPU ? await Promise.all([RP.e(749).then((() => RP(68821)))]) : await Promise.all([RP.e(750).then((() => RP(68827)))])
+           },
+           skipSceneRegistration: !0
+         },
+         gP = new AR(PP, GP, "textureMerger", AP, IP);
+ ... (13 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L694-L695` → after: `L7048-L7062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7048-L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7048-L7062) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L694-L695)

```diff
-       fractToRef(bb) {
-         return bb._x = this._x - Math.floor(this._x), bb._y = this._y - Math.floor(this._y), bb._z = this._z - Math.floor(this._z), bb._isDirty = !0, bb
+       return await new Promise(((PP, JP) => {
+         gP.executeWhenReady((() => {
+           try {
+             gP.render(), PP(gP)
+           } catch (RP) {
+             JP(RP instanceof Error ? RP : new Error(String(RP)))
+           }
+         }))
+       }))
+     }
+ 
+     function GR(PP, JP) {
+       return {
+         texture: PP,
+         sourceChannel: JP
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L697-L698` → after: `L7064-L7068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7064-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7064-L7068) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L697-L698)

```diff
-       fract() {
-         return new wb(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
+     }
+ 
+     function lR(PP) {
+       return {
+         value: PP
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L700-L701` → after: `L7070-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7070-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7070-L7077) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L700-L701)

```diff
-       length() {
-         return Math.sqrt(this.lengthSquared())
+     }
+ 
+     function wR(PP, JP, RP, AP) {
+       return {
+         red: PP,
+         green: JP,
+         blue: RP,
+         alpha: AP
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L703-L704` → after: `L7079-L7087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7079-L7087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7079-L7087) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L703-L704)

```diff
-       lengthSquared() {
-         return this._x * this._x + this._y * this._y + this._z * this._z
+     }
+     var IR = RP(44381),
+       gR = RP(44479),
+       jR = RP(40984),
+       vR = RP(44533),
+       yR = RP(44471);
+     class zR {
+       constructor() {
+         this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L706-L707` → after: `L7089-L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7089-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7089-L7092) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L706-L707)

```diff
-       get hasAZeroComponent() {
-         return this._x * this._y * this._z === 0
+     }
+     class pR extends IR.c {
+       isDeterministicLockStep() {
+         return this._options.deterministicLockstep
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L709-L710` → after: `L7094-L7095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7094-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7094-L7095) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L709-L710)

```diff
-       normalize() {
-         return this.normalizeFromLength(this.length())
+       getLockstepMaxSteps() {
+         return this._options.lockstepMaxSteps
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L712-L715` → after: `L7097-L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7097-L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7097-L7098) · [Before (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L712-L715)

```diff
-       reorderInPlace(bb) {
-         if ("xyz" === (bb = bb.toLowerCase())) return this;
-         const Lb = kb.jG[0].qD(this);
-         return this.x = Lb[bb[0]], this.y = Lb[bb[1]], this.z = Lb[bb[2]], this
+       getHardwareScalingLevel() {
+         return 1
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L717-L718` → after: `L7100-L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7100-L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7100-L7101) · [Before (L717-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L717-L718)

```diff
-       rotateByQuaternionToRef(bb, Lb) {
-         return bb.toRotationMatrix(kb.Matrix[0]), wb.TransformCoordinatesToRef(this, kb.Matrix[0], Lb), Lb
+       get supportsUniformBuffers() {
+         return !!this._options?.enableMultiview || this.Zz > 1 && !this.disableUniformBuffers
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L720-L721` → after: `L7103-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7103-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7103-L7227) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L720-L721)

```diff
-       rotateByQuaternionAroundPointToRef(bb, Lb, Qb) {
-         return this.subtractToRef(Lb, kb.jG[0]), kb.jG[0].rotateByQuaternionToRef(bb, kb.jG[0]), Lb.addToRef(kb.jG[0], Qb), Qb
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new zR;
+         super(null), void 0 === PP.deterministicLockstep && (PP.deterministicLockstep = !1), void 0 !== PP.timeStep && (this._timeStep = PP.timeStep), void 0 === PP.lockstepMaxSteps && (PP.lockstepMaxSteps = 4), this._options = PP, jR.e.SetMatrixPrecision(!!PP.useHighPrecisionMat … [truncated]
+           maxTexturesImageUnits: 16,
+           maxVertexTextureImageUnits: 16,
+           maxCombinedTexturesImageUnits: 32,
+           maxTextureSize: 512,
+           maxCubemapTextureSize: 512,
+           maxDrawBuffers: 0,
+           maxRenderTextureSize: 512,
+           maxVertexAttribs: 16,
+           maxVaryingVectors: 16,
+           maxFragmentUniformVectors: 16,
+           maxVertexUniformVectors: 16,
+           shaderFloatPrecision: 10,
+           standardDerivatives: !1,
+ ... (109 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L723-L724` → after: `L7229-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7229-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7229-L7230) · [Before (L723-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L723-L724)

```diff
-       cross(bb) {
-         return wb.CrossToRef(this, bb, new wb)
+       getUniforms(PP, JP) {
+         return []
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L726-L727` → after: `L7232-L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7232-L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7232-L7233) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L726-L727)

```diff
-       normalizeFromLength(bb) {
-         return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
+       getAttributes(PP, JP) {
+         return []
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L729-L730` → after: `L7235-L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7235-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7235-L7236) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L729-L730)

```diff
-       normalizeToNew() {
-         return this.normalizeToRef(new wb)
+       bindSamplers(PP) {
+         this._currentEffect = null
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L732-L734` → after: `L7238-L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7238-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7238-L7239) · [Before (L732-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L732-L734)

```diff
-       normalizeToRef(bb) {
-         const Lb = this.length();
-         return 0 === Lb || 1 === Lb ? (bb._x = this._x, bb._y = this._y, bb._z = this._z, bb._isDirty = !0, bb) : this.scaleToRef(1 / Lb, bb)
+       enableEffect(PP) {
+         PP = null !== PP && (0, yR.d)(PP) ? PP.effect : PP, this._currentEffect = PP, PP && (PP.onBind && PP.onBind(PP), PP._onBindObservable && PP._onBindObservable.notifyObservers(PP))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L736-L801` → after: `L7241-L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7241-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7241-L7244) · [Before (L736-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L736-L801)

```diff
-       clone() {
-         return new wb(this._x, this._y, this._z)
-       }
-       qD(bb) {
-         return this.vYb(bb._x, bb._y, bb._z)
-       }
-       vYb(bb, Lb, Qb) {
-         return this._x = bb, this._y = Lb, this._z = Qb, this._isDirty = !0, this
-       }
-       set(bb, Lb, Qb) {
-         return this.vYb(bb, Lb, Qb)
-       }
-       sYb(bb) {
-         return this._x = this._y = this._z = bb, this._isDirty = !0, this
-       }
-       static GetClipFactor(bb, Lb, Qb, Yb) {
- ... (50 more removed lines; see GitHub link above)
+       setStateCullFaceType(PP, JP) {}
+       setState(PP) {}
+       setIntArray(PP, JP) {
+         return !0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L803-L804` → after: `L7246-L7247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7246-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7246-L7247) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L803-L804)

```diff
-       static SmoothToRef(bb, Lb, Qb, Yb, Vb) {
-         return wb.SlerpToRef(bb, Lb, 0 === Yb ? 1 : Qb / Yb, Vb), Vb
+       setIntArray2(PP, JP) {
+         return !0
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L806-L808` → after: `L7249-L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7249-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7249-L7250) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L806-L808)

```diff
-       static FromArray(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return new wb(bb[Lb], bb[Lb + 1], bb[Lb + 2])
+       setIntArray3(PP, JP) {
+         return !0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L810-L811` → after: `L7252-L7253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7252-L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7252-L7253) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L810-L811)

```diff
-       static FromFloatArray(bb, Lb) {
-         return wb.FromArray(bb, Lb)
+       setIntArray4(PP, JP) {
+         return !0
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L813-L814` → after: `L7255-L7256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7255-L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7255-L7256) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L813-L814)

```diff
-       static FromArrayToRef(bb, Lb, Qb) {
-         return Qb._x = bb[Lb], Qb._y = bb[Lb + 1], Qb._z = bb[Lb + 2], Qb._isDirty = !0, Qb
+       setFloatArray(PP, JP) {
+         return !0
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L816-L817` → after: `L7258-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7258-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7258-L7259) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L816-L817)

```diff
-       static FromFloatArrayToRef(bb, Lb, Qb) {
-         return wb.FromArrayToRef(bb, Lb, Qb)
+       setFloatArray2(PP, JP) {
+         return !0
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L819-L820` → after: `L7261-L7262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7261-L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7261-L7262) · [Before (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L819-L820)

```diff
-       static FromFloatsToRef(bb, Lb, Qb, Yb) {
-         return Yb.vYb(bb, Lb, Qb), Yb
+       setFloatArray3(PP, JP) {
+         return !0
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L822-L823` → after: `L7264-L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7264-L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7264-L7268) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L822-L823)

```diff
-       static Zero() {
-         return new wb(0, 0, 0)
+       setFloatArray4(PP, JP) {
+         return !0
+       }
+       setArray(PP, JP) {
+         return !0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L825-L826` → after: `L7270-L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7270-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7270-L7271) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L825-L826)

```diff
-       static One() {
-         return new wb(1, 1, 1)
+       setArray2(PP, JP) {
+         return !0
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L828-L829` → after: `L7273-L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7273-L7274) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L828-L829)

```diff
-       static Up() {
-         return new wb(0, 1, 0)
+       setArray3(PP, JP) {
+         return !0
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L831-L832` → after: `L7276-L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7276-L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7276-L7277) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L831-L832)

```diff
-       static get UpReadOnly() {
-         return wb._UpReadOnly
+       setArray4(PP, JP) {
+         return !0
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L834-L835` → after: `L7279-L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7279-L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7279-L7280) · [Before (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L834-L835)

```diff
-       static get DownReadOnly() {
-         return wb._DownReadOnly
+       setMatrices(PP, JP) {
+         return !0
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L837-L838` → after: `L7282-L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7282-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7282-L7283) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L837-L838)

```diff
-       static get RightReadOnly() {
-         return wb._RightReadOnly
+       setMatrix3x3(PP, JP) {
+         return !0
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L840-L841` → after: `L7285-L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7285-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7285-L7286) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L840-L841)

```diff
-       static get LeftReadOnly() {
-         return wb._LeftReadOnly
+       setMatrix2x2(PP, JP) {
+         return !0
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L843-L844` → after: `L7288-L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7288-L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7288-L7289) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L843-L844)

```diff
-       static get LeftHandedForwardReadOnly() {
-         return wb._LeftHandedForwardReadOnly
+       setFloat(PP, JP) {
+         return !0
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L846-L847` → after: `L7291-L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7291-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7291-L7292) · [Before (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L846-L847)

```diff
-       static get RightHandedForwardReadOnly() {
-         return wb._RightHandedForwardReadOnly
+       setFloat2(PP, JP, RP) {
+         return !0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L849-L850` → after: `L7294-L7295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7294-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7294-L7295) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L849-L850)

```diff
-       static get LeftHandedBackwardReadOnly() {
-         return wb._LeftHandedBackwardReadOnly
+       setFloat3(PP, JP, RP, AP) {
+         return !0
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L852-L853` → after: `L7297-L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7297-L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7297-L7298) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L852-L853)

```diff
-       static get RightHandedBackwardReadOnly() {
-         return wb._RightHandedBackwardReadOnly
+       setBool(PP, JP) {
+         return !0
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L855-L856` → after: `L7300-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7300-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7300-L7301) · [Before (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L855-L856)

```diff
-       static get ZeroReadOnly() {
-         return wb._ZeroReadOnly
+       setFloat4(PP, JP, RP, AP, fP) {
+         return !0
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L858-L859` → after: `L7303-L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7303-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7303-L7385) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L858-L859)

```diff
-       static get OneReadOnly() {
-         return wb._OneReadOnly
+       setAlphaMode(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this._alphaMode[RP] !== PP && (this.alphaState.setAlphaBlend(0 !== PP, 0), JP || this.setDepthWrite(0 === PP), this._alphaMode[RP] = PP)
+       }
+       bindBuffers(PP, JP, RP) {}
+       wipeCaches(PP) {
+         this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, PP && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedInd … [truncated]
+       }
+       draw(PP, JP, RP, AP) {}
+       drawElementsType(PP, JP, RP, AP) {}
+       drawArraysType(PP, JP, RP, AP) {}
+       _createTexture() {
+         return {}
+       }
+       _releaseTexture(PP) {}
+ ... (67 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L861-L862` → after: `L7387-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7387-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7387-L7388) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L861-L862)

```diff
-       static Down() {
-         return new wb(0, -1, 0)
+       bindFramebuffer(PP, JP, RP, AP, fP) {
+         this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = PP, this._currentFramebuffer = null, this._cachedViewport && !fP && this.setViewport(this._cachedViewport, RP, AP)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L864-L865` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7390-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7390-L7392) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L864-L865)

```diff
-       static Forward() {
-         return new wb(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
+       unBindFramebuffer(PP) {
+         let JP = arguments.length > 2 ? arguments[2] : void 0;
+         this._currentRenderTarget = null, JP && JP(), this._currentFramebuffer = null
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L867-L868` → after: `L7394-L7396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7394-L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7394-L7396) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L867-L868)

```diff
-       static Backward() {
-         return new wb(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
+       createDynamicVertexBuffer(PP) {
+         const JP = new gR.d;
+         return JP.references = 1, JP.capacity = 1, JP
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L870-L871` → after: `L7398-L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7398-L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7398-L7400) · [Before (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L870-L871)

```diff
-       static Right() {
-         return new wb(1, 0, 0)
+       updateDynamicTexture(PP, JP, RP) {}
+       areAllEffectsReady() {
+         return !0
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L873-L874` → after: `L7402-L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7402-L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7402-L7467) · [Before (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L873-L874)

```diff
-       static Left() {
-         return new wb(-1, 0, 0)
+       getError() {
+         return 0
+       }
+       _getUnpackAlignement() {
+         return 1
+       }
+       _unpackFlipY(PP) {}
+       updateDynamicIndexBuffer(PP, JP) {}
+       updateDynamicVertexBuffer(PP, JP, RP, AP) {}
+       _bindTextureDirectly(PP, JP) {
+         return this._boundTexturesCache[this._activeChannel] !== JP && (this._boundTexturesCache[this._activeChannel] = JP, !0)
+       }
+       _bindTexture(PP, JP) {
+         PP < 0 || this._bindTextureDirectly(0, JP)
+       }
+       _deleteBuffer(PP) {}
+ ... (50 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L876-L879` → after: `L7469-L7494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7469-L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7469-L7494) · [Before (L876-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L876-L879)

```diff
-       static Random() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return new wb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
+     }
+ 
+     function hR(PP, JP, RP) {
+       if (JP < HR.r) return 0;
+       const AP = HR.r,
+         fP = PP * RP / (1 - HR.r) + JP - 2 * HR.r,
+         sP = fP * fP - 4 * AP * (HR.r - JP);
+       return HP.Clamp((-fP + Math.sqrt(sP)) / (2 * AP), 0, 1)
+     }
+ 
+     function aR(PP) {
+       const JP = PP.diffuseColor.toLinearSpace(PP.YM().Ky().useExactSrgbConversions).scale(.5),
+         RP = PP.alpha,
+         AP = function(PP) {
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new kP.o(0, 1),
+             RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new kP.o(0, .1),
+ ... (10 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L881-L884` → after: `L7496-L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7496-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7496-L7513) · [Before (L881-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L881-L884)

```diff
-       static RandomToRef() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         return (arguments.length > 2 ? arguments[2] : void 0).vYb((0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb), (0, rb.RandomRange)(bb, Lb))
+     }
+ 
+     function YR(PP, JP) {
+       JP.needAlphaBlending() ? PP.alphaMode = "BLEND" : JP.needAlphaTesting() && (PP.alphaMode = "MASK", PP.alphaCutoff = JP.alphaCutOff)
+     }
+ 
+     function iR(PP, JP, RP) {
+       const AP = new Uint8Array(PP * JP * 4);
+       for (let fP = 0; fP < AP.length; fP += 4) AP[fP] = AP[fP + 1] = AP[fP + 2] = AP[fP + 3] = 255;
+       return DP.b.CreateRGBATexture(AP, PP, JP, RP)
+     }
+ 
+     function WR(PP) {
+       if (PP instanceof Uint8Array) {
+         const JP = PP.length,
+           RP = new Float32Array(PP.length);
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L886-L888` → after: `L7515-L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7515-L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7515-L7647) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L886-L888)

```diff
-       static TransformCoordinates(bb, Lb) {
-         const Qb = wb.Zero();
-         return wb.TransformCoordinatesToRef(bb, Lb, Qb), Qb
+       if (PP instanceof Float32Array) return PP;
+       throw new Error("Unsupported pixel format!")
+     }
+     class mR {
+       constructor(PP) {
+         this._exporter = PP, this._textureMap = new Map, this._internalTextureToImage = {}
+       }
+       getTextureInfo(PP) {
+         return PP ? this._textureMap.get(PP.uniqueId) ?? null : null
+       }
+       async exportStandardMaterialAsync(PP, JP) {
+         const RP = aR(PP),
+           AP = {
+             name: PP.name
+           };
+         if (null == PP.backFaceCulling || PP.backFaceCulling || (PP.twoSidedLighting || fP.Tools.Warn(PP.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), AP.doubleSided = !0), JP) {
+ ... (117 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L890-L891` → after: `L7649-L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7649-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7649-L7739) · [Before (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L890-L891)

```diff
-       static TransformCoordinatesToRef(bb, Lb, Qb) {
-         return wb.TransformCoordinatesFromFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb), Qb
+       _getPerceivedBrightness(PP) {
+         return Math.sqrt(.299 * PP.r * PP.r + .587 * PP.g * PP.g + .114 * PP.b * PP.b)
+       }
+       _getMaxComponent(PP) {
+         return Math.max(PP.r, Math.max(PP.g, PP.b))
+       }
+       async _convertMetalRoughFactorsToMetallicRoughnessAsync(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
+         const wP = [],
+           IP = {
+             baseColor: PP,
+             metallic: JP,
+             roughness: RP
+           };
+         if (lP)
+           if (SP instanceof EJ) {
+             if (SP.geometryOpacityTexture) {
+ ... (75 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L893-L899` → after: `L7741-L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7741-L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7741-L7751) · [Before (L893-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L893-L899)

```diff
-       static TransformCoordinatesFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         const Hb = Yb.m,
-           Sb = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8] + Hb[12],
-           rb = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9] + Hb[13],
-           fb = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10] + Hb[14],
-           mb = 1 / (bb * Hb[3] + Lb * Hb[7] + Qb * Hb[11] + Hb[15]);
-         return Vb._x = Sb * mb, Vb._y = rb * mb, Vb._z = fb * mb, Vb._isDirty = !0, Vb
+       _getGLTFTextureWrapMode(PP) {
+         switch (PP) {
+           case nP.d.WRAP_ADDRESSMODE:
+             return 10497;
+           case nP.d.CLAMP_ADDRESSMODE:
+             return 33071;
+           case nP.d.MIRROR_ADDRESSMODE:
+             return 33648;
+           default:
+             return fP.Tools.Error(`Unsupported Texture Wrap Mode ${PP}!`), 10497
+         }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L901-L903` → after: `L7753-L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7753-L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7753-L7915) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L901-L903)

```diff
-       static TransformNormal(bb, Lb) {
-         const Qb = wb.Zero();
-         return wb.TransformNormalToRef(bb, Lb, Qb), Qb
+       async _convertSpecGlossFactorsToMetallicRoughnessAsync(PP, JP, RP) {
+         const AP = {
+             diffuseColor: PP._albedoColor,
+             specularColor: PP._reflectivityColor,
+             glossiness: PP._microSurface
+           },
+           fP = PP._albedoTexture,
+           sP = PP._reflectivityTexture,
+           SP = PP._useMicroSurfaceFromReflectivityMapAlpha;
+         if (sP && !SP) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
+         if ((fP || sP) && RP) {
+           this._exporter._materialNeedsUVsSet.add(PP);
+           const RP = this._exportTextureSampler(fP || sP),
+             SP = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(fP, sP, AP),
+             GP = this._exporter._textures;
+           if (SP.baseColorTextureData) {
+ ... (147 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L905-L906` → after: `L7917-L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7917-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7917-L7921) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L905-L906)

```diff
-       static TransformNormalToRef(bb, Lb, Qb) {
-         return this.TransformNormalFromFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb), Qb
+       _exportTextureSampler(PP) {
+         const JP = this._getTextureSampler(PP),
+           RP = this._exporter._samplers,
+           AP = RP.findIndex((PP => PP.minFilter === JP.minFilter && PP.magFilter === JP.magFilter && PP.wrapS === JP.wrapS && PP.wrapT === JP.wrapT));
+         return -1 !== AP ? AP : (RP.push(JP), RP.length - 1)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L908-L910` → after: `L7923-L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7923-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7923-L7935) · [Before (L908-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L908-L910)

```diff
-       static TransformNormalFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         const Hb = Yb.m;
-         return Vb._x = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8], Vb._y = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9], Vb._z = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10], Vb._isDirty = !0, Vb
+     }
+     var OR = RP(44616),
+       rR = RP(44758);
+     (0, rR.e)();
+     var XR = RP(40976);
+     const oR = AP.Matrix.Compose(new AP.Cy(-1, 1, 1), AP.Quaternion.Identity(), AP.Cy.Zero());
+ 
+     function NR(PP, JP) {
+       if (!(PP instanceof gP.c)) return !1;
+       if (JP) {
+         if (!PP.getWorldMatrix().equalsWithEpsilon(AP.Matrix.IdentityReadOnly, XR.e)) return !1
+       } else {
+         if (!PP.getWorldMatrix().multiplyToRef(oR, AP.TmpVectors.Matrix[0]).equalsWithEpsilon(AP.Matrix.IdentityReadOnly, XR.e)) return !1
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L912-L918` → after: `L7937-L7959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7937-L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7937-L7959) · [Before (L912-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L912-L918)

```diff
-       static CatmullRom(bb, Lb, Qb, Yb, Vb) {
-         const Hb = Vb * Vb,
-           Sb = Vb * Hb,
-           rb = .5 * (2 * Lb._x + (-bb._x + Qb._x) * Vb + (2 * bb._x - 5 * Lb._x + 4 * Qb._x - Yb._x) * Hb + (-bb._x + 3 * Lb._x - 3 * Qb._x + Yb._x) * Sb),
-           fb = .5 * (2 * Lb._y + (-bb._y + Qb._y) * Vb + (2 * bb._y - 5 * Lb._y + 4 * Qb._y - Yb._y) * Hb + (-bb._y + 3 * Lb._y - 3 * Qb._y + Yb._y) * Sb),
-           mb = .5 * (2 * Lb._z + (-bb._z + Qb._z) * Vb + (2 * bb._z - 5 * Lb._z + 4 * Qb._z - Yb._z) * Hb + (-bb._z + 3 * Lb._z - 3 * Qb._z + Yb._z) * Sb);
-         return new wb(rb, fb, mb)
+       return !(PP instanceof jP.e && PP.geometry)
+     }
+     const cR = AP.Cy.ZeroReadOnly,
+       FR = AP.Quaternion.Identity(),
+       kR = AP.Cy.OneReadOnly,
+       qR = new AP.Cy(-1, 1, 1);
+ 
+     function eR(PP, JP) {
+       const {
+         byteOffset: RP,
+         byteStride: AP,
+         type: fP,
+         normalized: sP
+       } = PP, SP = PP.getSize(), GP = JP.reduce(((PP, JP) => JP.getTotalVertices() > PP ? JP.getTotalVertices() : PP), -Number.MAX_VALUE);
+       return {
+         byteOffset: RP,
+ ... (7 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L920-L949` → after: `L7961-L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7961-L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7961-L7977) · [Before (L920-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L920-L949)

```diff
-       static Clamp(bb, Lb, Qb) {
-         const Yb = new wb;
-         return wb.ClampToRef(bb, Lb, Qb, Yb), Yb
-       }
-       static ClampToRef(bb, Lb, Qb, Yb) {
-         let Vb = bb._x;
-         Vb = Vb > Qb._x ? Qb._x : Vb, Vb = Vb < Lb._x ? Lb._x : Vb;
-         let Hb = bb._y;
-         Hb = Hb > Qb._y ? Qb._y : Hb, Hb = Hb < Lb._y ? Lb._y : Hb;
-         let Sb = bb._z;
-         return Sb = Sb > Qb._z ? Qb._z : Sb, Sb = Sb < Lb._z ? Lb._z : Sb, Yb.vYb(Vb, Hb, Sb), Yb
-       }
-       static CheckExtends(bb, Lb, Qb) {
-         Lb.minimizeInPlace(bb), Qb.maximizeInPlace(bb)
-       }
-       static Hermite(bb, Lb, Qb, Yb, Vb) {
- ... (14 more removed lines; see GitHub link above)
+     }
+ 
+     function dR(PP) {
+       switch (PP) {
+         case "MAT2":
+         case "VEC4":
+           return 4;
+         case "MAT3":
+           return 9;
+         case "MAT4":
+           return 16;
+         case "SCALAR":
+           return 1;
+         case "VEC2":
+           return 2;
+         case "VEC3":
+ ... (1 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L951-L953` → after: `L7979-L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L7979-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L7979-L8092) · [Before (L951-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L951-L953)

```diff
-       static Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb) {
-         const Sb = Vb * Vb;
-         return Hb._x = 6 * (Sb - Vb) * bb._x + (3 * Sb - 4 * Vb + 1) * Lb._x + 6 * (-Sb + Vb) * Qb._x + (3 * Sb - 2 * Vb) * Yb._x, Hb._y = 6 * (Sb - Vb) * bb._y + (3 * Sb - 4 * Vb + 1) * Lb._y + 6 * (-Sb + Vb) * Qb._y + (3 * Sb - 2 * Vb) * Yb._y, Hb._z = 6 * (Sb - Vb) * bb._z + ( … [truncated]
+     }
+ 
+     function KR(PP) {
+       switch (PP) {
+         case IP.f.PositionKind:
+         case IP.f.NormalKind:
+         case IP.f.TangentKind:
+         case IP.f.ColorKind:
+         case IP.f.MatricesIndicesKind:
+         case IP.f.MatricesIndicesExtraKind:
+         case IP.f.MatricesWeightsKind:
+         case IP.f.MatricesWeightsExtraKind:
+         case IP.f.UVKind:
+         case IP.f.UV2Kind:
+         case IP.f.UV3Kind:
+         case IP.f.UV4Kind:
+ ... (98 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L955-L957` → after: `L8094-L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8094-L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8094-L8095) · [Before (L955-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L955-L957)

```diff
-       static Lerp(bb, Lb, Qb) {
-         const Yb = new wb(0, 0, 0);
-         return wb.LerpToRef(bb, Lb, Qb, Yb), Yb
+       constructor(PP) {
+         this._data = new Uint8Array(PP), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L959-L960` → after: `L8097-L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8097-L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8097-L8098) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L959-L960)

```diff
-       static LerpToRef(bb, Lb, Qb, Yb) {
-         return Yb._x = bb._x + (Lb._x - bb._x) * Qb, Yb._y = bb._y + (Lb._y - bb._y) * Qb, Yb._z = bb._z + (Lb._z - bb._z) * Qb, Yb._isDirty = !0, Yb
+       get byteOffset() {
+         return this._byteOffset
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L962-L963` → after: `L8100-L8101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8100-L8101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8100-L8101) · [Before (L962-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L962-L963)

```diff
-       static Dot(bb, Lb) {
-         return bb._x * Lb._x + bb._y * Lb._y + bb._z * Lb._z
+       getOutputData() {
+         return new Uint8Array(this._data.buffer, 0, this._byteOffset)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L965-L966` → after: `L8103-L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8103-L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8103-L8104) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L965-L966)

```diff
-       dot(bb) {
-         return this._x * bb._x + this._y * bb._y + this._z * bb._z
+       writeUInt8(PP) {
+         this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, PP), this._byteOffset++
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L968-L970` → after: `L8106-L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8106-L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8106-L8107) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L968-L970)

```diff
-       static Cross(bb, Lb) {
-         const Qb = new wb;
-         return wb.CrossToRef(bb, Lb, Qb), Qb
+       writeInt8(PP) {
+         this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, PP), this._byteOffset++
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L972-L976` → after: `L8109-L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8109-L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8109-L8110) · [Before (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L972-L976)

```diff
-       static CrossToRef(bb, Lb, Qb) {
-         const Yb = bb._y * Lb._z - bb._z * Lb._y,
-           Vb = bb._z * Lb._x - bb._x * Lb._z,
-           Hb = bb._x * Lb._y - bb._y * Lb._x;
-         return Qb.vYb(Yb, Vb, Hb), Qb
+       writeInt16(PP) {
+         this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, PP, !0), this._byteOffset += 2
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L978-L980` → after: `L8112-L8113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8112-L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8112-L8113) · [Before (L978-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L978-L980)

```diff
-       static Normalize(bb) {
-         const Lb = wb.Zero();
-         return wb.NormalizeToRef(bb, Lb), Lb
+       writeUInt16(PP) {
+         this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, PP, !0), this._byteOffset += 2
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L982-L983` → after: `L8115-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8115-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8115-L8116) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L982-L983)

```diff
-       static NormalizeToRef(bb, Lb) {
-         return bb.normalizeToRef(Lb), Lb
+       writeInt32(PP) {
+         this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, PP, !0), this._byteOffset += 4
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L985-L1014` → after: `L8118-L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8118-L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8118-L8119) · [Before (L985-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L985-L1014)

```diff
-       static Project(bb, Lb, Qb, Yb) {
-         const Vb = new wb;
-         return wb.ProjectToRef(bb, Lb, Qb, Yb, Vb), Vb
-       }
-       static ProjectToRef(bb, Lb, Qb, Yb, Vb) {
-         const Hb = Yb.width,
-           rb = Yb.height,
-           fb = Yb.x,
-           mb = Yb.y,
-           Ab = kb.Matrix[1],
-           Fb = Sb.e.LastCreatedEngine?.isNDCHalfZRange,
-           Xb = Fb ? 1 : .5,
-           Gb = Fb ? 0 : .5;
-         Tb.FromValuesToRef(Hb / 2, 0, 0, 0, 0, -rb / 2, 0, 0, 0, 0, Xb, 0, fb + Hb / 2, rb / 2 + mb, Gb, 1, Ab);
-         const ib = kb.Matrix[0];
-         return Lb.multiplyToRef(Qb, ib), ib.multiplyToRef(Ab, ib), wb.TransformCoordinatesToRef(bb, ib, Vb), Vb
- ... (14 more removed lines; see GitHub link above)
+       writeUInt32(PP) {
+         this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, PP, !0), this._byteOffset += 4
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1016-L1017` → after: `L8121-L8122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8121-L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8121-L8122) · [Before (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1016-L1017)

```diff
-       static UnprojectToRef(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-         return wb.UnprojectFloatsToRef(bb._x, bb._y, bb._z, Lb, Qb, Yb, Vb, Hb, Sb), Sb
+       writeFloat32(PP) {
+         this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, PP, !0), this._byteOffset += 4
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1019-L1023` → after: `L8124-L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8124-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8124-L8125) · [Before (L1019-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1019-L1023)

```diff
-       static UnprojectFloatsToRef(bb, Lb, Qb, Yb, Vb, Hb, rb, fb, mb) {
-         const Ab = kb.Matrix[0];
-         Hb.multiplyToRef(rb, Ab), Ab.multiplyToRef(fb, Ab), Ab.invert();
-         const Fb = kb.jG[0];
-         return Fb.x = bb / Yb * 2 - 1, Fb.y = -(Lb / Vb * 2 - 1), Sb.e.LastCreatedEngine?.isNDCHalfZRange ? Fb.z = Qb : Fb.z = 2 * Qb - 1, wb.TransformCoordinatesToRef(Fb, Ab, mb), mb
+       writeFloat64(PP) {
+         this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, PP, !0), this._byteOffset += 8
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1025-L1027` → after: `L8127-L8132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8127-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8127-L8132) · [Before (L1025-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1025-L1027)

```diff
-       static Minimize(bb, Lb) {
-         const Qb = new wb;
-         return Qb.qD(bb), Qb.minimizeInPlace(Lb), Qb
+       _checkGrowBuffer(PP) {
+         const JP = this.byteOffset + PP;
+         if (JP > this._data.byteLength) {
+           const PP = new Uint8Array(2 * JP);
+           PP.set(this._data), this._data = PP, this._dataView = new DataView(this._data.buffer)
+         }
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1029-L1069` → after: `L8134-L8432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8134-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8134-L8432) · [Before (L1029-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1029-L1069)

```diff
-       static Maximize(bb, Lb) {
-         const Qb = new wb;
-         return Qb.qD(bb), Qb.maximizeInPlace(Lb), Qb
-       }
-       static Distance(bb, Lb) {
-         return Math.sqrt(wb.DistanceSquared(bb, Lb))
-       }
-       static DistanceSquared(bb, Lb) {
-         const Qb = bb._x - Lb._x,
-           Yb = bb._y - Lb._y,
-           Vb = bb._z - Lb._z;
-         return Qb * Qb + Yb * Yb + Vb * Vb
-       }
-       static ProjectOnTriangleToRef(bb, Lb, Qb, Vb, Hb) {
-         const Sb = kb.jG[0],
-           fb = kb.jG[1],
- ... (25 more removed lines; see GitHub link above)
+     }
+ 
+     function JA(PP) {
+       return PP % 4 === 0 ? 4 : PP % 2 === 0 ? 2 : 1
+     }
+     class RA {
+       constructor() {
+         this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
+       }
+       generateBinary(PP) {
+         let JP = 0;
+         this._bufferViewToData.forEach((PP => {
+           JP += PP.byteLength
+         }));
+         const RP = new PA(JP),
+           AP = Array.from(this._bufferViewToData.keys()).sort(((PP, JP) => JA(JP.byteLength) - JA(PP.byteLength)));
+ ... (283 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1071-L1105` → after: `L8434-L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8434-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8434-L8588) · [Before (L1071-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1071-L1105)

```diff
-         Jb.qD(sb).EAb(Lb), wb.CrossToRef(xb, Jb, gb), eb = wb.Dot(gb, Ab);
-         const Kb = eb;
-         Jb.qD(sb).EAb(Qb), wb.CrossToRef(zb, Jb, gb), eb = wb.Dot(gb, Ab);
-         const pb = eb;
-         Jb.qD(sb).EAb(Vb), wb.CrossToRef(Pb, Jb, gb), eb = wb.Dot(gb, Ab);
-         const Mb = eb,
-           ob = kb.jG[10];
-         let jb, Ib;
-         Kb > 0 && pb < 0 ? (ob.qD(Sb), jb = Lb, Ib = Qb) : pb > 0 && Mb < 0 ? (ob.qD(mb), jb = Qb, Ib = Vb) : (ob.qD(fb).scaleInPlace(-1), jb = Vb, Ib = Lb);
-         const Eb = kb.jG[9],
-           Ob = kb.jG[4];
-         jb.subtractToRef(sb, gb), Ib.subtractToRef(sb, Eb), wb.CrossToRef(gb, Eb, Ob);
-         if (!(wb.Dot(Ob, Ab) < 0)) return Hb.qD(sb), Math.abs(ab * lb);
-         const Bb = kb.jG[5];
-         wb.CrossToRef(ob, Ob, Bb), Bb.normalize();
-         const hb = kb.jG[9];
- ... (19 more removed lines; see GitHub link above)
+         if (gA._IsTransformable(PP) && PP.animations)
+           for (const jP of PP.animations) {
+             if (IP && !IP(jP)) continue;
+             const fP = gA._DeduceAnimationInfo(jP);
+             fP && (gP = {
+               name: jP.name,
+               samplers: [],
+               channels: []
+             }, gA._AddAnimation(`${jP.name}`, jP.hasRunningRuntimeAnimations ? JP : gP, PP, jP, fP.dataAccessorType, fP.animationChannelTargetPath, AP, sP, SP, GP, fP.useQuaternion, lP, wP), gP.samplers.length && gP.channels.length && RP.push(gP))
+           }
+       }
+       static _CreateMorphTargetAnimationFromMorphTargetAnimations(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
+         let gP;
+         if (PP instanceof wA.d) {
+           const fP = PP.morphTargetManager;
+           if (fP)
+ ... (139 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1107-L1109` → after: `L8590-L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8590-L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8590-L8737) · [Before (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1107-L1109)

```diff
-       static RotationFromAxisToRef(bb, Lb, Qb, Yb) {
-         const Vb = kb.Quaternion[0];
-         return Gb.RotationQuaternionFromAxisToRef(bb, Lb, Qb, Vb), Vb.toEulerAnglesToRef(Yb), Yb
+       static _CreateBakedAnimation(PP, JP, RP, sP, SP, GP, lP, wP, IP, gP, jP) {
+         let vP;
+         const yP = AP.Quaternion.Identity();
+         let zP, pP, xP, LP, HP, ZP = null,
+           nP = null;
+         gP.min = fP.Tools.FloatRound(sP / GP);
+         const DP = JP.getKeys();
+         for (let AP = 0, TP = DP.length; AP < TP; ++AP) {
+           if (pP = DP[AP], AP + 1 < TP)
+             if (xP = DP[AP + 1], pP.value.equals && pP.value.equals(xP.value) || pP.value === xP.value) {
+               if (0 !== AP) continue;
+               HP = pP.frame
+             } else HP = xP.frame;
+           else {
+             if (LP = DP[AP - 1], pP.value.equals && pP.value.equals(LP.value) || pP.value === LP.value) continue;
+             HP = SP
+ ... (132 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1112` → after: `L8740-L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8740-L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8740-L8833) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1112)

```diff
-     wb._V8PerformanceHack = new wb(.5, .5, .5), wb._UpReadOnly = wb.Up(), wb._DownReadOnly = wb.Down(), wb._LeftHandedForwardReadOnly = wb.Forward(!1), wb._RightHandedForwardReadOnly = wb.Forward(!0), wb._LeftHandedBackwardReadOnly = wb.Backward(!1), wb._RightHandedBackwardReadOn … [truncated]
+ 
+     function jA(PP, JP, RP, sP, SP, GP) {
+       const lP = {
+           attributes: {},
+           influence: PP.influence,
+           name: PP.name
+         },
+         wP = JP.geometry;
+       if (!wP) return fP.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), lP;
+       const gP = GP ? -1 : 1,
+         jP = AP.Cy.Zero();
+       let vP, yP;
+       if (PP.hasPositions) {
+         const sP = PP.getPositions(),
+           GP = wP.getVerticesData(IP.f.PositionKind);
+         if (GP) {
+ ... (78 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1114-L1115` → after: `L8835-L8836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8835-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8835-L8836) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1114-L1115)

```diff
-       get x() {
-         return this._x
+       constructor(PP) {
+         this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = PP
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1117-L1118` → after: `L8838-L8839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8838-L8839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8838-L8839) · [Before (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1117-L1118)

```diff
-       set x(bb) {
-         this._x = bb, this._isDirty = !0
+       moveTo(PP, JP) {
+         this._currentPath = new zA.g(PP, JP), this._tempPaths.push(this._currentPath)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1120-L1121` → after: `L8841-L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8841-L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8841-L8842) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1120-L1121)

```diff
-       get y() {
-         return this._y
+       lineTo(PP, JP) {
+         this._currentPath.addLineTo(PP, JP)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1123-L1124` → after: `L8844-L8845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8844-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8844-L8845) · [Before (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1123-L1124)

```diff
-       set y(bb) {
-         this._y = bb, this._isDirty = !0
+       quadraticCurveTo(PP, JP, RP, AP) {
+         this._currentPath.addQuadraticCurveTo(PP, JP, RP, AP, this._resolution)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1126-L1127` → after: `L8847-L8848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8847-L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8847-L8848) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1126-L1127)

```diff
-       get z() {
-         return this._z
+       bezierCurveTo(PP, JP, RP, AP, fP, sP) {
+         this._currentPath.addBezierCurveTo(PP, JP, RP, AP, fP, sP, this._resolution)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1129-L1130` → after: `L8850-L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8850-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8850-L8856) · [Before (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1129-L1130)

```diff
-       set z(bb) {
-         this._z = bb, this._isDirty = !0
+       extractHoles() {
+         for (const PP of this._tempPaths) PP.area() > 0 ? this._holes.push(PP) : this._paths.push(PP);
+         if (!this._paths.length && this._holes.length) {
+           const PP = this._holes;
+           this._holes = this._paths, this._paths = PP
+         }
+         this._tempPaths.length = 0
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1132-L1133` → after: `L8858-L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8858-L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8858-L8859) · [Before (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1132-L1133)

```diff
-       get w() {
-         return this._w
+       get paths() {
+         return this._paths
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1135-L1136` → after: `L8861-L8862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8861-L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8861-L8862) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1135-L1136)

```diff
-       set w(bb) {
-         this._w = bb, this._isDirty = !0
+       get holes() {
+         return this._holes
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1138-L1143` → after: `L8864-L8905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8864-L8905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8864-L8905) · [Before (L1138-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1138-L1143)

```diff
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb
+     }
+ 
+     function xA(PP, JP, RP, AP, fP, sP) {
+       const SP = sP.glyphs[PP] || sP.glyphs["?"];
+       if (!SP) return null;
+       const GP = new pA(fP);
+       if (SP.o) {
+         const PP = SP.o.split(" ");
+         for (let fP = 0, sP = PP.length; fP < sP;) {
+           switch (PP[fP++]) {
+             case "m": {
+               const sP = parseInt(PP[fP++]) * JP + RP,
+                 SP = parseInt(PP[fP++]) * JP + AP;
+               GP.moveTo(sP, SP);
+               break
+             }
+ ... (26 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1145-L1146` → after: `L8907-L8909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8907-L8909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8907-L8909) · [Before (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1145-L1146)

```diff
-       toString() {
-         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
+       return GP.extractHoles(), {
+         offsetX: SP.ha * JP,
+         shapePath: GP
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1148-L1149` → after: `L8911-L8926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8911-L8926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8911-L8926) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1148-L1149)

```diff
-       getClassName() {
-         return "Vector4"
+     }
+ 
+     function LA(PP, JP, RP, AP) {
+       const fP = Array.from(PP),
+         sP = JP / AP.resolution,
+         SP = (AP.boundingBox.yMax - AP.boundingBox.yMin + AP.underlineThickness) * sP,
+         GP = [];
+       let lP = 0,
+         wP = 0;
+       for (let IP = 0; IP < fP.length; IP++) {
+         const PP = fP[IP];
+         if ("\n" === PP) lP = 0, wP -= SP;
+         else {
+           const JP = xA(PP, sP, lP, wP, RP, AP);
+           JP && (lP += JP.offsetX, GP.push(JP.shapePath))
+         }
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1151-L1153` → after: `L8928-L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8928-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8928-L8966) · [Before (L1151-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1151-L1153)

```diff
-       getHashCode() {
-         let bb = Ab(this._x);
-         return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb = 397 * bb ^ Ab(this._w), bb
+       return GP
+     }
+     class HA {
+       static ConvertPoints(PP, JP) {
+         if (PP.length && Array.isArray(PP) && "number" === typeof PP[0]) return [PP];
+         if (PP.length && Array.isArray(PP[0]) && "number" === typeof PP[0][0]) return PP;
+         if (PP.length && !Array.isArray(PP[0]) && PP[0] instanceof kP.s) {
+           const JP = [];
+           for (let RP = 0; RP < PP.length; RP++) {
+             const AP = PP[RP];
+             JP.push(AP.x, AP.y, AP.z)
+           }
+           return [JP]
+         }
+         if (PP.length > 0 && Array.isArray(PP[0]) && PP[0].length > 0 && PP[0][0] instanceof kP.s) {
+           const JP = [],
+ ... (23 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1155-L1156` → after: `L8968-L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8968-L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8968-L8970) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1155-L1156)

```diff
-       hrb() {
-         return [this._x, this._y, this._z, this._w]
+       static OmitZeroLengthPredicate(PP, JP, RP) {
+         const AP = [];
+         return JP.subtract(PP).lengthSquared() > 0 && AP.push([PP, JP]), RP.subtract(JP).lengthSquared() > 0 && AP.push([JP, RP]), PP.subtract(RP).lengthSquared() > 0 && AP.push([RP, PP]), 0 === AP.length ? null : AP
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1158-L1159` → after: `L8972-L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8972-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8972-L8974) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1158-L1159)

```diff
-       toArray(bb, Lb) {
-         return void 0 === Lb && (Lb = 0), bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, bb[Lb + 3] = this._w, this
+       static OmitDuplicatesPredicate(PP, JP, RP, AP) {
+         const fP = [];
+         return HA._SearchInPoints(PP, JP, AP) || fP.push([PP, JP]), HA._SearchInPoints(JP, RP, AP) || fP.push([JP, RP]), HA._SearchInPoints(RP, PP, AP) || fP.push([RP, PP]), 0 === fP.length ? null : fP
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1161-L1163` → after: `L8976-L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L8976-L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L8976-L9019) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1161-L1163)

```diff
-       HF(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return Xb.FromArrayToRef(bb, Lb, this), this
+       static _SearchInPoints(PP, JP, RP) {
+         for (const AP of RP)
+           for (let RP = 0; RP < AP.length; RP++)
+             if (AP[RP]?.equals(PP) && (AP[RP + 1]?.equals(JP) || AP[RP - 1]?.equals(JP))) return !0;
+         return !1
+       }
+       static MeshesToLines(PP, JP) {
+         const RP = [];
+         for (let AP = 0; AP < PP.length; AP++) {
+           const fP = PP[AP],
+             sP = fP.getVerticesData(qP.k.PositionKind),
+             SP = fP.SGP();
+           if (sP && SP)
+             for (let PP = 0, GP = 0; PP < SP.length; PP++) {
+               const lP = 3 * SP[GP++],
+                 wP = 3 * SP[GP++],
+ ... (28 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1165-L1166` → after: `L9021-L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9021-L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9021-L9022) · [Before (L1165-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1165-L1166)

```diff
-       addInPlace(bb) {
-         return this.x += bb._x, this.y += bb._y, this.z += bb._z, this.w += bb._w, this
+       static ToNumberArray(PP) {
+         return PP.flatMap((PP => [PP.x, PP.y, PP.z]))
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1168-L1169` → after: `L9024-L9031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9024-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9024-L9031) · [Before (L1168-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1168-L1169)

```diff
-       addInPlaceFromFloats(bb, Lb, Qb, Yb) {
-         return this.x += bb, this.y += Lb, this.z += Qb, this.w += Yb, this
+       static GetPointsCountInfo(PP) {
+         const JP = new Array(PP.length);
+         let RP = 0;
+         for (let AP = PP.length; AP--;) JP[AP] = PP[AP].length / 3, RP += JP[AP];
+         return {
+           total: RP,
+           counts: JP
+         }
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1171-L1172` → after: `L9033-L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9033-L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9033-L9043) · [Before (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1171-L1172)

```diff
-       add(bb) {
-         return new Xb(this._x + bb.x, this._y + bb.y, this._z + bb.z, this._w + bb.w)
+       static GetLineLength(PP) {
+         if (0 === PP.length) return 0;
+         let JP;
+         JP = "number" === typeof PP[0] ? HA.ToVector3Array(PP) : PP;
+         const RP = kP.m.Cy[0];
+         let AP = 0;
+         for (let fP = 0; fP < JP.length - 1; fP++) {
+           const PP = JP[fP];
+           AP += JP[fP + 1].subtractToRef(PP, RP).length()
+         }
+         return AP
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1174-L1175` → after: `L9045-L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9045-L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9045-L9055) · [Before (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1174-L1175)

```diff
-       addToRef(bb, Lb) {
-         return Lb.x = this._x + bb.x, Lb.y = this._y + bb.y, Lb.z = this._z + bb.z, Lb.w = this._w + bb.w, Lb
+       static GetLineLengthArray(PP, JP) {
+         const RP = JP ? new Float32Array(JP, 0, PP.length / 3) : new Float32Array(PP.length / 3);
+         let AP = 0;
+         for (let fP = 0, sP = PP.length / 3 - 1; fP < sP; fP++) {
+           let JP = PP[3 * fP + 0],
+             sP = PP[3 * fP + 1],
+             SP = PP[3 * fP + 2];
+           JP -= PP[3 * fP + 3], sP -= PP[3 * fP + 4], SP -= PP[3 * fP + 5];
+           AP += Math.sqrt(JP * JP + sP * sP + SP * SP), RP[fP + 1] = AP
+         }
+         return RP
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1177-L1178` → after: `L9057-L9067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9057-L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9057-L9067) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1177-L1178)

```diff
-       EAb(bb) {
-         return this.x -= bb.x, this.y -= bb.y, this.z -= bb.z, this.w -= bb.w, this
+       static SegmentizeSegmentByCount(PP, JP, RP) {
+         const AP = [],
+           fP = JP.subtract(PP),
+           sP = kP.m.Cy[0];
+         sP.BRP(RP);
+         const SP = kP.m.Cy[1];
+         fP.divideToRef(sP, SP);
+         let GP = PP.clone();
+         AP.push(GP);
+         for (let lP = 0; lP < RP; lP++) GP = GP.clone(), AP.push(GP.addInPlace(SP));
+         return AP
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1180-L1181` → after: `L9069-L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9069-L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9069-L9077) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1180-L1181)

```diff
-       subtract(bb) {
-         return new Xb(this._x - bb.x, this._y - bb.y, this._z - bb.z, this._w - bb.w)
+       static SegmentizeLineBySegmentLength(PP, JP) {
+         const RP = PP[0] instanceof kP.s ? HA.GetLineSegments(PP) : "number" === typeof PP[0] ? HA.GetLineSegments(HA.ToVector3Array(PP)) : PP,
+           AP = [];
+         for (const fP of RP)
+           if (fP.length > JP) {
+             const PP = HA.SegmentizeSegmentByCount(fP.point1, fP.point2, Math.ceil(fP.length / JP));
+             for (const JP of PP) AP.push(JP)
+           } else AP.push(fP.point1), AP.push(fP.point2);
+         return AP
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1183-L1184` → after: `L9079-L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9079-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9079-L9096) · [Before (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1183-L1184)

```diff
-       subtractToRef(bb, Lb) {
-         return Lb.x = this._x - bb.x, Lb.y = this._y - bb.y, Lb.z = this._z - bb.z, Lb.w = this._w - bb.w, Lb
+       static SegmentizeLineBySegmentCount(PP, JP) {
+         const RP = "number" === typeof PP[0] ? HA.ToVector3Array(PP) : PP,
+           AP = HA.GetLineLength(RP) / JP;
+         return HA.SegmentizeLineBySegmentLength(RP, AP)
+       }
+       static GetLineSegments(PP) {
+         const JP = [];
+         for (let RP = 0; RP < PP.length - 1; RP++) {
+           const AP = PP[RP],
+             fP = PP[RP + 1],
+             sP = fP.subtract(AP).length();
+           JP.push({
+             point1: AP,
+             point2: fP,
+             length: sP
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1186-L1187` → after: `L9098-L9103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9098-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9098-L9103) · [Before (L1186-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1186-L1187)

```diff
-       subtractFromFloats(bb, Lb, Qb, Yb) {
-         return new Xb(this._x - bb, this._y - Lb, this._z - Qb, this._w - Yb)
+       static GetMinMaxSegmentLength(PP) {
+         const JP = HA.GetLineSegments(PP).sort((PP => PP.length));
+         return {
+           min: JP[0].length,
+           max: JP[JP.length - 1].length
+         }
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1189-L1190` → after: `L9105-L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9105-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9105-L9127) · [Before (L1189-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1189-L1190)

```diff
-       subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
-         return Vb.x = this._x - bb, Vb.y = this._y - Lb, Vb.z = this._z - Qb, Vb.w = this._w - Yb, Vb
+       static GetPositionOnLineByVisibility(PP, JP, RP) {
+         let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const fP = JP * RP;
+         let sP = 0,
+           SP = 0;
+         const GP = PP.length;
+         for (let wP = 0; wP < GP; wP++) {
+           if (fP <= sP + PP[wP].length) {
+             SP = wP;
+             break
+           }
+           sP += PP[wP].length
+         }
+         const lP = (fP - sP) / PP[SP].length;
+         return PP[SP].point2.subtractToRef(PP[SP].point1, kP.m.Cy[0]), kP.m.Cy[0].scaleToRef(lP, kP.m.Cy[1]), AP || kP.m.Cy[1].addInPlace(PP[SP].point1), kP.m.Cy[1].clone()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1192-L1193` → after: `L9129-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9129-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9129-L9130) · [Before (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1192-L1193)

```diff
-       dT() {
-         return new Xb(-this._x, -this._y, -this._z, -this._w)
+       static GetBezierLinePoints(PP, JP, RP, AP) {
+         return zA.f.CreateQuadraticBezier(PP, JP, RP, AP).getPoints().flatMap((PP => [PP.x, PP.y, PP.z]))
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1195-L1196` → after: `L9132-L9138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9132-L9138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9132-L9138) · [Before (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1195-L1196)

```diff
-       negateInPlace() {
-         return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
+       static GetArrowCap(PP, JP, RP, AP, fP) {
+         let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         return {
+           points: [PP.clone(), PP.add(JP.multiplyByFloats(RP, RP, RP))],
+           widths: [AP, fP, sP, SP]
+         }
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1198-L1199` → after: `L9140-L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9140-L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9140-L9160) · [Before (L1198-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1198-L1199)

```diff
-       negateToRef(bb) {
-         return bb.x = -this._x, bb.y = -this._y, bb.z = -this._z, bb.w = -this._w, bb
+       static GetPointsFromText(PP, JP, RP, AP) {
+         let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+           sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         const SP = [],
+           GP = LA(PP, JP, RP, AP);
+         for (const lP of GP) {
+           for (const PP of lP.paths) {
+             const JP = [],
+               RP = PP.getPoints();
+             for (const PP of RP) JP.push(PP.x, PP.y, fP);
+             SP.push(JP)
+           }
+           if (sP)
+             for (const PP of lP.holes) {
+               const JP = [],
+                 RP = PP.getPoints();
+ ... (5 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1201-L1202` → after: `L9162-L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9162-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9162-L9165) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1201-L1202)

```diff
-       scaleInPlace(bb) {
-         return this.x *= bb, this.y *= bb, this.z *= bb, this.w *= bb, this
+       static Color3toRGBAUint8(PP) {
+         const JP = new Uint8Array(4 * PP.length);
+         for (let RP = 0, AP = 0; RP < PP.length; RP++) JP[AP++] = 255 * PP[RP].r, JP[AP++] = 255 * PP[RP].g, JP[AP++] = 255 * PP[RP].b, JP[AP++] = 255;
+         return JP
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1204-L1205` → after: `L9167-L9183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9167-L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9167-L9183) · [Before (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1204-L1205)

```diff
-       scale(bb) {
-         return new Xb(this._x * bb, this._y * bb, this._z * bb, this._w * bb)
+       static CreateColorsTexture(PP, JP, RP, AP) {
+         const fP = AP.Ky().getCaps().maxTextureSize ?? 1,
+           sP = JP.length > fP ? fP : JP.length,
+           SP = Math.ceil(JP.length / fP);
+         SP > 1 && (JP = [...JP, ...Array(sP * SP - JP.length).fill(JP[0])]);
+         const GP = HA.Color3toRGBAUint8(JP),
+           lP = new DP.b(GP, sP, SP, IR.c.TEXTUREFORMAT_RGBA, AP, !1, !0, RP);
+         return lP.name = PP, lP
+       }
+       static PrepareEmptyColorsTexture(PP) {
+         if (!yA.EmptyColorsTexture) {
+           const JP = new Uint8Array(4);
+           yA.EmptyColorsTexture = new DP.b(JP, 1, 1, IR.c.TEXTUREFORMAT_RGBA, PP, !1, !1, DP.b.NEAREST_NEAREST), yA.EmptyColorsTexture.name = "grlEmptyColorsTexture", yA.EmptyColorsTexture.PU.addOnce((() => {
+             yA.EmptyColorsTexture = null
+           }))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1207-L1208` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9185-L9186) · [Before (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1207-L1208)

```diff
-       scaleToRef(bb, Lb) {
-         return Lb.x = this._x * bb, Lb.y = this._y * bb, Lb.z = this._z * bb, Lb.w = this._w * bb, Lb
+       static DisposeEmptyColorsTexture() {
+         yA.EmptyColorsTexture?.dispose(), yA.EmptyColorsTexture = null
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1210-L1211` → after: `L9188-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9188-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9188-L9189) · [Before (L1210-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1210-L1211)

```diff
-       scaleAndAddToRef(bb, Lb) {
-         return Lb.x += this._x * bb, Lb.y += this._y * bb, Lb.z += this._z * bb, Lb.w += this._w * bb, Lb
+       static BooleanToNumber(PP) {
+         return PP ? 1 : 0
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1213-L1214` → after: `L9191-L9194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9191-L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9191-L9194) · [Before (L1213-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1213-L1214)

```diff
-       equals(bb) {
-         return bb && this._x === bb.x && this._y === bb.y && this._z === bb.z && this._w === bb.w
+     }
+     class ZA extends eP.c {
+       constructor() {
+         super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS  … [truncated]
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1216-L1218` → after: `L9196-L9199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9196-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9196-L9199) · [Before (L1216-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1216-L1218)

```diff
-       equalsWithEpsilon(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
-         return bb && (0, rb.WithinEpsilon)(this._x, bb.x, Lb) && (0, rb.WithinEpsilon)(this._y, bb.y, Lb) && (0, rb.WithinEpsilon)(this._z, bb.z, Lb) && (0, rb.WithinEpsilon)(this._w, bb.w, Lb)
+     }
+     class nA extends dP.b {
+       isCompatible(PP) {
+         return !0
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1220-L1221` → after: `L9201-L9254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9201-L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9201-L9254) · [Before (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1220-L1221)

```diff
-       wFb(bb, Lb, Qb, Yb) {
-         return this._x === bb && this._y === Lb && this._z === Qb && this._w === Yb
+       constructor(PP, JP, RP) {
+         RP = RP || {
+           color: yA.DEFAULT_COLOR
+         };
+         const AP = new ZA;
+         AP.GREASED_LINE_HAS_COLOR = !!RP.color && !RP.useColors, AP.GREASED_LINE_SIZE_ATTENUATION = RP.sizeAttenuation ?? !1, AP.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === RP.colorDistributionType, AP.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (JP ?? PP.YM()).useRightHa … [truncated]
+           HA.DisposeEmptyColorsTexture()
+         }))
+       }
+       getAttributes(PP) {
+         PP.push("grl_offsets"), PP.push("grl_widths"), PP.push("grl_colorPointers"), PP.push("grl_counters"), this._cameraFacing ? (PP.push("grl_previousAndSide"), PP.push("grl_nextAndCounters")) : PP.push("grl_slopes")
+       }
+       getSamplers(PP) {
+         PP.push("grl_colors")
+       }
+       getActiveTextures(PP) {
+ ... (38 more added lines; see GitHub link above)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1223-L1224` → after: `L9256-L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9256-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9256-L9257) · [Before (L1223-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1223-L1224)

```diff
-       multiplyInPlace(bb) {
-         return this.x *= bb.x, this.y *= bb.y, this.z *= bb.z, this.w *= bb.w, this
+       get isEnabled() {
+         return !0
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1226-L1227` → after: `L9259-L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9259-L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9259-L9270) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1226-L1227)

```diff
-       multiply(bb) {
-         return new Xb(this._x * bb.x, this._y * bb.y, this._z * bb.z, this._w * bb.w)
+       bindForSubMesh(PP) {
+         if (this._cameraFacing) {
+           PP.fAP("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || PP.fAP("viewProjection", this._scene.getTransformMatrix());
+           const JP = kP.m.Vector4[0];
+           JP.x = this._aspect, JP.y = this._resolution.x, JP.z = this._resolution.y, JP.w = this.width, PP.updateVector4("grl_aspect_resolution_lineWidth", JP)
+         }
+         const JP = kP.m.Vector4[0];
+         JP.x = HA.BooleanToNumber(this.useDash), JP.y = this._dashArray, JP.z = this.dashOffset, JP.w = this.dashRatio, PP.updateVector4("grl_dashOptions", JP);
+         const RP = kP.m.Vector4[1];
+         RP.x = this.colorMode, RP.y = this.visibility, RP.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, RP.w = HA.BooleanToNumber(this.useColors), PP.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", RP), this._color && PP.updateColor3("grl_single … [truncated]
+         const AP = this.colorsTexture ?? yA.EmptyColorsTexture;
+         PP.setTexture("grl_colors", AP), PP.updateFloat2("grl_textureSize", AP?.getSize().width ?? 1, AP?.getSize().height ?? 1)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/297.js` (Changed code · before: `L1229-L1230` → after: `L9272-L9273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707eR9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-f8592ee8ae59a40a119586338f4e4d08bf872553a6f42244c37ce66fd928707e) · [After (L9272-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/297.js#L9272-L9273) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/297.js#L1229-L1230)

```diff
-       multiplyToRef(bb, Lb) {
-         return Lb.x = this._x * bb.x, Lb.y = this._y * bb.y, Lb.z = this._z * bb.z, Lb.w = this._w * bb.w, Lb
+       prepareDefines(PP, JP, RP) {
+         PP.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, PP.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, PP.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, PP.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = JP.useRightHandedSyst … [truncated]
```
