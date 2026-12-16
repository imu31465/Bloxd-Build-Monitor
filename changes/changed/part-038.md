# Changed — Bundle Modifications Report (Part 038 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `38 / 80` (**427** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 037](part-037.md) · [Part 039 →](part-039.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (845 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 223. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2799` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2799) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2799)

```diff
-           return null !== (FD = this.getEnabledCandidates(DD).find((DD => (0, vD.E)(DD) === JD))) && void 0 !== FD ? FD : null
+           return null !== (iI = this.getEnabledCandidates(II).find((II => (0, OI.C)(II) === JI))) && void 0 !== iI ? iI : null
```

#### 224. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2804-L2805` → after: `L2804-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2804-L2805) · [Before (L2804-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2804-L2805)

```diff
-         if ((0, bk.e)(DD) || (0, vD.I)(DD)) return;
-         this.lastActivatedKey = null !== (JD = (0, vD.E)(DD)) && void 0 !== JD ? JD : this.lastActivatedKey, this.lastActivated = DD, this.lastActivatedAtMs = performance.now(), this.rememberFocus(DD);
+         if ((0, Wp.b)(II) || (0, OI.D)(II)) return;
+         this.lastActivatedKey = null !== (JI = (0, OI.C)(II)) && void 0 !== JI ? JI : this.lastActivatedKey, this.lastActivated = II, this.lastActivatedAtMs = performance.now(), this.rememberFocus(II);
```

#### 225. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2809` → after: `L2809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2809) · [Before (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2809)

```diff
-             kD = new Set(FD.querySelectorAll(`[data-pad-initial-area], ${lk}`)),
+             pI = new Set(iI.querySelectorAll(`[data-pad-initial-area], ${Up}`)),
```

#### 226. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2813)

```diff
-             return (0, WD.s)(DD, FD) ? null : null !== (sD = this.pickDefault(FD, {
+             return (0, zI.r)(II, iI) ? null : null !== (rI = this.pickDefault(iI, {
```

#### 227. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2815` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2815) · [Before (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2815)

```diff
-             })) && void 0 !== sD ? sD : this.pickNewAreaStart(FD, kD)
+             })) && void 0 !== rI ? rI : this.pickNewAreaStart(iI, pI)
```

#### 228. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2817` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2817) · [Before (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2817)

```diff
-         }(0, vD.c)(DD), (0, vD.h)(DD)
+         }(0, OI.d)(II), (0, OI.j)(II)
```

#### 229. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2820-L2821` → after: `L2820-L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2820-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2820-L2821) · [Before (L2820-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2820-L2821)

```diff
-         const sD = MF(JD.layer.kind) ? (0, zD.l)("chat") : null;
-         for (const dD of yD.z) {
+         const rI = ti(JI.layer.kind) ? (0, uI.j)("chat") : null;
+         for (const gI of PI.x) {
```

#### 230. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2824` → after: `L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2824) · [Before (L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2824)

```diff
-         const UD = kD ? (0, yD.k)(DD.leftStick, (0, tD.g)().moveDeadzone) : {
+         const mI = pI ? (0, PI.h)(II.leftStick, (0, kI.i)().moveDeadzone) : {
```

#### 231. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2828` → after: `L2828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2828) · [Before (L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2828)

```diff
-           xD = this.stickRepeat.update((0, yD.db)(UD), FD);
+           EI = this.stickRepeat.update((0, PI.bb)(mI), iI);
```

#### 232. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2849` → after: `L2849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2849) · [Before (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2849)

```diff
-           uD = dD ? (0, bk.e)(xD) : null;
+           wI = gI ? (0, Wp.b)(EI) : null;
```

#### 233. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2943` → after: `L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2943) · [Before (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2943)

```diff
-         (0, vD.c)(DD), this.focusWhenFound((() => "true" !== DD.dataset.padSelected ? null : JD.isConnected ? this.tabStripNav.pickContentStart(JD, this.getEnabledCandidates(FD), FD) : sD ? this.tabStripNav.pickReplacedContentStart(DD, sD, this.getEnabledCandidates(FD), FD) : nul … [truncated]
+         (0, OI.d)(II), this.focusWhenFound((() => "true" !== II.dataset.padSelected ? null : JI.isConnected ? this.tabStripNav.pickContentStart(JI, this.getEnabledCandidates(iI), iI) : rI ? this.tabStripNav.pickReplacedContentStart(II, rI, this.getEnabledCandidates(iI), iI) : nul … [truncated]
```

#### 234. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2961` → after: `L2961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2961) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2961)

```diff
-         const FD = (0, yD.k)(DD.rightStick, .2);
+         const iI = (0, PI.h)(II.rightStick, .2);
```

#### 235. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2971` → after: `L2971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2971) · [Before (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2971)

```diff
-           const xD = null !== (sD = ZD(this.focused, UD, JD.root)) && void 0 !== sD ? sD : bD(JD.root, UD);
+           const EI = null !== (rI = FI(this.focused, mI, JI.root)) && void 0 !== rI ? rI : AI(JI.root, mI);
```

#### 236. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2979-L2981` → after: `L2979-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2979-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L2979-L2981) · [Before (L2979-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L2979-L2981)

```diff
-     var Ds = FD(11394);
-     var Fs = FD(11944),
-       ks = FD(11952);
+     var ir = iI(11755);
+     var pr = iI(12286),
+       rr = iI(12294);
```

#### 237. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3052-L3055` → after: `L3052-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3052-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3052-L3055) · [Before (L3052-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3052-L3055)

```diff
-           return "function" === typeof(null === JD || void 0 === JD ? void 0 : JD.playEffect) ? JD : null
-         })(xD.f.getActiveGamepad()),
-         isVibrationOn: () => (0, tD.g)().vibration,
-         isPadInUse: eD.i
+           return "function" === typeof(null === JI || void 0 === JI ? void 0 : JI.playEffect) ? JI : null
+         })(EI.e.getActiveGamepad()),
+         isVibrationOn: () => (0, kI.i)().vibration,
+         isPadInUse: eI.n
```

#### 238. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3060-L3064` → after: `L3060-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3060-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3060-L3064) · [Before (L3060-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3060-L3064)

```diff
-     var us = FD(11400),
-       ps = FD(5698),
-       zs = FD(770),
-       ts = FD(27),
-       es = FD(1186);
+     var Mr = iI(11760),
+       ur = iI(5944),
+       xr = iI(822),
+       kr = iI(32),
+       er = iI(1259);
```

#### 239. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3074` → after: `L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3074) · [Before (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3074)

```diff
-         return null === FD || this.deps.readReportedVisitId() === FD ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(FD), this.deps.Bj(JD, this.deps.getInputType()), "reported") : "notReady"
+         return null === iI || this.deps.readReportedVisitId() === iI ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(iI), this.deps.qx(JI, this.deps.getInputType()), "reported") : "notReady"
```

#### 240. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3078-L3081` → after: `L3078-L3081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3078-L3081) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3078-L3081)

```diff
-     var rs = FD(1748),
-       Gs = FD(2481),
-       Bs = FD(1855),
-       Ls = FD(1495);
+     var Lr = iI(1857),
+       Xr = iI(2421),
+       Hr = iI(2002),
+       qr = iI(1612);
```

#### 241. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3083` → after: `L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3083) · [Before (L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3083)

```diff
-         translationKey: `controller:${DD}`
+         translationKey: `controller:${II}`
```

#### 242. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3145-L3146` → after: `L3145-L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3145-L3146) · [Before (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3145-L3146)

```diff
-         const kD = null !== (FD = ns[DD][JD]) && void 0 !== FD ? FD : fs[JD];
-         return "string" === typeof kD ? kD : (0, sD.B)(Ls.g.get().getCurrentLanguageCode(), kD.translationKey)
+         const pI = null !== (iI = Kr[II][JI]) && void 0 !== iI ? iI : Zr[JI];
+         return "string" === typeof pI ? pI : (0, rI.x)(qr.i.get().getCurrentLanguageCode(), pI.translationKey)
```

#### 243. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3154-L3155` → after: `L3154-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3154-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3154-L3155) · [Before (L3154-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3154-L3155)

```diff
-         const sD = (0, eD.A)(),
-           UD = null !== FD && void 0 !== FD ? FD : sD,
+         const rI = (0, eI.E)(),
+           mI = null !== iI && void 0 !== iI ? iI : rI,
```

#### 244. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3162-L3163` → after: `L3162-L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3162-L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3162-L3163) · [Before (L3162-L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3162-L3163)

```diff
-             "--pad-glyph-mask": `url(${xD})`,
-             "--pad-glyph-aspect": (0, us.e)(UD, JD)
+             "--pad-glyph-mask": `url(${EI})`,
+             "--pad-glyph-aspect": (0, Mr.c)(mI, JI)
```

#### 245. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3167` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3167) · [Before (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3167)

```diff
-     var cs = FD(2677);
+     var nr = iI(2640);
```

#### 246. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3174` → after: `L3174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3174) · [Before (L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3174)

```diff
-       } = (0, sD.I)();
+       } = (0, rI.D)();
```

#### 247. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3183` → after: `L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3183) · [Before (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3183)

```diff
-           return (0, aD.jsx)(cs.d, {
+           return (0, tI.jsx)(nr.c, {
```

#### 248. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3186` → after: `L3186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3186) · [Before (L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3186)

```diff
-             }, ` ${JD.description}`] : [{
+             }, ` ${JI.description}`] : [{
```

#### 249. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3191` → after: `L3191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3191) · [Before (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3191)

```diff
-           return (0, aD.jsx)(cs.d, {
+           return (0, tI.jsx)(nr.c, {
```

#### 250. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3196` → after: `L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3196) · [Before (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3196)

```diff
-     var Zs = FD(11955);
+     var Fr = iI(12296);
```

#### 251. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3204` → after: `L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3204) · [Before (L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3204)

```diff
-           "--pad-drop-stack-hold": `${JD.holdMs}ms`
+           "--pad-drop-stack-hold": `${JI.holdMs}ms`
```

#### 252. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3211-L3214` → after: `L3211-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3211-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3211-L3214) · [Before (L3211-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3211-L3214)

```diff
-     var bs = FD(11971),
-       Ts = FD(11980),
-       is = FD(11984),
-       ms = FD(11969);
+     var Ar = iI(12325),
+       Vr = iI(12331),
+       br = iI(12335),
+       Wr = iI(12316);
```

#### 253. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3218` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3218) · [Before (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3218)

```diff
-         } = (0, uD.p)(["gameState"]), JD = (0, eD.w)(), [kD, sD] = (0, YD.useState)(!1), [UD, xD] = (0, YD.useState)(!1);
+         } = (0, wI.o)(["gameState"]), JI = (0, eI.C)(), [pI, rI] = (0, oI.useState)(!1), [mI, EI] = (0, oI.useState)(!1);
```

#### 254. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3225` → after: `L3225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3225) · [Before (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3225)

```diff
-           return Promise.all([FD.e(100), FD.e(122), FD.e(343), FD.e(344), FD.e(121), FD.e(313), FD.e(165)]).then((() => FD(43820))).then((DD => DD.startWasmPadGameplay)).then((FD => {
+           return Promise.all([iI.e(103), iI.e(125), iI.e(349), iI.e(350), iI.e(114), iI.e(319), iI.e(168)]).then((() => iI(44178))).then((II => II.startWasmPadGameplay)).then((iI => {
```

#### 255. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3251` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3251) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3251)

```diff
-         } = (0, sD.I)(), JD = (0, eD.w)(), {
+         } = (0, rI.D)(), JI = (0, eI.C)(), {
```

#### 256. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3254` → after: `L3254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3254) · [Before (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3254)

```diff
-         } = (0, uD.p)(["gameState", "isUiHidden"]), {
+         } = (0, wI.o)(["gameState", "isUiHidden"]), {
```

#### 257. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3256-L3257` → after: `L3256-L3257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3256-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3256-L3257) · [Before (L3256-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3256-L3257)

```diff
-         } = (0, tD.o)(), xD = (0, Zs.g)(), dD = (0, Zs.h)(), [pD, jD] = (0, YD.useState)(is.e);
-         return (0, Bs.f)(ms.s, jD), !JD || UD || kD || "inGame" !== FD || !xD && !pD ? null : (0, aD.jsxs)("div", {
+         } = (0, kI.o)(), EI = (0, Fr.h)(), gI = (0, Fr.l)(), [MI, xI] = (0, oI.useState)(br.b);
+         return (0, Hr.d)(Wr.m, xI), !JI || mI || pI || "inGame" !== iI || !EI && !MI ? null : (0, tI.jsxs)("div", {
```

#### 258. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3262` → after: `L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3262) · [Before (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3262)

```diff
-               glyph: (0, zD.l)("actionButton")
+               glyph: (0, uI.j)("actionButton")
```

#### 259. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3272` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3272) · [Before (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3272)

```diff
-               glyph: (0, zD.l)("pickBlock")
+               glyph: (0, uI.j)("pickBlock")
```

#### 260. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3282` → after: `L3282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3282) · [Before (L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3282)

```diff
-         } = (0, sD.I)(), JD = (0, eD.w)(), {
+         } = (0, rI.D)(), JI = (0, eI.C)(), {
```

#### 261. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3285-L3286` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3285-L3286) · [Before (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3285-L3286)

```diff
-         } = (0, uD.p)(["gameState", "isUiHidden"]), [UD, xD] = (0, YD.useState)(bs.e);
-         return (0, Bs.f)(ms.p, xD), JD && !kD && "inGame" === FD && UD ? (0, aD.jsxs)("div", {
+         } = (0, wI.o)(["gameState", "isUiHidden"]), [mI, EI] = (0, oI.useState)(Ar.e);
+         return (0, Hr.d)(Wr.l, EI), JI && !pI && "inGame" === iI && mI ? (0, tI.jsxs)("div", {
```

#### 262. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3298` → after: `L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3298) · [Before (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3298)

```diff
-         } = (0, sD.I)(), JD = (0, eD.w)(), {
+         } = (0, rI.D)(), JI = (0, eI.C)(), {
```

#### 263. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3301` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3301) · [Before (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3301)

```diff
-         } = (0, uD.p)(["gameState", "isUiHidden"]), {
+         } = (0, wI.o)(["gameState", "isUiHidden"]), {
```

#### 264. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3303-L3304` → after: `L3303-L3304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3303-L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3303-L3304) · [Before (L3303-L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3303-L3304)

```diff
-         } = (0, tD.o)(), [xD, dD] = (0, YD.useState)(Ts.c);
-         return (0, Bs.f)(ms.l, dD), JD && !kD && "inGame" === FD && xD ? (0, aD.jsxs)("div", {
+         } = (0, kI.o)(), [EI, gI] = (0, oI.useState)(Vr.d);
+         return (0, Hr.d)(Wr.k, gI), JI && !pI && "inGame" === iI && EI ? (0, tI.jsxs)("div", {
```

#### 265. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3307` → after: `L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3307) · [Before (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3307)

```diff
-             glyph: (0, zD.l)("attack")
+             glyph: (0, uI.j)("attack")
```

#### 266. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3313-L3316` → after: `L3313-L3316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3313-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3313-L3316) · [Before (L3313-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3313-L3316)

```diff
-     var Ns = FD(11990),
-       as = FD(4150),
-       Rs = FD(11377);
-     const Hs = DD => DD && !(0, Ns.e)(tF.e.get("shopInfo")),
+     var sr = iI(12340),
+       tr = iI(4376),
+       Sr = iI(11739);
+     const Tr = II => II && !(0, sr.c)(ei.d.get("shopInfo")),
```

#### 267. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3318-L3320` → after: `L3318-L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3318-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3318-L3320) · [Before (L3318-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3318-L3320)

```diff
-         const DD = "inGame" === (0, uD.p)(["gameState"]).gameState;
-         return (0, as.j)("shopInfo", (() => {
-           (0, Rs.k)(Hs(DD))
+         const II = "inGame" === (0, wI.o)(["gameState"]).gameState;
+         return (0, tr.i)("shopInfo", (() => {
+           (0, Sr.g)(Tr(II))
```

#### 268. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3322` → after: `L3322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3322) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3322)

```diff
-           (0, Rs.k)(Hs(DD))
+           (0, Sr.g)(Tr(II))
```

#### 269. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3328` → after: `L3328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3328) · [Before (L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3328)

```diff
-         } = (0, sD.I)(), {
+         } = (0, rI.D)(), {
```

#### 270. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3331-L3332` → after: `L3331-L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3331-L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3331-L3332) · [Before (L3331-L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3331-L3332)

```diff
-         (0, eD.A)();
-         const FD = (0, NJ.k)();
+         (0, eI.E)();
+         const iI = (0, sJ.m)();
```

#### 271. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3334)

```diff
-           const DD = jD.e.register({
+           const II = xI.b.register({
```

#### 272. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3345-L3346` → after: `L3345-L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3345-L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3345-L3346) · [Before (L3345-L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3345-L3346)

```diff
-           const FD = (0, wD.k)((() => {
-               "inventory" !== jD.e.getActiveConsumerName() && sF.forgetSurface()
+           const iI = (0, vI.n)((() => {
+               "inventory" !== xI.b.getActiveConsumerName() && mi.forgetSurface()
```

#### 273. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3350` → after: `L3350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3350) · [Before (L3350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3350)

```diff
-               (0, eD.i)() && (0, OD.h)(JD) && JD.closest(fJ) && (0, wD.g)() && (0, wD.s)(JD)
+               (0, eI.n)() && (0, QI.g)(JI) && JI.closest(ZJ) && (0, vI.l)() && (0, vI.s)(JI)
```

#### 274. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3376` → after: `L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3376) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3376)

```diff
-                   glyph: (0, zD.l)(DD)
+                   glyph: (0, uI.j)(II)
```

#### 275. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3378` → after: `L3378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3378) · [Before (L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3378)

```diff
-                   children: DD(`controller:${sD}`)
+                   children: II(`controller:${rI}`)
```

#### 276. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3463` → after: `L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3463) · [Before (L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3463)

```diff
-         const FD = ((DD, JD) => [...Ws[DD], JD ? Qs : Os])(DD, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const iI = ((II, JI) => [...zr[II], JI ? Ur : Qr])(II, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 277. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3506)

```diff
-         return 1 === kD.length ? kD : DD
+         return 1 === pI.length ? pI : II
```

#### 278. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3508-L3509` → after: `L3508-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3508-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3508-L3509) · [Before (L3508-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3508-L3509)

```diff
-     var zU = FD(11833),
-       jU = FD(11999);
+     var um = iI(12192),
+       xm = iI(12351);
```

#### 279. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3525` → after: `L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3525) · [Before (L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3525)

```diff
-       eU = ["wp", "nameTag"],
+       em = ["gE", "nameTag"],
```

#### 280. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3528) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3528)

```diff
-         return JU(DD.page, "chat" === DD.kind ? jU.g.length : 0, JD)
+         return Jm(II.page, "chat" === II.kind ? xm.h.length : 0, JI)
```

#### 281. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3541` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3541) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3541)

```diff
-         (0, KF.g)(DD) ? (0, KF.d)().close(): (Ak.noteChosenStop(DD), DD.blur())
+         (0, oi.j)(II) ? (0, oi.d)().close(): (Jr.noteChosenStop(II), II.blur())
```

#### 282. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3564` → after: `L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3564) · [Before (L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3564)

```diff
-             (0, OD.e)(JD.target);
+             (0, QI.b)(JI.target);
```

#### 283. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3567` → after: `L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3567) · [Before (L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3567)

```diff
-             (0, OD.f)(JD.target, " ");
+             (0, QI.c)(JI.target, " ");
```

#### 284. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3570` → after: `L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3570) · [Before (L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3570)

```diff
-             (0, OD.f)(JD.target, "\n");
+             (0, QI.c)(JI.target, "\n");
```

#### 285. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3606` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3606) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3606)

```diff
-             (0, KF.g)(JD.target) && (0, KF.d)().selectNextChannel()
+             (0, oi.j)(JI.target) && (0, oi.d)().selectNextChannel()
```

#### 286. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3614)

```diff
-         this.host.hide(), (0, KF.g)(FD) ? (0, KF.d)().submit() : (Ak.noteChosenStop(FD), null === (DD = (JD = (0, KF.e)(FD)).submit) || void 0 === DD || DD.call(JD), document.activeElement === FD && FD.blur())
+         this.host.hide(), (0, oi.j)(iI) ? (0, oi.d)().submit() : (Jr.noteChosenStop(iI), null === (II = (JI = (0, oi.g)(iI)).submit) || void 0 === II || II.call(JI), document.activeElement === iI && iI.blur())
```

#### 287. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3628` → after: `L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3628) · [Before (L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3628)

```diff
-         (0, OD.f)(JD, pU(DD, FD, kD)), this.host.setState({
+         (0, QI.c)(JI, Mm(II, iI, pI)), this.host.setState({
```

#### 288. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3638-L3639` → after: `L3638-L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3638-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3638-L3639) · [Before (L3638-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3638-L3639)

```diff
-           FD && (JD.setSelectionRange(0, JD.value.length), (0, OD.f)(JD, FD))
-         } else jU.k.claim(performance.now()) && (this.host.hide(), (0, KF.d)().sendLine(this.phraseTexts[DD]))
+           iI && (JI.setSelectionRange(0, JI.value.length), (0, QI.c)(JI, iI))
+         } else xm.j.claim(performance.now()) && (this.host.hide(), (0, oi.d)().sendLine(this.phraseTexts[II]))
```

#### 289. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3642` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3642) · [Before (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3642)

```diff
-     var BU = FD(11854);
+     var Hm = iI(12222);
```

#### 290. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3653` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3653) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3653)

```diff
-         this.host = DD, this.editor = JD, this.lastDirection = null, this.navRepeat = new yD.b((0, hD.c)(LU)), this.commandRepeats = new Map(vs.filter((DD => {
+         this.host = II, this.editor = JI, this.lastDirection = null, this.navRepeat = new PI.c((0, DI.d)(qm)), this.commandRepeats = new Map(Or.filter((II => {
```

#### 291. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3662` → after: `L3662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3662) · [Before (L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3662)

```diff
-           return [JD, (0, hD.c)(SU)]
+           return [JI, (0, DI.d)(hm)]
```

#### 292. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3676` → after: `L3676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3676) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3676)

```diff
-           const FD = (0, zD.l)(UD),
+           const iI = (0, uI.j)(mI),
```

#### 293. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3680` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3680) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3680)

```diff
-         if (DD.wasPressed((0, zD.l)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (II.wasPressed((0, uI.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 294. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3688-L3690` → after: `L3688-L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3688-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3688-L3690) · [Before (L3688-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3688-L3690)

```diff
-         if (DD.wasPressed((0, zD.l)("keyboardClose"))) return void rU(JD);
-         const kD = (0, zD.l)("keyboardType");
-         if (DD.wasPressed(kD)) return jD.e.consumeButton(kD), void this.host.open(JD);
+         if (II.wasPressed((0, uI.j)("keyboardClose"))) return void Lm(JI);
+         const pI = (0, uI.j)("keyboardType");
+         if (II.wasPressed(pI)) return xI.b.consumeButton(pI), void this.host.open(JI);
```

#### 295. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3693-L3695` → after: `L3693-L3695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3693-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3693-L3695) · [Before (L3693-L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3693-L3695)

```diff
-         if (this.lastDirection = sD, !UD || (0, KF.g)(JD)) return;
-         const xD = (null === (FD = (0, zk.h)()) || void 0 === FD ? void 0 : FD.root.contains(JD)) || null !== JD.closest(".EntireInventoryWrapper");
-         rU(JD), xD && jD.e.handOffHeldInput()
+         if (this.lastDirection = rI, !mI || (0, oi.j)(JI)) return;
+         const EI = (null === (iI = (0, ep.f)()) || void 0 === iI ? void 0 : iI.root.contains(JI)) || null !== JI.closest(".EntireInventoryWrapper");
+         Lm(JI), EI && xI.b.handOffHeldInput()
```

#### 296. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3731` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3731) · [Before (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3731)

```diff
-         for (const JD of yD.z)
+         for (const JI of PI.x)
```

#### 297. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3733` → after: `L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3733) · [Before (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3733)

```diff
-         return (0, yD.db)((0, yD.k)(DD.leftStick, (0, tD.g)().moveDeadzone))
+         return (0, PI.bb)((0, PI.h)(II.leftStick, (0, kI.i)().moveDeadzone))
```

#### 298. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3749` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3749) · [Before (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3749)

```diff
-         JD && pD.h.zj(BU.d, DD.visible)
+         JI && MI.p.Mx(Hm.d, II.visible)
```

#### 299. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3757` → after: `L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3757) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3757)

```diff
-         const DD = jD.e.register({
+         const II = xI.b.register({
```

#### 300. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3759` → after: `L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3759) · [Before (L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3759)

```diff
-             isActive: () => this.state.visible || (0, OD.h)(document.activeElement),
+             isActive: () => this.state.visible || (0, QI.g)(document.activeElement),
```

#### 301. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3766` → after: `L3766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3766) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3766)

```diff
-             wakePressActs: DD => nU.includes(DD) || !this.state.visible && DD === (0, zD.l)("keyboardType")
+             wakePressActs: II => Km.includes(II) || !this.state.visible && II === (0, uI.j)("keyboardType")
```

#### 302. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3770` → after: `L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3770) · [Before (L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3770)

```diff
-             (0, OD.h)(JD) && (JD === this.pendingChatInput || (0, eD.i)() ? this.open(JD) : this.state.visible && JD !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, QI.g)(JI) && (JI === this.pendingChatInput || (0, eI.n)() ? this.open(JI) : this.state.visible && JI !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 303. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3778` → after: `L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3778) · [Before (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3778)

```diff
-             DD.isTrusted && this.state.visible && (DD => !DD.repeat && !qU.has(DD.key) && !(0, zU.e)(DD.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(DD.key))(DD) && this.hide()
+             II.isTrusted && this.state.visible && (II => !II.repeat && !ym.has(II.key) && !(0, um.b)(II.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(II.key))(II) && this.hide()
```

#### 304. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3787` → after: `L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3787) · [Before (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3787)

```diff
-         const UD = pD.h.subscribe(ms.c, (() => {
+         const mI = MI.p.subscribe(Wr.c, (() => {
```

#### 305. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3790` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3790) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3790)

```diff
-           xD = pD.h.subscribe(BU.g, (DD => {
+           EI = MI.p.subscribe(Hm.h, (II => {
```

#### 306. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3794` → after: `L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3794) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3794)

```diff
-           DD(), document.removeEventListener("focusin", JD, !0), document.removeEventListener("focusout", FD, !0), window.removeEventListener("keydown", kD, !0), window.removeEventListener("resize", sD), pD.h.unsubscribe(UD), pD.h.unsubscribe(xD), this.clearPendingChat(), this.hi … [truncated]
+           II(), document.removeEventListener("focusin", JI, !0), document.removeEventListener("focusout", iI, !0), window.removeEventListener("keydown", pI, !0), window.removeEventListener("resize", rI), MI.p.unsubscribe(mI), MI.p.unsubscribe(EI), this.clearPendingChat(), this.hi … [truncated]
```

#### 307. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3804` → after: `L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3804) · [Before (L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3804)

```diff
-         (0, OD.h)(DD) ? (document.activeElement !== DD && DD.focus(), document.activeElement === DD && this.open(DD)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", DD)
+         (0, QI.g)(II) ? (document.activeElement !== II && II.focus(), document.activeElement === II && this.open(II)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", II)
```

#### 308. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3809` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3809) · [Before (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3809)

```diff
-         this.restoreInputMode(), (0, OD.m)(DD), this.savedInputMode = DD.getAttribute("inputmode"), DD.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, QI.n)(II), this.savedInputMode = II.getAttribute("inputmode"), II.setAttribute("inputmode", "none");
```

#### 309. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3814-L3815` → after: `L3814-L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3814-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3814-L3815) · [Before (L3814-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3814-L3815)

```diff
-           kind: (0, KF.g)(DD) ? "chat" : null !== (JD = (0, KF.e)(DD).kind) && void 0 !== JD ? JD : null,
-           accentsFirst: (kD = Ls.g.get().getCurrentLanguageCode(), As.has(kD)),
+           kind: (0, oi.j)(II) ? "chat" : null !== (JI = (0, oi.g)(II).kind) && void 0 !== JI ? JI : null,
+           accentsFirst: (pI = qr.i.get().getCurrentLanguageCode(), Br.has(pI)),
```

#### 310. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3842` → after: `L3842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3842) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3842)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(DD) : (0, OD.h)(JD) && this.padInput.onHiddenFrame(DD, JD)
+         this.state.visible ? this.padInput.onVisibleFrame(II) : (0, QI.g)(JI) && this.padInput.onHiddenFrame(II, JI)
```

#### 311. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3858-L3860` → after: `L3858-L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3858-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3858-L3860) · [Before (L3858-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3858-L3860)

```diff
-     var cU = FD(12006),
-       CU = FD(5427),
-       ZU = FD(1530);
+     var nm = iI(12353),
+       Cm = iI(5678),
+       Fm = iI(1639);
```

#### 312. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3878` → after: `L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3878) · [Before (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3878)

```diff
-         wp: "controller:keyboardTargetBookTitle"
+         gE: "controller:keyboardTargetBookTitle"
```

#### 313. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3910` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3910) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3910)

```diff
-         } = (0, sD.I)(), FD = (() => {
+         } = (0, rI.D)(), iI = (() => {
```

#### 314. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3915-L3916` → after: `L3915-L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3915-L3916) · [Before (L3915-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3915-L3916)

```diff
-         })(), kD = (0, eD.w)(), UD = (0, YD.useRef)(null);
-         (0, tD.o)(), (0, eD.A)(), (0, YD.useEffect)((() => {
+         })(), pI = (0, eI.C)(), mI = (0, oI.useRef)(null);
+         (0, kI.o)(), (0, eI.E)(), (0, oI.useEffect)((() => {
```

#### 315. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3923` → after: `L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3923) · [Before (L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3923)

```diff
-         const xD = (0, cU.s)(),
+         const EI = (0, nm.t)(),
```

#### 316. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3926-L3927` → after: `L3926-L3927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3926-L3927) · [Before (L3926-L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3926-L3927)

```diff
-         const uD = null !== (DD = null === dD || void 0 === dD ? void 0 : dD.value) && void 0 !== DD ? DD : "",
-           pD = (0, jU.c)(uD, uD.startsWith("/") ? (0, CU.i)() : [], jU.g.length),
+         const wI = null !== (II = null === gI || void 0 === gI ? void 0 : gI.value) && void 0 !== II ? II : "",
+           MI = (0, xm.d)(wI, wI.startsWith("/") ? (0, Cm.e)() : [], xm.h.length),
```

#### 317. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3929` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3929) · [Before (L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3929)

```diff
-           yD = jD ? jU.g.map(((DD, JD) => {
+           PI = xI ? xm.h.map(((II, JI) => {
```

#### 318. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3931` → after: `L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3931) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3931)

```diff
-             return null !== (FD = pD[JD]) && void 0 !== FD ? FD : ""
+             return null !== (iI = MI[JI]) && void 0 !== iI ? iI : ""
```

#### 319. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3973` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3973) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3973)

```diff
-         return (0, aD.jsxs)(ZU.e, {
+         return (0, tI.jsxs)(Fm.d, {
```

#### 320. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3976` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3976) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3976)

```diff
-           className: ND()(KF.j, "top" === FD.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: sI()(oi.p, "top" === iI.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 321. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L3981)

```diff
-             "--pad-keyboard-height": `${FD.maxHeightPx}px`
+             "--pad-keyboard-height": `${iI.maxHeightPx}px`
```

#### 322. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4002` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4002) · [Before (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4002)

```diff
-                   children: (0, aD.jsxs)(ZU.e, {
+                   children: (0, tI.jsxs)(Fm.d, {
```

#### 323. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4030)

```diff
-                       glyph: (0, zD.l)(xD)
+                       glyph: (0, uI.j)(EI)
```

#### 324. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4057-L4058` → after: `L4057-L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4057-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4057-L4058) · [Before (L4057-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4057-L4058)

```diff
-         } = (0, OD.n)(JD), pD = "password" === JD.type ? "\u2022".repeat(xD.length) : xD;
-         return (0, aD.jsxs)(ZU.e, {
+         } = (0, QI.r)(JI), MI = "password" === JI.type ? "\u2022".repeat(EI.length) : EI;
+         return (0, tI.jsxs)(Fm.d, {
```

#### 325. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4086-L4087` → after: `L4086-L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4086-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4086-L4087) · [Before (L4086-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4086-L4087)

```diff
-     var MU = FD(1812),
-       NU = FD(6167);
+     var fm = iI(1928),
+       sm = iI(6454);
```

#### 326. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4090` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4090) · [Before (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4090)

```diff
-         return JD.map(zD.l)
+         return JI.map(uI.j)
```

#### 327. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4100-L4103` → after: `L4100-L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4100-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4100-L4103) · [Before (L4100-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4100-L4103)

```diff
-         const DD = pF.d.stack();
-         if (jF.b) return RU("leaderboard", (0, zF.n)(DD) && Jk() ? "controller:menusLobby" : "controller:menusClose");
-         const JD = (0, zF.y)(DD);
-         return (0, zF.f)(JD) ? RU("leaderboard", "controller:menusClose") : JD === dF.n.LOBBY_LEADERBOARD ? [] : RU("leaderboard", "controller:menusLobby")
+         const II = ui.b.stack();
+         if (ki.b) return Sm("leaderboard", (0, xi.l)(II) && pp() ? "controller:menusLobby" : "controller:menusClose");
+         const JI = (0, xi.r)(II);
+         return (0, xi.f)(JI) ? Sm("leaderboard", "controller:menusClose") : JI === wi.r.LOBBY_LEADERBOARD ? [] : Sm("leaderboard", "controller:menusLobby")
```

#### 328. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4115` → after: `L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4115) · [Before (L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4115)

```diff
-         const JD = (0, zk.h)(),
+         const JI = (0, ep.f)(),
```

#### 329. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4125` → after: `L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4125) · [Before (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4125)

```diff
-         } = DD.getBoundingClientRect(), xD = window.innerHeight - 8, dD = (0, NU.p)(xD, {
+         } = II.getBoundingClientRect(), EI = window.innerHeight - 8, gI = (0, sm.r)(EI, {
```

#### 330. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4133` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4133) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4133)

```diff
-           FD = DD ? `${Math.round(window.innerHeight-DD.getBoundingClientRect().top)}px` : "";
+           iI = II ? `${Math.round(window.innerHeight-II.getBoundingClientRect().top)}px` : "";
```

#### 331. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4139` → after: `L4139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4139) · [Before (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4139)

```diff
-         } = (0, sD.I)(), {
+         } = (0, rI.D)(), {
```

#### 332. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4141-L4142` → after: `L4141-L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4141-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4141-L4142) · [Before (L4141-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4141-L4142)

```diff
-         } = (0, tD.o)(), FD = (0, eD.w)(), [kD, UD] = (0, YD.useState)(!1), [xD, pD] = (0, YD.useState)([]), [hD, rD] = (0, YD.useState)(null), GD = (0, YD.useRef)(null), BD = (0, YD.useRef)(null);
-         (0, Bs.f)(BU.d, (DD => {
+         } = (0, kI.o)(), iI = (0, eI.C)(), [pI, mI] = (0, oI.useState)(!1), [EI, MI] = (0, oI.useState)([]), [DI, LI] = (0, oI.useState)(null), XI = (0, oI.useRef)(null), HI = (0, oI.useRef)(null);
+         (0, Hr.d)(Hm.d, (II => {
```

#### 333. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4144` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4144) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4144)

```diff
-         })), (0, Bs.f)(NU.n, (() => {
+         })), (0, Hr.d)(sm.n, (() => {
```

#### 334. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4155-L4156` → after: `L4155-L4156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4155-L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4155-L4156) · [Before (L4155-L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4155-L4156)

```diff
-                 const JD = jD.e.getActiveConsumerName(),
-                   FD = (0, NU.g)();
+                 const JI = xI.b.getActiveConsumerName(),
+                   iI = (0, sm.e)();
```

#### 335. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4158-L4159` → after: `L4158-L4159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4158-L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4158-L4159) · [Before (L4158-L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4158-L4159)

```diff
-                   const DD = (0, zD.l)(FD),
-                     JD = "emoteWheel" === FD && "wheel" === (0, tD.g)().emoteButton || !(0, yD.G)(jD.e.getLastFrame().values, DD) ? {
+                   const II = (0, uI.j)(iI),
+                     JI = "emoteWheel" === iI && "wheel" === (0, kI.i)().emoteButton || !(0, PI.C)(xI.b.getLastFrame().values, II) ? {
```

#### 336. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4167` → after: `L4167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4167) · [Before (L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4167)

```diff
-                     glyphs: [(0, zD.z)(DD)],
+                     glyphs: [(0, uI.y)(II)],
```

#### 337. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4174-L4175` → after: `L4174-L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4174-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4174-L4175) · [Before (L4174-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4174-L4175)

```diff
-                 const kD = (0, zk.h)();
-                 if (!kD || "focus" !== JD && "cursor" !== JD) return (0, NU.d)(zD.l);
+                 const pI = (0, ep.f)();
+                 if (!pI || "focus" !== JI && "cursor" !== JI) return (0, sm.b)(uI.j);
```

#### 338. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4206` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4206) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4206)

```diff
-                 rD && (0, bk.e)(rD) ? sD.push({
+                 LI && (0, Wp.b)(LI) ? rI.push({
```

#### 339. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4209` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4209) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4209)

```diff
-                 }) : rD && (0, vD.I)(rD) ? sD.push({
+                 }) : LI && (0, OI.D)(LI) ? rI.push({
```

#### 340. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4231` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4231) · [Before (L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4231)

```diff
-                 }), sD.push(...RU("pause", jF.b ? "general:menu" : "controller:menusSettings")), sD.push(...RU("leaderboard", "controller:menusNotifications"))), "inGame" === uD.e.get("gameState") && "popup" !== kD.layer.kind && (0, uF.x)() && sD.push(...HU()), sD.push({
+                 }), rI.push(...Sm("pause", ki.b ? "general:menu" : "controller:menusSettings")), rI.push(...Sm("leaderboard", "controller:menusNotifications"))), "inGame" === wI.d.get("gameState") && "popup" !== pI.layer.kind && (0, Mi.w)() && rI.push(...Tm()), rI.push({
```

#### 341. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4237` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4237) · [Before (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4237)

```diff
-               kD = ((DD, JD) => `${DD.map((DD=>`${DD.glyphs.join("+")}:${DD.labelKey}`)).join("|")}@${JD}`)(JD, FD);
+               pI = ((II, JI) => `${II.map((II=>`${II.glyphs.join("+")}:${II.labelKey}`)).join("|")}@${JI}`)(JI, iI);
```

#### 342. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4271-L4272` → after: `L4271-L4272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4271-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4271-L4272) · [Before (L4271-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4271-L4272)

```diff
-     var XU = FD(2484);
-     const wU = [WD.d, "label", "[data-pad-slider]"].join(","),
+     var lm = iI(2424);
+     const zm = [zI.e, "label", "[data-pad-slider]"].join(","),
```

#### 343. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4279` → after: `L4279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4279) · [Before (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4279)

```diff
-           const FD = document.documentElement.classList.contains(eD.r) ? JD[JD.length - 1] : void 0;
+           const iI = document.documentElement.classList.contains(eI.u) ? JI[JI.length - 1] : void 0;
```

#### 344. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4307` → after: `L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4307) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4307)

```diff
-           })) && iD(FD, DD, JD) ? FD : null
+           })) && bI(iI, II, JI) ? iI : null
```

#### 345. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4316` → after: `L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4316) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4316)

```diff
-           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
+           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
```

#### 346. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4322` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4322) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4322)

```diff
-           const DD = jD.e.register({
+           const II = xI.b.register({
```

#### 347. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4331` → after: `L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4331) · [Before (L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4331)

```diff
-               wakePressActs: DD => (0, jD.f)(DD) || DD === (0, zD.l)("menuConfirm") && (0, vD.J)((0, eD.d)())
+               wakePressActs: II => (0, xI.e)(II) || II === (0, uI.j)("menuConfirm") && (0, OI.G)((0, eI.e)())
```

#### 348. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4333` → after: `L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4333) · [Before (L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4333)

```diff
-             JD = (0, zk.i)((DD => {
+             JI = (0, ep.g)((II => {
```

#### 349. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4337` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4337) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4337)

```diff
-             FD = pD.h.subscribe("appManagerUpdated|activeInputDevice", (DD => {
+             iI = MI.p.subscribe("appManagerUpdated|activeInputDevice", (II => {
```

#### 350. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4341` → after: `L4341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4341) · [Before (L4341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4341)

```diff
-             DD(), JD(), pD.h.unsubscribe(FD), this.deactivate()
+             II(), JI(), MI.p.unsubscribe(iI), this.deactivate()
```

#### 351. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4348` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4348) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4348)

```diff
-           return this.active && !this.hidden && (0, eD.i)()
+           return this.active && !this.hidden && (0, eI.n)()
```

#### 352. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4357` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4357) · [Before (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4357)

```diff
-           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.zj()
+           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Mx()
```

#### 353. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4378` → after: `L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4378) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4378)

```diff
-           }, this.zj())
+           }, this.Mx())
```

#### 354. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4381` → after: `L4381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4381) · [Before (L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4381)

```diff
-           const JD = (0, zk.h)();
+           const JI = (0, ep.f)();
```

#### 355. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4385-L4388` → after: `L4385-L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4385-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4385-L4388) · [Before (L4385-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4385-L4388)

```diff
-           const FD = DD.wokeDevice ? (0, eD.d)() : null;
-           if (FD && this.jumpTo(FD), !(0, eD.i)()) return void this.hide();
-           const kD = (0, zD.l)("menuToggleCursor");
-           if (DD.wasPressed(kD)) return jD.e.consumeButton(kD), void Sk(this.getHandoff(null));
+           const iI = II.wokeDevice ? (0, eI.e)() : null;
+           if (iI && this.jumpTo(iI), !(0, eI.n)()) return void this.hide();
+           const pI = (0, uI.j)("menuToggleCursor");
+           if (II.wasPressed(pI)) return xI.b.consumeButton(pI), void yp(this.getHandoff(null));
```

#### 356. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4390-L4393` → after: `L4390-L4393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4390-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4390-L4393) · [Before (L4390-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4390-L4393)

```diff
-           const sD = (0, zD.l)("menuConfirm"),
-             UD = (0, zD.l)("menuSecondary");
-           if (DD.wasPressed((0, zD.l)("menuBack"))) return (0, vD.l)(JD.root) || (0, vD.e)(JD.root) || (0, zk.e)(), void this.zj();
-           if (xk(null, DD, JD)) return DD.wasReleased(sD) && this.press && (this.updateHit(!1), this.updateConfirm(DD, sD)), void this.zj();
+           const rI = (0, uI.j)("menuConfirm"),
+             mI = (0, uI.j)("menuSecondary");
+           if (II.wasPressed((0, uI.j)("menuBack"))) return (0, OI.l)(JI.root) || (0, OI.f)(JI.root) || (0, ep.d)(), void this.Mx();
+           if (wp(null, II, JI)) return II.wasReleased(rI) && this.press && (this.updateHit(!1), this.updateConfirm(II, rI)), void this.Mx();
```

#### 357. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4405` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4405) · [Before (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4405)

```diff
-             dD = (0, tD.g)().moveDeadzone,
+             gI = (0, kI.i)().moveDeadzone,
```

#### 358. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4407` → after: `L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4407) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4407)

```diff
-               const FD = (0, yD.k)(DD, SD(JD));
+               const iI = (0, PI.h)(II, hI(JI));
```

#### 359. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4413` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4413) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4413)

```diff
-             if (!uD && !qD(DD.rightStick) && !JD && !FD && !DD.wokeDevice) return void this.zj();
+             if (!wI && !yI(II.rightStick) && !JI && !iI && !II.wokeDevice) return void this.Mx();
```

#### 360. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4416` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4416) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4416)

```diff
-             }, DD.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.zj()
+             }, II.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Mx()
```

#### 361. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4425` → after: `L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4425) · [Before (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4425)

```diff
-             cursorSpeedPercent: (0, tD.g)().cursorSpeed,
+             cursorSpeedPercent: (0, kI.i)().cursorSpeed,
```

#### 362. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4434` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4434) · [Before (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4434)

```diff
-           (hD || rD || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(hD), this.updateConfirm(DD, sD), this.updateSecondary(DD, UD), this.updateScroll(DD, JD), this.zj()
+           (DI || LI || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(DI), this.updateConfirm(II, rI), this.updateSecondary(II, mI), this.updateScroll(II, JI), this.Mx()
```

#### 363. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4440` → after: `L4440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4440) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4440)

```diff
-               key: (0, zk.o)(DD.layer),
+               key: (0, ep.k)(II.layer),
```

#### 364. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4460` → after: `L4460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4460) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4460)

```diff
-           const kD = null !== FD && void 0 !== FD ? FD : Ak.pickInitial(JD.root, {
+           const pI = null !== iI && void 0 !== iI ? iI : Jr.pickInitial(JI.root, {
```

#### 365. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4475` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4475) · [Before (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4475)

```diff
-             kD = FD && DD.order <= this.layerOrder ? FD : Ak.getLayerStartPoint(DD.root);
+             pI = iI && II.order <= this.layerOrder ? iI : Jr.getLayerStartPoint(II.root);
```

#### 366. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4482)

```diff
-             element: null !== (JD = this.interactive) && void 0 !== JD ? JD : this.findDraggedSliderNearby(),
+             element: null !== (JI = this.interactive) && void 0 !== JI ? JI : this.findDraggedSliderNearby(),
```

#### 367. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4493` → after: `L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4493) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4493)

```diff
-           return FD >= JD.top - 40 && FD <= JD.bottom + 40 ? DD : null
+           return iI >= JI.top - 40 && iI <= JI.bottom + 40 ? II : null
```

#### 368. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4497-L4498` → after: `L4497-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4497-L4498) · [Before (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4497-L4498)

```diff
-           const JD = yD.z.find((JD => DD.wasPressed(JD)));
-           return !!JD && (FD = this.getHandoff(JD), rk = tk(FD), yk = null, Gk.lock(), jD.e.handOffHeldInput(), !0);
+           const JI = PI.x.find((JI => II.wasPressed(JI)));
+           return !!JI && (iI = this.getHandoff(JI), qp = Dp(iI), Xp = null, hp.lock(), xI.b.handOffHeldInput(), !0);
```

#### 369. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4512` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4512) · [Before (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4512)

```diff
-           const FD = (0, tD.g)().cursorMagnetism && !(0, XU.g)(DD) && !DD.closest("[data-pad-slider]"),
+           const iI = (0, kI.i)().cursorMagnetism && !(0, lm.g)(II) && !II.closest("[data-pad-slider]"),
```

#### 370. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4526` → after: `L4526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4526) · [Before (L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4526)

```diff
-             kD = FD && !(0, GD.k)(FD) && (DD => {
+             pI = iI && !(0, XI.p)(iI) && (II => {
```

#### 371. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4528` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4528) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4528)

```diff
-               const FD = (0, zk.h)();
+               const iI = (0, ep.f)();
```

#### 372. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4530-L4531` → after: `L4530-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4530-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4530-L4531) · [Before (L4530-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4530-L4531)

```diff
-             })(FD) ? FD : null;
-           if (kD !== this.hit) return (0, vD.q)(this.hit, kD, JD), this.hit = kD, void this.setInteractive(kD ? (DD => {
+             })(iI) ? iI : null;
+           if (pI !== this.hit) return (0, OI.t)(this.hit, pI, JI), this.hit = pI, void this.setInteractive(pI ? (II => {
```

#### 373. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4535` → after: `L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4535) · [Before (L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4535)

```diff
-               const DD = null !== (FD = null === (kD = JD.parentElement) || void 0 === kD ? void 0 : kD.closest("[data-pad-focusable]")) && void 0 !== FD ? FD : JD;
+               const II = null !== (iI = null === (pI = JI.parentElement) || void 0 === pI ? void 0 : pI.closest("[data-pad-focusable]")) && void 0 !== iI ? iI : JI;
```

#### 374. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4553` → after: `L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4553) · [Before (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4553)

```diff
-           DD && kD && (0, vD.q)(kD, kD, JD)
+           II && pI && (0, OI.t)(pI, pI, JI)
```

#### 375. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4563` → after: `L4563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4563) · [Before (L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4563)

```diff
-           this.hit && (0, vD.q)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
+           this.hit && (0, OI.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
```

#### 376. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4570` → after: `L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4570) · [Before (L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4570)

```diff
-           if (!DD || (0, vD.I)(DD)) return {
+           if (!II || (0, OI.D)(II)) return {
```

#### 377. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4573) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4573)

```diff
-           const JD = (0, bk.e)(DD),
+           const JI = (0, Wp.b)(II),
```

#### 378. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4579` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4579) · [Before (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4579)

```diff
-           } : ((0, vD.r)(DD, this.getPoint()), {
+           } : ((0, OI.v)(II, this.getPoint()), {
```

#### 379. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4608-L4609` → after: `L4608-L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4608-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4608-L4609) · [Before (L4608-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4608-L4609)

```diff
-             const DD = null !== UD && void 0 !== UD ? UD : FD.target.isConnected ? FD.target : null;
-             DD && (0, vD.t)(DD, sD);
+             const II = null !== mI && void 0 !== mI ? mI : iI.target.isConnected ? iI.target : null;
+             II && (0, OI.w)(II, rI);
```

#### 380. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4615` → after: `L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4615) · [Before (L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4615)

```diff
-             JD && (Ak.noteCursorActivation(JD), (0, GD.g)(JD, new MouseEvent("click", (0, vD.T)(sD, 0, 0))), (0, vD.h)(JD), (0, vD.P)(JD) && (0, vD.M)(JD))
+             JI && (Jr.noteCursorActivation(JI), (0, XI.d)(JI, new MouseEvent("click", (0, OI.Q)(rI, 0, 0))), (0, OI.j)(JI), (0, OI.M)(JI) && (0, OI.K)(JI))
```

#### 381. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4620-L4621` → after: `L4620-L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4620-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4620-L4621) · [Before (L4620-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4620-L4621)

```diff
-           const kD = null !== (DD = null === (JD = this.hit) || void 0 === JD ? void 0 : JD.closest("[data-pad-repeat]")) && void 0 !== DD ? DD : null;
-           this.repeatStop = kD, this.repeatKey = null !== (FD = null === kD || void 0 === kD ? void 0 : kD.getAttribute("data-pad-repeat")) && void 0 !== FD ? FD : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
+           const pI = null !== (II = null === (JI = this.hit) || void 0 === JI ? void 0 : JI.closest("[data-pad-repeat]")) && void 0 !== II ? II : null;
+           this.repeatStop = pI, this.repeatKey = null !== (iI = null === pI || void 0 === pI ? void 0 : pI.getAttribute("data-pad-repeat")) && void 0 !== iI ? iI : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
```

#### 382. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4627` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4627) · [Before (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4627)

```diff
-           DD.isConnected && !(0, WD.t)(DD) && DD.getAttribute("data-pad-repeat") === this.repeatKey && JD && DD.contains(JD) ? DD.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ak.noteCursorActivation(DD), (0, GD.g … [truncated]
+           II.isConnected && !(0, zI.t)(II) && II.getAttribute("data-pad-repeat") === this.repeatKey && JI && II.contains(JI) ? II.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Jr.noteCursorActivation(II), (0, XI.d … [truncated]
```

#### 383. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4633` → after: `L4633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4633) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4633)

```diff
-           "slider" === DD.kind && DD.adjuster.endDrag(), "pointer" === DD.kind && DD.target.isConnected && (0, vD.t)(DD.target, this.getPoint())
+           "slider" === II.kind && II.adjuster.endDrag(), "pointer" === II.kind && II.target.isConnected && (0, OI.w)(II.target, this.getPoint())
```

#### 384. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4687` → after: `L4687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4687) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4687)

```diff
-           JD = (0, eD.w)();
+           JI = (0, eI.C)();
```

#### 385. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4707` → after: `L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4707) · [Before (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4707)

```diff
-                 return null !== JD && void 0 !== JD && JD.isConnected ? JD : null
+                 return null !== JI && void 0 !== JI && JI.isConnected ? JI : null
```

#### 386. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4710` → after: `L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4710) · [Before (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4710)

```diff
-               const dD = null !== (JD = null === sD || void 0 === sD ? void 0 : sD.closest("[data-pad-reticle-box]")) && void 0 !== JD ? JD : sD;
+               const gI = null !== (JI = null === rI || void 0 === rI ? void 0 : rI.closest("[data-pad-reticle-box]")) && void 0 !== JI ? JI : rI;
```

#### 387. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4745` → after: `L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4745) · [Before (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4745)

```diff
-         DD.style.transform = `translate3d(${JD.x}px, ${JD.y}px, 0)`, DD.classList.toggle("Visible", JD.visible), DD.classList.toggle("Pressed", JD.pressed)
+         II.style.transform = `translate3d(${JI.x}px, ${JI.y}px, 0)`, II.classList.toggle("Visible", JI.visible), II.classList.toggle("Pressed", JI.pressed)
```

#### 388. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4778` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4778) · [Before (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4778)

```diff
-             return (0, zk.k)({
+             return (0, ep.h)({
```

#### 389. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4789` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4789) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4789)

```diff
-                     return null !== (FD = [...DD.querySelectorAll("button")].find((DD => !DD.matches(".fc-cta-consent")))) && void 0 !== FD ? FD : null
+                     return null !== (iI = [...II.querySelectorAll("button")].find((II => !II.matches(".fc-cta-consent")))) && void 0 !== iI ? iI : null
```

#### 390. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4807-L4808` → after: `L4807-L4808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4807-L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4807-L4808) · [Before (L4807-L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4807-L4808)

```diff
-           FD = xD.f.onFrame((() => {
-             const DD = (0, eD.i)() ? (0, zk.h)() : null,
+           iI = EI.e.onFrame((() => {
+             const II = (0, eI.n)() ? (0, ep.f)() : null,
```

#### 391. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4821` → after: `L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4821) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4821)

```diff
-           const DD = (0, GD.j)(document.body),
+           const II = (0, XI.l)(document.body),
```

#### 392. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4831` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4831) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4831)

```diff
-         } = (0, tD.o)(), JD = (0, MU.w)() && DD;
+         } = (0, kI.o)(), JI = (0, fm.D)() && II;
```

#### 393. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4840-L4843` → after: `L4840-L4843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4840-L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4840-L4843) · [Before (L4840-L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4840-L4843)

```diff
-     var jx = FD(12013),
-       tx = FD(12038),
-       ex = FD(12024);
-     FD(12079);
+     var kE = iI(12358),
+       eE = iI(12385),
+       PE = iI(12363);
+     iI(12420);
```

#### 394. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4852` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4852) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4852)

```diff
-           dD((0, ex.E)(DD, JD, xD.current))
+           gI((0, PE.D)(II, JI, EI.current))
```

#### 395. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4854-L4856` → after: `L4854-L4856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4854-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4854-L4856) · [Before (L4854-L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4854-L4856)

```diff
-         return (0, YD.useLayoutEffect)((() => (JD(FD), (0, NU.u)(DD, FD), pD.h.zj(NU.n), () => {
-           JD(!1), (0, NU.u)(DD, !1), pD.h.zj(NU.n)
-         })), [FD, DD, JD]), (0, Bs.f)("appManagerUpdated|activeInputDevice", (DD => {
+         return (0, oI.useLayoutEffect)((() => (JI(iI), (0, sm.t)(II, iI), MI.p.Mx(sm.n), () => {
+           JI(!1), (0, sm.t)(II, !1), MI.p.Mx(sm.n)
+         })), [iI, II, JI]), (0, Hr.d)("appManagerUpdated|activeInputDevice", (II => {
```

#### 396. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4858` → after: `L4858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4858) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4858)

```diff
-         })), (0, Bs.f)("appManagerUpdated|gameState", (DD => {
+         })), (0, Hr.d)("appManagerUpdated|gameState", (II => {
```

#### 397. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4860-L4861` → after: `L4860-L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4860-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4860-L4861) · [Before (L4860-L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4860-L4861)

```diff
-         })), (0, Bs.f)("appManagerUpdated|menuStack", (() => {
-           (0, uF.t)() && uD()
+         })), (0, Hr.d)("appManagerUpdated|menuStack", (() => {
+           (0, Mi.v)() && wI()
```

#### 398. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4889-L4890` → after: `L4889-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4889-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4889-L4890) · [Before (L4889-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4889-L4890)

```diff
-               width: 2 * ex.r + "rem",
-               height: 2 * ex.r + "rem"
+               width: 2 * PE.s + "rem",
+               height: 2 * PE.s + "rem"
```

#### 399. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4894` → after: `L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4894) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4894)

```diff
-               viewBox: `0 0 ${ex.o} ${ex.o}`,
+               viewBox: `0 0 ${PE.m} ${PE.m}`,
```

#### 400. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4896` → after: `L4896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4896) · [Before (L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4896)

```diff
-                 d: (0, ex.v)(DD, FD, ex.f, ex.i, ex.l),
+                 d: (0, PE.u)(II, iI, PE.d, PE.h, PE.i),
```

#### 401. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4904-L4906` → after: `L4904-L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4904-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4904-L4906) · [Before (L4904-L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4904-L4906)

```diff
-                 cx: ex.f,
-                 cy: ex.f,
-                 r: ex.l
+                 cx: PE.d,
+                 cy: PE.d,
+                 r: PE.i
```

#### 402. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4909-L4911` → after: `L4909-L4911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4909-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4909-L4911) · [Before (L4909-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4909-L4911)

```diff
-                 cx: ex.f,
-                 cy: ex.f,
-                 r: ex.i
+                 cx: PE.d,
+                 cy: PE.d,
+                 r: PE.h
```

#### 403. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4914` → after: `L4914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4914) · [Before (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4914)

```diff
-                 d: (0, ex.v)(kD, FD, ex.f, ex.i, ex.l)
+                 d: (0, PE.u)(pI, iI, PE.d, PE.h, PE.i)
```

#### 404. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4917` → after: `L4917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4917) · [Before (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4917)

```diff
-               const JD = (0, ex.B)(DD, FD);
+               const JI = (0, PE.y)(II, iI);
```

#### 405. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4923-L4924` → after: `L4923-L4924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4923-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4923-L4924) · [Before (L4923-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4923-L4924)

```diff
-                   left: `calc(50% + ${ex.e*Math.cos(JD)}rem)`,
-                   top: `calc(50% + ${ex.e*Math.sin(JD)}rem)`
+                   left: `calc(50% + ${PE.b*Math.cos(JI)}rem)`,
+                   top: `calc(50% + ${PE.b*Math.sin(JI)}rem)`
```

#### 406. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4937` → after: `L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4937) · [Before (L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4937)

```diff
-       rx = jU.g.length,
+       XE = xm.h.length,
```

#### 407. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4941-L4944` → after: `L4941-L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4941-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4941-L4944) · [Before (L4941-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4941-L4944)

```diff
-         } = (0, sD.I)(), JD = yx("chat", YF.n), FD = (0, cU.s)(), kD = (0, cU.o)(), UD = DD => void 0 !== kD[jU.g[DD]];
-         return (0, Bs.f)(YF.m, (() => {
-           JD.open || (0, jx.d)() || (0, tx.o)() || "inGame" !== uD.e.get("gameState") || (0, uF.t)() || !(0, KF.d)() || JD.show()
-         })), (0, Bs.f)(YF.e, (DD => {
+         } = (0, rI.D)(), JI = DE("chat", si.r), iI = (0, nm.t)(), pI = (0, nm.s)(), mI = II => void 0 !== pI[xm.h[II]];
+         return (0, Hr.d)(si.o, (() => {
+           JI.open || (0, kE.g)() || (0, eE.r)() || "inGame" !== wI.d.get("gameState") || (0, Mi.v)() || !(0, oi.d)() || JI.show()
+         })), (0, Hr.d)(si.h, (II => {
```

#### 408. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4946` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4946) · [Before (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4946)

```diff
-         })), (0, Bs.f)(YF.j, (() => {
+         })), (0, Hr.d)(si.n, (() => {
```

#### 409. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4950-L4951` → after: `L4950-L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4950-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4950-L4951) · [Before (L4950-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4950-L4951)

```diff
-           null !== kD ? jU.k.claim(performance.now()) && (JD.close(), null === (DD = (0, KF.d)()) || void 0 === DD || DD.sendLine(FD[kD])) : JD.close()
-         })), (0, Bs.f)(YF.f, JD.close), JD.open ? (0, aD.jsx)(hx, {
+           null !== pI ? xm.j.claim(performance.now()) && (JI.close(), null === (II = (0, oi.d)()) || void 0 === II || II.sendLine(iI[pI])) : JI.close()
+         })), (0, Hr.d)(si.k, JI.close), JI.open ? (0, tI.jsx)(LE, {
```

#### 410. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4967-L4970` → after: `L4967-L4970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4967-L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4967-L4970) · [Before (L4967-L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4967-L4970)

```diff
-         } = (0, sD.I)(), JD = yx("actionButton", tx.r), [FD, kD] = (0, YD.useState)([]);
-         if ((0, Bs.f)(tx.l, (DD => {
-             JD.open || (0, jx.d)() || (0, YF.c)() || "inGame" !== uD.e.get("gameState") || (0, uF.t)() || (kD(DD), JD.show())
-           })), (0, Bs.f)(tx.e, (DD => {
+         } = (0, rI.D)(), JI = DE("actionButton", eE.t), [iI, pI] = (0, oI.useState)([]);
+         if ((0, Hr.d)(eE.l, (II => {
+             JI.open || (0, kE.g)() || (0, si.e)() || "inGame" !== wI.d.get("gameState") || (0, Mi.v)() || (pI(II), JI.show())
+           })), (0, Hr.d)(eE.c, (II => {
```

#### 411. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4972` → after: `L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4972) · [Before (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4972)

```diff
-           })), (0, Bs.f)(tx.j, (() => {
+           })), (0, Hr.d)(eE.h, (() => {
```

#### 412. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4975-L4976` → after: `L4975-L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4975-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4975-L4976) · [Before (L4975-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4975-L4976)

```diff
-             JD.close(), null !== DD && pD.h.zj(tx.n, FD[DD])
-           })), (0, Bs.f)(tx.h, JD.close), !JD.open) return null;
+             JI.close(), null !== II && MI.p.Mx(eE.n, iI[II])
+           })), (0, Hr.d)(eE.g, JI.close), !JI.open) return null;
```

#### 413. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4994` → after: `L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4994) · [Before (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4994)

```diff
-     var Lx = FD(105);
+     var hE = iI(114);
```

#### 414. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4997-L4998` → after: `L4997-L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4997-L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L4997-L4998) · [Before (L4997-L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L4997-L4998)

```diff
-         const FD = (0, GD.j)(document.getElementById("root")),
-           kD = (0, eD.e)(),
+         const iI = (0, XI.l)(document.getElementById("root")),
+           pI = (0, eI.i)(),
```

#### 415. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5000` → after: `L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5000) · [Before (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5000)

```diff
-             const DD = [pD.h.subscribe(ks.h, (() => {
+             const II = [MI.p.subscribe(rr.f, (() => {
```

#### 416. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5002)

```diff
-               })), pD.h.subscribe("damagedByOtherPlayer", (0, Fs.l)((() => {
+               })), MI.p.subscribe("damagedByOtherPlayer", (0, pr.j)((() => {
```

#### 417. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5004` → after: `L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5004) · [Before (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5004)

```diff
-               }))), pD.h.subscribe("yourAttackHit", (0, Fs.l)((DD => {
+               }))), MI.p.subscribe("yourAttackHit", (0, pr.j)((II => {
```

#### 418. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5010` → after: `L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5010) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5010)

```diff
-               JD = xD.f.onActivePadChanged((DD => {
+               JI = EI.e.onActivePadChanged((II => {
```

#### 419. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5014` → after: `L5014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5014) · [Before (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5014)

```diff
-               for (const JD of DD) pD.h.unsubscribe(JD);
+               for (const JI of II) MI.p.unsubscribe(JI);
```

#### 420. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5023-L5024` → after: `L5023-L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5023-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5023-L5024) · [Before (L5023-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5023-L5024)

```diff
-                 const DD = ts.l.getItem(hs);
-                 return "string" === typeof DD ? DD : null
+                 const II = kr.k.getItem(Dr);
+                 return "string" === typeof II ? II : null
```

#### 421. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5027` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5027) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5027)

```diff
-                 ts.l.setItem(hs, DD)
+                 kr.k.setItem(Dr, II)
```

#### 422. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5029` → after: `L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5029) · [Before (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5029)

```diff
-               isPadActive: eD.i,
+               isPadActive: eI.n,
```

#### 423. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5032` → after: `L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5032) · [Before (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5032)

```diff
-                 return null !== (DD = null === (JD = xD.f.getActivePad()) || void 0 === JD ? void 0 : JD.family) && void 0 !== DD ? DD : null
+                 return null !== (II = null === (JI = EI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : null
```

#### 424. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5036) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5036)

```diff
-               Bj: ps.logControllerUsedToGtag
+               qx: ur.logControllerUsedToGtag
```

#### 425. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5045` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5045) · [Before (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5045)

```diff
-               sD = pD.h.subscribe("appManagerUpdated|activeInputDevice", (() => {
+               rI = MI.p.subscribe("appManagerUpdated|activeInputDevice", (() => {
```

#### 426. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5052` → after: `L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5052) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5052)

```diff
-               pD.h.unsubscribe(sD), UD(), null !== FD && clearTimeout(FD)
+               MI.p.unsubscribe(rI), mI(), null !== iI && clearTimeout(iI)
```

#### 427. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5055-L5057` → after: `L5055-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5055-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5055-L5057) · [Before (L5055-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5055-L5057)

```diff
-           dD = xD.f.onFrame(((DD, JD, FD) => {
-             const kD = (0, eD.n)(DD, FD);
-             jD.e.dispatch(DD, JD, kD)
+           gI = EI.e.onFrame(((II, JI, iI) => {
+             const pI = (0, eI.r)(II, iI);
+             xI.b.dispatch(II, JI, pI)
```

#### 428. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5059-L5060` → after: `L5059-L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5059-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5059-L5060) · [Before (L5059-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5059-L5060)

```diff
-         let zD = null !== (DD = null === (JD = xD.f.getActivePad()) || void 0 === JD ? void 0 : JD.family) && void 0 !== DD ? DD : null;
-         const yD = xD.f.onActivePadChanged((DD => {
+         let uI = null !== (II = null === (JI = EI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : null;
+         const PI = EI.e.onActivePadChanged((II => {
```

#### 429. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5062-L5063` → after: `L5062-L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5062-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5062-L5063) · [Before (L5062-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5062-L5063)

```diff
-             (jD.e.reset(), (0, eD.s)(), pD.h.zj(xD.b, DD), (null !== (JD = null === DD || void 0 === DD ? void 0 : DD.family) && void 0 !== JD ? JD : null) !== zD) && (zD = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.family) && void 0 !== FD ? FD : null, pD.h.zj(tD. … [truncated]
-             !DD && (0, eD.i)() && (0, eD.t)(uD.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
+             (xI.b.reset(), (0, eI.y)(), MI.p.Mx(EI.d, II), (null !== (JI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== JI ? JI : null) !== uI) && (uI = null !== (iI = null === II || void 0 === II ? void 0 : II.family) && void 0 !== iI ? iI : null, MI.p.Mx(kI. … [truncated]
+             !II && (0, eI.n)() && (0, eI.B)(wI.d.get("isTouchScreen") ? "touch" : "keyboardMouse")
```

#### 430. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5066` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5066) · [Before (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5066)

```diff
-             "visible" !== document.visibilityState && jD.e.clear()
+             "visible" !== document.visibilityState && xI.b.clear()
```

#### 431. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5069` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5069) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5069)

```diff
-             jD.e.clear()
+             xI.b.clear()
```

#### 432. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5071` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5071) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5071)

```diff
-         document.addEventListener("visibilitychange", hD), window.addEventListener("blur", rD), xD.f.start(), (0, us.l)();
+         document.addEventListener("visibilitychange", DI), window.addEventListener("blur", LI), EI.e.start(), (0, Mr.n)();
```

#### 433. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5074` → after: `L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5074) · [Before (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5074)

```diff
-           FD(), kD(), sD(), UD(), dD(), yD(), document.removeEventListener("visibilitychange", hD), window.removeEventListener("blur", rD), xD.f.stop(), null === BD || void 0 === BD || BD()
+           iI(), pI(), rI(), mI(), gI(), PI(), document.removeEventListener("visibilitychange", DI), window.removeEventListener("blur", LI), EI.e.stop(), null === HI || void 0 === HI || HI()
```

#### 434. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5081-L5084` → after: `L5081-L5084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5081-L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5081-L5084) · [Before (L5081-L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5081-L5084)

```diff
-     var nx = FD(11369),
-       qx = FD(12082);
-     const Ix = new Set(us.i),
-       cx = DD => `${qx.l}${(0,tD.k)()}/${DD}`,
+     var yE = iI(11732),
+       cE = iI(12428);
+     const nE = new Set(Mr.j),
+       CE = II => `${cE.i}${(0,kI.k)()}/${II}`,
```

#### 435. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5086-L5088` → after: `L5086-L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5086-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5086-L5088) · [Before (L5086-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5086-L5088)

```diff
-         if (!(0, qx.i)(DD)) return null;
-         const [JD, FD] = DD.slice(qx.l.length).split("/");
-         return (0, nx.f)(JD) && Ix.has(FD) ? (0, us.f)(JD, FD) : null
+         if (!(0, cE.g)(II)) return null;
+         const [JI, iI] = II.slice(cE.i.length).split("/");
+         return (0, yE.c)(JI) && nE.has(iI) ? (0, Mr.f)(JI, iI) : null
```

#### 436. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5090)

```diff
-     var Zx = FD(12087);
+     var NE = iI(12436);
```

#### 437. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5094` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5094) · [Before (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5094)

```diff
-         } = (0, sD.I)(), JD = (0, eD.w)(), {
+         } = (0, rI.D)(), JI = (0, eI.C)(), {
```

#### 438. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5097` → after: `L5097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5097) · [Before (L5097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5097)

```diff
-         } = (0, uD.p)(["gameState", "isUiHidden"]), {
+         } = (0, wI.o)(["gameState", "isUiHidden"]), {
```

#### 439. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5100-L5101` → after: `L5100-L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5100-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5100-L5101) · [Before (L5100-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5100-L5101)

```diff
-         } = (0, tD.o)(), [dD, pD] = (0, YD.useState)(Zx.c);
-         return (0, Bs.f)(ms.u, pD), JD && !kD && "inGame" === FD && dD ? (0, aD.jsxs)("div", {
+         } = (0, kI.o)(), [gI, MI] = (0, oI.useState)(NE.e);
+         return (0, Hr.d)(Wr.q, MI), JI && !pI && "inGame" === iI && gI ? (0, tI.jsxs)("div", {
```

#### 440. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5104)

```diff
-             glyph: (0, zD.l)("toggle" === xD ? "sneak" : "sneakToggle")
+             glyph: (0, uI.j)("toggle" === EI ? "sneak" : "sneakToggle")
```

#### 441. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5154)

```diff
-               UD.style.transform = `translate3d(${Math.round(xD)}px, ${Math.round(dD)}px, 0)`, UD.style.visibility = "visible"
+               mI.style.transform = `translate3d(${Math.round(EI)}px, ${Math.round(gI)}px, 0)`, mI.style.visibility = "visible"
```

#### 442. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5171-L5176` → after: `L5171-L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5171-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5171-L5176) · [Before (L5171-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5171-L5176)

```diff
-     var ix = FD(1788),
-       mx = FD(12094),
-       Kx = FD(1862),
-       Ex = FD(4192),
-       Yx = FD(12098),
-       Mx = FD(12101);
+     var WE = iI(1908),
+       GE = iI(12442),
+       jE = iI(2008),
+       oE = iI(4429),
+       fE = iI(12451),
+       sE = iI(12454);
```

#### 443. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5198` → after: `L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5198) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5198)

```diff
-         } = (0, sD.I)(), JD = (0, eD.w)(), FD = (0, mx.c)(), kD = (0, as.n)("_tasks"), UD = (0, as.n)("_availableLeaderboards");
+         } = (0, rI.D)(), JI = (0, eI.C)(), iI = (0, GE.c)(), pI = (0, tr.m)("_tasks"), mI = (0, tr.m)("_availableLeaderboards");
```

#### 444. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5219` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5219) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5219)

```diff
-             } = Nx[JD], sD = "leave" === JD ? Kx.S : Kx.h;
+             } = tE[JI], rI = "leave" === JI ? jE.Q : jE.g;
```

#### 445. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5226` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5226) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5226)

```diff
-                       return pD.h.zj(Mx.k), void pF.d.openPage(dF.n.SHOP);
+                       return MI.p.Mx(sE.l), void ui.b.openPage(wi.r.SHOP);
```

#### 446. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5228` → after: `L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5228) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5228)

```diff
-                       return void pF.d.toggleDialog("retentionFeatures");
+                       return void ui.b.toggleDialog("retentionFeatures");
```

#### 447. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5230` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5230) · [Before (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5230)

```diff
-                       return void(0, Ex.l)();
+                       return void(0, oE.i)();
```

#### 448. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5232` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5232) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5232)

```diff
-                       (0, Yx.e)()
+                       (0, fE.b)()
```

#### 449. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5238` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5238) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5238)

```diff
-                 children: [(0, aD.jsx)(ix.e, {
+                 children: [(0, tI.jsx)(WE.d, {
```

#### 450. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5248-L5249` → after: `L5248-L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5248-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5248-L5249) · [Before (L5248-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5248-L5249)

```diff
-     var Rx = FD(2686);
-     const Hx = yD.w,
+     var TE = iI(2651);
+     const dE = PI.t,
```

#### 451. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5254` → after: `L5254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5254) · [Before (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5254)

```diff
-         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(yD.Q).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
+         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(PI.M).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
```

#### 452. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5279` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5279) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5279)

```diff
-           continues: (0, eD.h)(DD)
+           continues: (0, eI.m)(II)
```

#### 453. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5292-L5293` → after: `L5292-L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5292-L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5292-L5293) · [Before (L5292-L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5292-L5293)

```diff
-         const sD = (0, yD.q)(DD.values, this.previousHeld),
-           UD = null === FD ? -1 : (0, yD.m)(FD),
+         const rI = (0, PI.p)(II.values, this.previousHeld),
+           mI = null === iI ? -1 : (0, PI.k)(iI),
```

#### 454. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5314` → after: `L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5314) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5314)

```diff
-     const Px = new Set([...Rx.i, ...Rx.A]),
+     const RE = new Set([...TE.j, ...TE.F]),
```

#### 455. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5318` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5318) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5318)

```diff
-       })(DD, Rx.t, Px),
+       })(II, TE.B, RE),
```

#### 456. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5326-L5327` → after: `L5326-L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5326-L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5326-L5327) · [Before (L5326-L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5326-L5327)

```diff
-             } = kD.onKeyDown(DD, !(0, eD.D)(DD) || (0, Ds.j)() || (0, uF.t)(), lx(DD.code));
-             FD && (DD.stopImmediatePropagation(), gx(DD) && DD.preventDefault()), sD && ((0, eD.t)("keyboardMouse"), JD())
+             } = pI.onKeyDown(II, !(0, eI.G)(II) || (0, ir.k)() || (0, Mi.v)(), QE(II.code));
+             iI && (II.stopImmediatePropagation(), OE(II) && II.preventDefault()), rI && ((0, eI.B)("keyboardMouse"), JI())
```

#### 457. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5336-L5337` → after: `L5336-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5336-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5336-L5337) · [Before (L5336-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5336-L5337)

```diff
-         const uD = xD.f.onFrame((DD => {
-             const sD = jD.e.getActiveConsumerName(),
+         const wI = EI.e.onFrame((II => {
+             const rI = xI.b.getActiveConsumerName(),
```

#### 458. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5339)

```diff
-               xD = UD ? (0, zD.l)("menuBack") : null,
+               EI = mI ? (0, uI.j)("menuBack") : null,
```

#### 459. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5345` → after: `L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5345) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5345)

```diff
-               } = kD.onPadFrame(DD, dD, xD, (0, eD.j)(DD));
+               } = pI.onPadFrame(II, gI, EI, (0, eI.q)(II));
```

#### 460. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5347-L5348` → after: `L5347-L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5347-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5347-L5348) · [Before (L5347-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5347-L5348)

```diff
-               const DD = (0, tD.g)().swapSticks ? "right" : "left";
-               jD.e.consumeAllHeld(kD.consumeLeavesMoveStick() ? DD : null)
+               const II = (0, kI.i)().swapSticks ? "right" : "left";
+               xI.b.consumeAllHeld(pI.consumeLeavesMoveStick() ? II : null)
```

#### 461. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5352` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5352) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5352)

```diff
-           pD = (0, Ds.k)(`pressToContinue:${DD}`, (() => kD.blocksGameplay()));
+           MI = (0, ir.o)(`pressToContinue:${II}`, (() => pI.blocksGameplay()));
```

#### 462. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5362-L5365` → after: `L5362-L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5362-L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5362-L5365) · [Before (L5362-L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5362-L5365)

```diff
-     var Qx = FD(9546),
-       Xx = FD(6174),
-       wx = FD(5051),
-       Wx = FD(11372);
+     var lE = iI(9932),
+       vE = iI(6457),
+       zE = iI(5349),
+       BE = iI(11734);
```

#### 463. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5385` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5385) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5385)

```diff
-         } = (0, sD.I)();
+         } = (0, rI.D)();
```

#### 464. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5420` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5420) · [Before (L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5420)

```diff
-         return (0, aD.jsx)(Qx.f, {
+         return (0, tI.jsx)(lE.j, {
```

#### 465. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5430` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5430) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5430)

```diff
-               [JD]: (0, Wx.B)(DD, kD)
+               [JI]: (0, BE.v)(II, pI)
```

#### 466. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5435-L5436` → after: `L5435-L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5435-L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5435-L5436) · [Before (L5435-L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5435-L5436)

```diff
-     var Fd = FD(12108),
-       kd = FD(12110);
+     var pg = iI(12463),
+       rg = iI(12468);
```

#### 467. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5439)

```diff
-         const [JD] = [...DD.controllers].sort(((DD, JD) => kd.m[DD] - kd.m[JD]));
+         const [JI] = [...II.controllers].sort(((II, JI) => rg.p[II] - rg.p[JI]));
```

#### 468. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5443` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5443) · [Before (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5443)

```diff
-         (0, Fd.d)().allowPhoneMotion().catch((JD => {
+         (0, pg.e)().allowPhoneMotion().catch((JI => {
```

#### 469. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5459` → after: `L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5459) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5459)

```diff
-         } = (0, sD.I)(), [kD, UD] = (0, YD.useState)(null), xD = `${JD.controllers.join(",")}|${JD.phoneMotion}`;
+         } = (0, rI.D)(), [pI, mI] = (0, oI.useState)(null), EI = `${JI.controllers.join(",")}|${JI.phoneMotion}`;
```

#### 470. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5464` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5464) · [Before (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5464)

```diff
-           (0, Fd.d)().connectController().then((DD => {
+           (0, pg.e)().connectController().then((II => {
```

#### 471. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5481` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5481) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5481)

```diff
-               }), (0, aD.jsx)(Kx.h, {
+               }), (0, tI.jsx)(jE.g, {
```

#### 472. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5495` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5495) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5495)

```diff
-             }), (0, aD.jsx)(Kx.h, {
+             }), (0, tI.jsx)(jE.g, {
```

#### 473. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5514` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5514) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5514)

```diff
-         } = (0, sD.I)(), JD = (0, tD.o)(), FD = (0, Fd.g)(), kD = (0, eD.A)(), UD = !FD.hidSupported && FD.phoneSupported && !FD.padConnected, xD = (FD.hidSupported || FD.phoneSupported) && !UD, dD = (0, zD.l)("pause");
+         } = (0, rI.D)(), JI = (0, kI.o)(), iI = (0, pg.g)(), pI = (0, eI.E)(), mI = !iI.hidSupported && iI.phoneSupported && !iI.padConnected, EI = (iI.hidSupported || iI.phoneSupported) && !mI, gI = (0, uI.j)("pause");
```

#### 474. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5524` → after: `L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5524) · [Before (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5524)

```diff
-           }), xD && (0, aD.jsx)(Qx.d, {
+           }), EI && (0, tI.jsx)(lE.e, {
```

#### 475. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5534` → after: `L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5534) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5534)

```diff
-               const sD = (0, Fd.d)(),
+               const rI = (0, pg.e)(),
```

#### 476. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5550-L5551` → after: `L5550-L5551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5550-L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5550-L5551) · [Before (L5550-L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5550-L5551)

```diff
-               range: Wx.Z,
-               format: Wx.R
+               range: BE.N,
+               format: BE.F
```

#### 477. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5554` → after: `L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5554) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5554)

```diff
-               hint: "aiming" === JD.gyroActivation && (0, aD.jsx)(Xx.b, {
+               hint: "aiming" === JI.gyroActivation && (0, tI.jsx)(vE.d, {
```

#### 478. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5556` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5556) · [Before (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5556)

```diff
-                   button: Xx.d
+                   button: vE.g
```

#### 479. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5558` → after: `L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5558) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5558)

```diff
-                 glyph: (0, zD.l)("use")
+                 glyph: (0, uI.j)("use")
```

#### 480. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5560` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5560) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5560)

```diff
-               options: Wx.Y,
+               options: BE.L,
```

#### 481. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5570` → after: `L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5570) · [Before (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5570)

```diff
-               options: Wx.x.filter((DD => DD !== dD || DD === JD.gyroButton)).map((DD => ({
+               options: BE.t.filter((II => II !== gI || II === JI.gyroButton)).map((II => ({
```

#### 482. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5584` → after: `L5584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5584) · [Before (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5584)

```diff
-     var zd = FD(2114);
+     var xg = iI(2253);
```

#### 483. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5588` → after: `L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5588) · [Before (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5588)

```diff
-       } = (0, sD.I)(), JD = (0, tD.o)(), FD = (0, eD.A)();
+       } = (0, rI.D)(), JI = (0, kI.o)(), iI = (0, eI.E)();
```

#### 484. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5592` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5592) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5592)

```diff
-         }), (0, aD.jsx)(Qx.d, {
+         }), (0, tI.jsx)(lE.e, {
```

#### 485. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5594` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5594) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5594)

```diff
-           checked: (0, zD.K)(JD.swapConfirmBack, FD),
+           checked: (0, uI.I)(JI.swapConfirmBack, iI),
```

#### 486. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5597-L5598` → after: `L5597-L5598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5597-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5597-L5598) · [Before (L5597-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5597-L5598)

```diff
-               swapConfirmBack: DD === (0, zD.K)(null, FD) ? null : DD
-             }), zd.h.showMessage({
+               swapConfirmBack: II === (0, uI.I)(null, iI) ? null : II
+             }), xg.k.showMessage({
```

#### 487. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5606` → after: `L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5606) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5606)

```diff
-           options: Wx.u,
+           options: BE.q,
```

#### 488. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5616)

```diff
-           options: Wx.tb,
+           options: BE.kb,
```

#### 489. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5626` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5626) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5626)

```diff
-           options: Wx.K,
+           options: BE.C,
```

#### 490. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5636` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5636) · [Before (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5636)

```diff
-           options: Wx.q,
+           options: BE.m,
```

#### 491. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5643` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5643) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5643)

```diff
-         }), (0, aD.jsx)(Qx.d, {
+         }), (0, tI.jsx)(lE.e, {
```

#### 492. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5655)

```diff
-     var td = FD(12112);
+     var eg = iI(12477);
```

#### 493. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5675` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5675) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5675)

```diff
-       }(jD.e),
+       }(xI.b),
```

#### 494. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5710-L5711` → after: `L5710-L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5710-L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5710-L5711) · [Before (L5710-L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5710-L5711)

```diff
-         } = (0, sD.I)();
-         if ("fixed" === JD.kind) return (0, aD.jsx)(ZU.e, {
+         } = (0, rI.D)();
+         if ("fixed" === JI.kind) return (0, tI.jsx)(Fm.d, {
```

#### 495. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5727` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5727) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5727)

```diff
-                     glyph: "move" === JD.stick ? (0, zD.t)() : (0, zD.r)()
+                     glyph: "move" === JI.stick ? (0, uI.s)() : (0, uI.p)()
```

#### 496. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5736-L5737` → after: `L5736-L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5736-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5736-L5737) · [Before (L5736-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5736-L5737)

```diff
-         } = JD, jD = (0, zD.l)(pD), tD = (0, zD.n)(pD), eD = jD !== tD && (0, zD.d)(pD, tD);
-         return (0, aD.jsxs)(ZU.e, {
+         } = JI, xI = (0, uI.j)(MI), kI = (0, uI.n)(MI), eI = xI !== kI && (0, uI.d)(MI, kI);
+         return (0, tI.jsxs)(Fm.d, {
```

#### 497. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5747` → after: `L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5747) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5747)

```diff
-               children: uD(Wx.j[pD])
+               children: wI(BE.g[MI])
```

#### 498. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5768` → after: `L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5768) · [Before (L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5768)

```diff
-                   children: (0, aD.jsx)(ix.e, {
+                   children: (0, tI.jsx)(WE.d, {
```

#### 499. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5792-L5794` → after: `L5792-L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5792-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5792-L5794) · [Before (L5792-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5792-L5794)

```diff
-                 children: (0, aD.jsx)(Xx.b, {
-                   text: uD((0, zD.d)(pD, (0, zD.l)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
-                     button: Xx.d
+                 children: (0, tI.jsx)(vE.d, {
+                   text: wI((0, uI.d)(MI, (0, uI.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
+                     button: vE.g
```

#### 500. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5796` → after: `L5796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5796) · [Before (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5796)

```diff
-                   glyph: (0, zD.l)("menuBack")
+                   glyph: (0, uI.j)("menuBack")
```

#### 501. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5802` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5802) · [Before (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5802)

```diff
-             children: (0, aD.jsx)(Xx.b, {
+             children: (0, tI.jsx)(vE.d, {
```

#### 502. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5804-L5805` → after: `L5804-L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5804-L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5804-L5805) · [Before (L5804-L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5804-L5805)

```diff
-                 action: uD(Wx.j[DD]),
-                 button: Xx.d
+                 action: wI(BE.g[II]),
+                 button: vE.g
```

#### 503. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5807` → after: `L5807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5807) · [Before (L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5807)

```diff
-               glyph: (0, zD.l)(DD)
+               glyph: (0, uI.j)(II)
```

#### 504. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5812` → after: `L5812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5812) · [Before (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5812)

```diff
-               animationDuration: `${Wx.z}ms`
+               animationDuration: `${BE.u}ms`
```

#### 505. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5824-L5825` → after: `L5824-L5825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5824-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5824-L5825) · [Before (L5824-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5824-L5825)

```diff
-         } = (0, sD.I)(), kD = (0, tD.o)();
-         (0, eD.A)();
+         } = (0, rI.D)(), pI = (0, kI.o)();
+         (0, eI.E)();
```

#### 506. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5829-L5831` → after: `L5829-L5831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5829-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5829-L5831) · [Before (L5829-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5829-L5831)

```diff
-             const FD = (0, tD.g)().bindings;
-             (0, zD.F)(DD, JD);
-             const kD = (0, zD.v)(FD, DD);
+             const iI = (0, kI.i)().bindings;
+             (0, uI.E)(II, JI);
+             const pI = (0, uI.u)(iI, II);
```

#### 507. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5839-L5840` → after: `L5839-L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5839-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5839-L5840) · [Before (L5839-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5839-L5840)

```diff
-               const sD = (0, zD.l)("menuBack"),
-                 UD = new Wx.d(sD, (0, zD.l)("menuConfirm"), (DD => (0, zD.d)(FD, DD)));
+               const rI = (0, uI.j)("menuBack"),
+                 mI = new BE.b(rI, (0, uI.j)("menuConfirm"), (II => (0, uI.d)(iI, II)));
```

#### 508. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5847` → after: `L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5847) · [Before (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5847)

```diff
-                       isDown: DD => (0, yD.G)(kD.frame.values, DD)
+                       isDown: II => (0, PI.C)(pI.frame.values, II)
```

#### 509. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5849` → after: `L5849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5849) · [Before (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5849)

```diff
-                   null === (dD = DD.current) || void 0 === dD || dD.style.setProperty("width", 100 * UD.getBindHoldProgress(uD) + "%"), pD && ("bind" === pD.kind ? (jD.e.consumeButton(pD.button), JD(FD, pD.button)) : jD.e.consumeButton(sD), xD())
+                   null === (gI = II.current) || void 0 === gI || gI.style.setProperty("width", 100 * mI.getBindHoldProgress(wI) + "%"), MI && ("bind" === MI.kind ? (xI.b.consumeButton(MI.button), JI(iI, MI.button)) : xI.b.consumeButton(rI), EI())
```

#### 510. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5854` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5854) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5854)

```diff
-                 timeoutMs: Wx.z
+                 timeoutMs: BE.u
```

#### 511. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5866` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5866) · [Before (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5866)

```diff
-           }), Wx.rb);
+           }), BE.ib);
```

#### 512. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5880` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5880) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5880)

```diff
-           }), (0, aD.jsx)(Kx.S, {
+           }), (0, tI.jsx)(jE.Q, {
```

#### 513. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5887` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5887) · [Before (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5887)

```diff
-           }), JD, Wx.ob.map(((DD, JD) => (0, aD.jsx)(td.c, {
+           }), JI, BE.cb.map(((II, JI) => (0, tI.jsx)(eg.d, {
```

#### 514. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5909` → after: `L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5909) · [Before (L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5909)

```diff
-         } = (0, sD.I)();
+         } = (0, rI.D)();
```

#### 515. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5954-L5957` → after: `L5954-L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5954-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5954-L5957) · [Before (L5954-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5954-L5957)

```diff
-         } = (0, sD.I)(), JD = (() => {
-           const [DD, JD] = (0, YD.useState)((() => xD.f.getActivePad()));
-           return (0, Bs.f)(xD.b, (() => {
-             JD(xD.f.getActivePad())
+         } = (0, rI.D)(), JI = (() => {
+           const [II, JI] = (0, oI.useState)((() => EI.e.getActivePad()));
+           return (0, Hr.d)(EI.d, (() => {
+             JI(EI.e.getActivePad())
```

#### 516. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5961-L5962` → after: `L5961-L5962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5961-L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5961-L5962) · [Before (L5961-L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5961-L5962)

```diff
-             const JD = (0, zD.l)("menuBack"),
-               kD = new Wx.g;
+             const JI = (0, uI.j)("menuBack"),
+               pI = new BE.d;
```

#### 517. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5970` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5970) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5970)

```diff
-                 null === (UD = DD.current) || void 0 === UD || UD.style.setProperty("width", 100 * xD + "%"), xD >= 1 && (jD.e.consumeButton(JD), sD())
+                 null === (mI = II.current) || void 0 === mI || mI.style.setProperty("width", 100 * EI + "%"), EI >= 1 && (xI.b.consumeButton(JI), rI())
```

#### 518. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5981-L5982` → after: `L5981-L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5981-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5981-L5982) · [Before (L5981-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5981-L5982)

```diff
-             for (const FD of yD.S) {
-               const JD = (0, yD.m)(FD),
+             for (const iI of PI.Q) {
+               const JI = (0, PI.k)(iI),
```

#### 519. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5986` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5986) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5986)

```diff
-               kD.classList.toggle("Pressed", sD >= yD.w), (0, yD.I)(JD) && kD.style.setProperty("--trigger-fill", `${Math.round(100*sD)}%`)
+               pI.classList.toggle("Pressed", rI >= PI.t), (0, PI.D)(JI) && pI.style.setProperty("--trigger-fill", `${Math.round(100*rI)}%`)
```

#### 520. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5988-L5989` → after: `L5988-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5988-L5989) · [Before (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5988-L5989)

```diff
-             const JD = Sd((0, tD.g)());
-             Ld(uD.current, DD.leftStick, JD.left.deadzone, DD.values[(0, yD.m)("LS")] >= yD.w), Ld(pD.current, DD.rightStick, JD.right.deadzone, DD.values[(0, yD.m)("RS")] >= yD.w)
+             const JI = Zg((0, kI.i)());
+             hg(wI.current, II.leftStick, JI.left.deadzone, II.values[(0, PI.k)("LS")] >= PI.t), hg(MI.current, II.rightStick, JI.right.deadzone, II.values[(0, PI.k)("RS")] >= PI.t)
```

#### 521. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L5991) · [Before (L5991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L5991)

```diff
-           return JD || DD((0, yD.u)()), xD.f.onFrame(DD)
+           return JI || II((0, PI.r)()), EI.e.onFrame(II)
```

#### 522. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6000` → after: `L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6000) · [Before (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6000)

```diff
-         const rD = Wx.kb.find((DD => DD.value === (null === JD || void 0 === JD ? void 0 : JD.family)));
+         const LI = BE.Y.find((II => II.value === (null === JI || void 0 === JI ? void 0 : JI.family)));
```

#### 523. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6020` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6020) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6020)

```diff
-             }), (JD || eD) && (0, aD.jsx)(Kx.h, {
+             }), (JI || eI) && (0, tI.jsx)(jE.g, {
```

#### 524. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6032` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6032) · [Before (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6032)

```diff
-             children: [(0, aD.jsx)(Xx.b, {
+             children: [(0, tI.jsx)(vE.d, {
```

#### 525. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6034` → after: `L6034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6034) · [Before (L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6034)

```diff
-                 button: Xx.d
+                 button: vE.g
```

#### 526. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6036` → after: `L6036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6036) · [Before (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6036)

```diff
-               glyph: (0, zD.l)("menuBack")
+               glyph: (0, uI.j)("menuBack")
```

#### 527. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6049-L6051` → after: `L6049-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6049-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6049-L6051) · [Before (L6049-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6049-L6051)

```diff
-               children: yD.S.map((DD => {
-                 const FD = (0, yD.m)(DD);
-                 return (0, aD.jsx)(ZU.e, {
+               children: PI.Q.map((II => {
+                 const iI = (0, PI.k)(II);
+                 return (0, tI.jsx)(Fm.d, {
```

#### 528. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6056` → after: `L6056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6056) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6056)

```diff
-                   className: (0, yD.I)(FD) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
+                   className: (0, PI.D)(iI) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
```

#### 529. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6074` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6074) · [Before (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6074)

```diff
-         } = (0, sD.I)(), JD = (0, tD.o)(), [FD, kD] = (0, YD.useState)(!1);
+         } = (0, rI.D)(), JI = (0, kI.o)(), [iI, pI] = (0, oI.useState)(!1);
```

#### 530. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6079` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6079) · [Before (L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6079)

```diff
-           }), Wx.rb);
+           }), BE.ib);
```

#### 531. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6090-L6091` → after: `L6090-L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6090-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6090-L6091) · [Before (L6090-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6090-L6091)

```diff
-             range: Wx.pb,
-             format: Wx.V
+             range: BE.gb,
+             format: BE.I
```

#### 532. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6095-L6096` → after: `L6095-L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6095-L6096) · [Before (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6095-L6096)

```diff
-             range: Wx.pb,
-             format: Wx.V
+             range: BE.gb,
+             format: BE.I
```

#### 533. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6100-L6101` → after: `L6100-L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6100-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6100-L6101) · [Before (L6100-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6100-L6101)

```diff
-             range: Wx.m,
-             format: Wx.V
+             range: BE.k,
+             format: BE.I
```

#### 534. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6105` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6105) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6105)

```diff
-             options: Wx.gb,
+             options: BE.W,
```

#### 535. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6112` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6112) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6112)

```diff
-           }), (0, aD.jsx)(Qx.d, {
+           }), (0, tI.jsx)(lE.e, {
```

#### 536. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6120` → after: `L6120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6120) · [Before (L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6120)

```diff
-           }), (0, aD.jsx)(Qx.d, {
+           }), (0, tI.jsx)(lE.e, {
```

#### 537. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6131-L6132` → after: `L6131-L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6131-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6131-L6132) · [Before (L6131-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6131-L6132)

```diff
-             range: Wx.G,
-             format: Wx.O
+             range: BE.z,
+             format: BE.D
```

#### 538. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6138-L6140` → after: `L6138-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6138-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6138-L6140) · [Before (L6138-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6138-L6140)

```diff
-             range: Wx.G,
-             format: Wx.O
-           }), (0, aD.jsx)(Qx.d, {
+             range: BE.z,
+             format: BE.D
+           }), (0, tI.jsx)(lE.e, {
```

#### 539. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6151` → after: `L6151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6151) · [Before (L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6151)

```diff
-             options: Wx.qb,
+             options: BE.hb,
```

#### 540. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6162` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6162) · [Before (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6162)

```diff
-             options: Wx.kb,
+             options: BE.Y,
```

#### 541. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6169` → after: `L6169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6169) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6169)

```diff
-           }), (0, aD.jsx)(Qx.d, {
+           }), (0, tI.jsx)(lE.e, {
```

#### 542. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6177` → after: `L6177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6177) · [Before (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6177)

```diff
-           }), (0, aD.jsx)(Qx.d, {
+           }), (0, tI.jsx)(lE.e, {
```

#### 543. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6188-L6190` → after: `L6188-L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6188-L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6188-L6190) · [Before (L6188-L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6188-L6190)

```diff
-             range: Wx.F,
-             format: Wx.V
-           }), (0, aD.jsx)(Qx.d, {
+             range: BE.w,
+             format: BE.I
+           }), (0, tI.jsx)(lE.e, {
```

#### 544. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6198` → after: `L6198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6198) · [Before (L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6198)

```diff
-           }), (0, aD.jsx)(Qx.d, {
+           }), (0, tI.jsx)(lE.e, {
```

#### 545. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6208-L6209` → after: `L6208-L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6208-L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6208-L6209) · [Before (L6208-L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6208-L6209)

```diff
-               children: [zD.h.map((FD => (0, aD.jsx)(Qx.d, {
-                 label: DD(Wx.bb[FD]),
+               children: [uI.g.map((iI => (0, tI.jsx)(lE.e, {
+                 label: II(BE.P[iI]),
```

#### 546. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6212` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6212) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6212)

```diff
-                   kD(!(0, zD.O)(FD, DD))
+                   pI(!(0, uI.J)(iI, II))
```

#### 547. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6228` → after: `L6228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6228) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6228)

```diff
-             options: Wx.hb,
+             options: BE.X,
```

#### 548. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6238` → after: `L6238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6238) · [Before (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6238)

```diff
-             options: Wx.$,
+             options: BE.O,
```

#### 549. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6248` → after: `L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6248) · [Before (L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6248)

```diff
-             options: Wx.nb,
+             options: BE._,
```

#### 550. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6258` → after: `L6258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6258) · [Before (L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6258)

```diff
-             options: Wx.db,
+             options: BE.T,
```

#### 551. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6270-L6272` → after: `L6270-L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6270-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6270-L6272) · [Before (L6270-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6270-L6272)

```diff
-     (0, sD.e)(kD);
-     for (const Zd of (0, UD.s)()) Zd.connected ? xD.f.handleConnectionEvent(Zd) : xD.f.handleDisconnectionEvent(Zd);
-     const qd = () => null !== xD.f.getActivePad(),
+     (0, rI.c)(pI);
+     for (const Ng of (0, mI.q)()) Ng.connected ? EI.e.handleConnectionEvent(Ng) : EI.e.handleDisconnectionEvent(Ng);
+     const cg = () => null !== EI.e.getActivePad(),
```

#### 552. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6282` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6282) · [Before (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6282)

```diff
-   11335: (DD, JD, FD) => {
+   11699: (II, JI, iI) => {
```

#### 553. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6284-L6285` → after: `L6284-L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6284-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6284-L6285) · [Before (L6284-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6284-L6285)

```diff
-       d: () => uD,
-       e: () => pD
+       e: () => wI,
+       h: () => MI
```

#### 554. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6287-L6288` → after: `L6287-L6288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6287-L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6287-L6288) · [Before (L6287-L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6287-L6288)

```diff
-     var kD = FD(1841),
-       sD = FD(1837);
+     var pI = iI(1966),
+       rI = iI(1959);
```

#### 555. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6296` → after: `L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6296) · [Before (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6296)

```diff
-         const FD = (0, kD.d)(DD);
+         const iI = (0, pI.b)(II);
```

#### 556. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6300` → after: `L6300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6300) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6300)

```diff
-         const uD = `${DD} ${null!==JD&&void 0!==JD?JD:""}`.toLowerCase();
+         const wI = `${II} ${null!==JI&&void 0!==JI?JI:""}`.toLowerCase();
```

#### 557. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6305` → after: `L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6305) · [Before (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6305)

```diff
-         return (null === (JD = (0, kD.d)(DD)) || void 0 === JD ? void 0 : JD.vendor) === xD
+         return (null === (JI = (0, pI.b)(II)) || void 0 === JI ? void 0 : JI.vendor) === EI
```

#### 558. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6308` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6308) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6308)

```diff
-   11385: (DD, JD, FD) => {
+   11746: (II, JI, iI) => {
```

#### 559. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6310-L6311` → after: `L6310-L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6310-L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6310-L6311) · [Before (L6310-L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6310-L6311)

```diff
-       e: () => pD,
-       f: () => dD
+       b: () => MI,
+       e: () => gI
```

#### 560. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6313` → after: `L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6313) · [Before (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6313)

```diff
-     var kD = FD(11329);
+     var pI = iI(11696);
```

#### 561. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6321` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6321) · [Before (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6321)

```diff
-         this.consumers = new Map, this.activeName = null, this.held = new Array(kD.Q).fill(!1), this.previousHeld = new Array(kD.Q).fill(!1), this.consumedButtons = new Array(kD.Q).fill(!1), this.suppressedReleases = new Array(kD.Q).fill(!1), this.wakeOwned = new Array(kD.Q).fill … [truncated]
+         this.consumers = new Map, this.activeName = null, this.held = new Array(pI.M).fill(!1), this.previousHeld = new Array(pI.M).fill(!1), this.consumedButtons = new Array(pI.M).fill(!1), this.suppressedReleases = new Array(pI.M).fill(!1), this.wakeOwned = new Array(pI.M).fill … [truncated]
```

#### 562. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6324` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6324) · [Before (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6324)

```diff
-         return this.consumers.has(DD.name) && console.warn(`Controller consumer "${DD.name}" registered twice; the newer one replaces it.`), this.consumers.set(DD.name, DD), () => {
+         return this.consumers.has(II.name) && console.warn(`Controller consumer "${II.name}" registered twice; the newer one replaces it.`), this.consumers.set(II.name, II), () => {
```

#### 563. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6333` → after: `L6333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6333) · [Before (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6333)

```diff
-         return this.held[(0, kD.m)(DD)]
+         return this.held[(0, pI.k)(II)]
```

#### 564. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6342` → after: `L6342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6342) · [Before (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6342)

```diff
-         this.deactivateCurrent(), this.activeName = null, this.held = new Array(kD.Q).fill(!1), this.previousHeld = new Array(kD.Q).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickCons … [truncated]
+         this.deactivateCurrent(), this.activeName = null, this.held = new Array(pI.M).fill(!1), this.previousHeld = new Array(pI.M).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickCons … [truncated]
```

#### 565. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6346-L6347` → after: `L6346-L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6346-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6346-L6347) · [Before (L6346-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6346-L6347)

```diff
-         this.lastFrame = DD, this.previousHeld = this.held, this.held = (0, kD.q)(DD.values, this.previousHeld);
-         for (let UD = 0; UD < kD.Q; UD++) this.suppressedReleases[UD] = !this.held[UD] && this.consumedButtons[UD], this.held[UD] || (this.consumedButtons[UD] = !1), this.wakeOwned[UD] && (this.held[UD] ? (this.consumedButtons[UD] = !0, this.wakeOwned[UD] = !1) : DD.values[UD] <  … [truncated]
+         this.lastFrame = II, this.previousHeld = this.held, this.held = (0, pI.p)(II.values, this.previousHeld);
+         for (let mI = 0; mI < pI.M; mI++) this.suppressedReleases[mI] = !this.held[mI] && this.consumedButtons[mI], this.held[mI] || (this.consumedButtons[mI] = !1), this.wakeOwned[mI] && (this.held[mI] ? (this.consumedButtons[mI] = !0, this.wakeOwned[mI] = !1) : II.values[mI] <  … [truncated]
```

#### 566. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6357` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6357) · [Before (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6357)

```diff
-             FD = null !== (xD = null === sD || void 0 === sD || null === (dD = sD.peek) || void 0 === dD ? void 0 : dD.call(sD)) && void 0 !== xD ? xD : null,
+             iI = null !== (EI = null === rI || void 0 === rI || null === (gI = rI.peek) || void 0 === gI ? void 0 : gI.call(rI)) && void 0 !== EI ? EI : null,
```

#### 567. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6359` → after: `L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6359) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6359)

```diff
-             uD = FD && (FD.over === DD || UD) ? FD : null,
+             wI = iI && (iI.over === II || mI) ? iI : null,
```

#### 568. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6361-L6362` → after: `L6361-L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6361-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6361-L6362) · [Before (L6361-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6361-L6362)

```diff
-           this.deactivateCurrent(null !== uD, null !== eD), this.activeName = null !== (zD = null === sD || void 0 === sD ? void 0 : sD.name) && void 0 !== zD ? zD : null, null === DD || this.handOffPending || this.consumeAllHeld();
-           const yD = null === (jD = null !== uD && void 0 !== uD ? uD : eD) || void 0 === jD ? void 0 : jD.stick;
+           this.deactivateCurrent(null !== wI, null !== eI), this.activeName = null !== (uI = null === rI || void 0 === rI ? void 0 : rI.name) && void 0 !== uI ? uI : null, null === II || this.handOffPending || this.consumeAllHeld();
+           const PI = null === (xI = null !== wI && void 0 !== wI ? wI : eI) || void 0 === xI ? void 0 : xI.stick;
```

#### 569. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6368` → after: `L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6368) · [Before (L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6368)

```diff
-           for (let sD = 0; sD < kD.Q; sD++) this.previousHeld[sD] && !this.held[sD] && (this.suppressedReleases[sD] = !0)
+           for (let rI = 0; rI < pI.M; rI++) this.previousHeld[rI] && !this.held[rI] && (this.suppressedReleases[rI] = !0)
```

#### 570. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6374` → after: `L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6374) · [Before (L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6374)

```diff
-         for (let sD = 0; sD < kD.Q; sD++) {
+         for (let rI = 0; rI < pI.M; rI++) {
```

#### 571. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6376-L6377` → after: `L6376-L6377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6376-L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6376-L6377) · [Before (L6376-L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6376-L6377)

```diff
-           const UD = kD.S[sD];
-           (null !== (JD = null === (FD = DD.wakePressActs) || void 0 === FD ? void 0 : FD.call(DD, UD)) && void 0 !== JD ? JD : xD.includes(UD)) || (this.held[sD] ? this.consumedButtons[sD] = !0 : this.lastFrame.values[sD] >= kD.L && (this.wakeOwned[sD] = !0))
+           const mI = pI.Q[rI];
+           (null !== (JI = null === (iI = II.wakePressActs) || void 0 === iI ? void 0 : iI.call(II, mI)) && void 0 !== JI ? JI : EI.includes(mI)) || (this.held[rI] ? this.consumedButtons[rI] = !0 : this.lastFrame.values[rI] >= pI.H && (this.wakeOwned[rI] = !0))
```

#### 572. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6398` → after: `L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6398) · [Before (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6398)

```diff
-         for (let sD = 0; sD < kD.Q; sD++) this.held[sD] && (this.consumedButtons[sD] = !0);
+         for (let rI = 0; rI < pI.M; rI++) this.held[rI] && (this.consumedButtons[rI] = !0);
```

#### 573. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6409` → after: `L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6409) · [Before (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6409)

```diff
-         const JD = (0, kD.m)(DD);
+         const JI = (0, pI.k)(II);
```

#### 574. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6415-L6416` → after: `L6415-L6416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6415-L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6415-L6416) · [Before (L6415-L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6415-L6416)

```diff
-           dD = sD ? new Array(kD.Q).fill(!0) : [...this.consumedButtons],
-           uD = sD ? dD : [...this.suppressedReleases],
+           gI = rI ? new Array(pI.M).fill(!0) : [...this.consumedButtons],
+           wI = rI ? gI : [...this.suppressedReleases],
```

#### 575. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6423` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6423) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6423)

```diff
-             const JD = (0, kD.m)(DD);
+             const JI = (0, pI.k)(II);
```

#### 576. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6427` → after: `L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6427) · [Before (L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6427)

```diff
-             const JD = (0, kD.m)(DD);
+             const JI = (0, pI.k)(II);
```

#### 577. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6431` → after: `L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6431) · [Before (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6431)

```diff
-             const JD = (0, kD.m)(DD);
+             const JI = (0, pI.k)(II);
```

#### 578. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6435` → after: `L6435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6435) · [Before (L6435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6435)

```diff
-             const FD = (0, kD.m)(JD);
+             const iI = (0, pI.k)(JI);
```

#### 579. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6451` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6451) · [Before (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6451)

```diff
-   11367: (DD, JD, FD) => {
+   11730: (II, JI, iI) => {
```

#### 580. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6453-L6455` → after: `L6453-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6453-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6453-L6455) · [Before (L6453-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6453-L6455)

```diff
-       b: () => tD.e,
-       e: () => tD.i,
-       g: () => ZD,
+       d: () => kI.h,
+       g: () => kI.j,
+       i: () => FI,
```

#### 581. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6461-L6470` → after: `L6461-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6461-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6461-L6470) · [Before (L6461-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6461-L6470)

```diff
-       sD = FD(1055),
-       UD = FD(22),
-       xD = FD(1855),
-       dD = FD(27),
-       uD = FD(11369),
-       pD = FD(11329),
-       zD = FD(11364),
-       jD = FD(11323),
-       tD = FD(2705),
-       eD = FD(11372);
+       rI = iI(1108),
+       mI = iI(19),
+       EI = iI(2002),
+       gI = iI(32),
+       wI = iI(11732),
+       MI = iI(11696),
+       uI = iI(11723),
+       xI = iI(11694),
+       kI = iI(2670),
+       eI = iI(11734);
```

#### 582. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6508-L6510` → after: `L6508-L6510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6508-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6508-L6510) · [Before (L6508-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6508-L6510)

```diff
-       BD = DD => JD => "number" === typeof JD && Number.isFinite(JD) ? (0, eD.B)(JD, DD) : void 0,
-       LD = DD => "boolean" === typeof DD ? DD : void 0,
-       SD = DD => JD => (0, sD.g)(DD, JD) ? JD : void 0,
+       HI = II => JI => "number" === typeof JI && Number.isFinite(JI) ? (0, eI.v)(JI, II) : void 0,
+       qI = II => "boolean" === typeof II ? II : void 0,
+       hI = II => JI => (0, rI.h)(II, JI) ? JI : void 0,
```

#### 583. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6512-L6514` → after: `L6512-L6514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6512-L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6512-L6514) · [Before (L6512-L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6512-L6514)

```diff
-         lookSensitivityX: BD(eD.pb),
-         lookSensitivityY: BD(eD.pb),
-         aimLookSensitivity: BD(eD.m),
+         lookSensitivityX: HI(eI.gb),
+         lookSensitivityY: HI(eI.gb),
+         aimLookSensitivity: HI(eI.k),
```

#### 584. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6517-L6519` → after: `L6517-L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6517-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6517-L6519) · [Before (L6517-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6517-L6519)

```diff
-         lookCurve: SD(pD.K),
-         lookDeadzone: BD(eD.G),
-         moveDeadzone: BD(eD.G),
+         lookCurve: hI(MI.G),
+         lookDeadzone: HI(eI.z),
+         moveDeadzone: HI(eI.z),
```

#### 585. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6528` → after: `L6528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6528) · [Before (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6528)

```diff
-         cursorSpeed: BD(eD.F),
+         cursorSpeed: HI(eI.w),
```

#### 586. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6530` → after: `L6530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6530) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6530)

```diff
-         buttonRepeat: SD(pD.p),
+         buttonRepeat: hI(MI.o),
```

#### 587. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6539) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6539)

```diff
-         gyroSensitivity: BD(eD.Z),
+         gyroSensitivity: HI(eI.N),
```

#### 588. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6541` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6541) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6541)

```diff
-         gyroButton: SD(pD.S),
+         gyroButton: hI(MI.Q),
```

#### 589. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6566` → after: `L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6566) · [Before (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6566)

```diff
-         for (const [FD, kD] of Object.entries(DD)) Object.prototype.hasOwnProperty.call(zD.j, FD) && (0, sD.g)(pD.S, kD) && (JD[FD] = kD);
+         for (const [iI, pI] of Object.entries(II)) Object.prototype.hasOwnProperty.call(uI.k, iI) && (0, rI.h)(MI.Q, pI) && (JI[iI] = pI);
```

#### 590. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6572` → after: `L6572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6572) · [Before (L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6572)

```diff
-         0 !== Object.keys(JD).length ? dD.h.setItem(hD, JD) : dD.h.removeItem(hD)
+         0 !== Object.keys(JI).length ? gI.g.setItem(DI, JI) : gI.g.removeItem(DI)
```

#### 591. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6575` → after: `L6575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6575) · [Before (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6575)

```diff
-         const DD = dD.h.getItem(hD),
+         const II = gI.g.getItem(DI),
```

#### 592. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6577` → after: `L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6577) · [Before (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6577)

```diff
-             const JD = "object" === typeof DD && null !== DD ? DD : {},
+             const JI = "object" === typeof II && null !== II ? II : {},
```

#### 593. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6587` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6587) · [Before (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6587)

```diff
-             return kD.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${kD.join(", ")}`), FD
+             return pI.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${pI.join(", ")}`), iI
```

#### 594. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6612` → after: `L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6612) · [Before (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6612)

```diff
-         return "auto" !== FD ? FD : null !== (DD = null === (JD = jD.f.getActivePad()) || void 0 === JD ? void 0 : JD.family) && void 0 !== DD ? DD : "xbox"
+         return "auto" !== iI ? iI : null !== (II = null === (JI = xI.e.getActivePad()) || void 0 === JI ? void 0 : JI.family) && void 0 !== II ? II : "xbox"
```

#### 595. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6623` → after: `L6623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6623) · [Before (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6623)

```diff
-           UD.h.zj(tD.i, CD), rD.some((JD => DD[JD] !== CD[JD])) && UD.h.zj(tD.e, CD)
+           mI.p.Mx(kI.j, CI), LI.some((JI => II[JI] !== CI[JI])) && mI.p.Mx(kI.h, CI)
```

#### 596. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6628` → after: `L6628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6628) · [Before (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6628)

```diff
-         return (0, xD.f)(tD.i, JD), DD
+         return (0, EI.d)(kI.j, JI), II
```

#### 597. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6631` → after: `L6631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6631) · [Before (L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6631)

```diff
-   11833: (DD, JD, FD) => {
+   12192: (II, JI, iI) => {
```

#### 598. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6633` → after: `L6633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6633) · [Before (L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6633)

```diff
-       e: () => sD
+       b: () => rI
```

#### 599. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6638` → after: `L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6638) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6638)

```diff
-   11323: (DD, JD, FD) => {
+   11694: (II, JI, iI) => {
```

#### 600. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6640-L6641` → after: `L6640-L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6640-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6640-L6641) · [Before (L6640-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6640-L6641)

```diff
-       b: () => tD.d,
-       f: () => rD
+       d: () => xI.e,
+       e: () => DI
```

#### 601. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6643-L6681` → after: `L6643-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6643-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6643-L6652) · [Before (L6643-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6643-L6681)

```diff
-     var kD = FD(11329),
-       sD = FD(11335);
-     const UD = .1,
-       xD = .3;
-     class dD {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(DD, JD) {
-         const FD = null === this.lastMs ? 0 : Math.min(Math.max(0, JD - this.lastMs), 100);
-         this.lastMs = JD;
-         const kD = Math.hypot(DD.x, DD.y);
-         if (kD >= xD) return this.anchor = null, void(this.returning = !0);
-         kD >= UD || (this.returning = !1);
-         const sD = this.anchor;
-         if (!sD || Math.hypot(DD.x - sD.x, DD.y - sD.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
- ... (23 more removed lines; see GitHub link above)
+     var pI = iI(11696),
+       rI = iI(11699),
+       mI = iI(11705),
+       EI = iI(11709),
+       gI = iI(1950),
+       wI = iI(1982),
+       MI = iI(1959),
+       uI = iI(11712),
+       xI = iI(2670);
+     const kI = mI.e.max,
```

#### 602. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6683-L6684` → after: `L6654-L6655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6654-L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6654-L6655) · [Before (L6683-L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6683-L6684)

```diff
-         const JD = new Array(kD.Q).fill(0);
-         for (let FD = 0; FD < kD.Q && FD < DD.buttons.length; FD++) {
+         const JI = new Array(pI.M).fill(0);
+         for (let iI = 0; iI < pI.M && iI < II.buttons.length; iI++) {
```

#### 603. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6686` → after: `L6657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6657) · [Before (L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6686)

```diff
-           JD[FD] = sD.pressed && !(0, kD.I)(FD) ? Math.max(sD.value, kD.w) : sD.value
+           JI[iI] = rI.pressed && !(0, pI.D)(iI) ? Math.max(rI.value, pI.t) : rI.value
```

#### 604. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6693-L6694` → after: `L6664-L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6664-L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6664-L6665) · [Before (L6693-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6693-L6694)

```diff
-           x: null !== (FD = DD.axes[JD]) && void 0 !== FD ? FD : 0,
-           y: null !== (kD = DD.axes[JD + 1]) && void 0 !== kD ? kD : 0
+           x: null !== (iI = II.axes[JI]) && void 0 !== iI ? iI : 0,
+           y: null !== (pI = II.axes[JI + 1]) && void 0 !== pI ? pI : 0
```

#### 605. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6699-L6700` → after: `L6670-L6671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6670-L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6670-L6671) · [Before (L6699-L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6699-L6700)

```diff
-         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uD.e;
-         this.readGamepads = DD, this.requireTrustedPads = JD, this.nativeReader = FD, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, thi … [truncated]
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EI.d;
+         this.readGamepads = II, this.requireTrustedPads = JI, this.nativeReader = iI, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, thi … [truncated]
```

#### 606. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6704` → after: `L6675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6675) · [Before (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6704)

```diff
-         }, this.Yj = DD => {
+         }, this.Tx = II => {
```

#### 607. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6711` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6682) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6711)

```diff
-             this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Yj))
+             this.anyPadConnected && (this.rafId = requestAnimationFrame(this.Tx))
```

#### 608. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6749` → after: `L6720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6720) · [Before (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6749)

```diff
-         return JD && JD.id === this.activeInfo.id ? DD : null
+         return JI && JI.id === this.activeInfo.id ? II : null
```

#### 609. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6772-L6773` → after: `L6743-L6747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6743-L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6743-L6747) · [Before (L6772-L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6772-L6773)

```diff
-             leftRest: new dD,
-             rightRest: new dD
+             leftInBandMs: null,
+             rightInBandMs: null,
+             lastPollMs: null,
+             leftRest: new mI.c,
+             rightRest: new mI.c
```

#### 610. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6776-L6777` → after: `L6750-L6753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6750-L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6750-L6753) · [Before (L6776-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6776-L6777)

```diff
-             tD = hD(FD, 2);
-           !sD.leftSettled && Math.hypot(zD.x, zD.y) < eD && (sD.leftSettled = !0), !sD.rightSettled && Math.hypot(tD.x, tD.y) < eD && (sD.rightSettled = !0), sD.leftRest.observe(zD, DD), sD.rightRest.observe(tD, DD);
+             DI = PI(iI, 2),
+             LI = "standard" === iI.mapping ? 0 : mI.g,
+             XI = null === rI.lastPollMs ? 0 : Math.min(Math.max(0, II - rI.lastPollMs), mI.f);
+           rI.lastPollMs = II, rI.leftInBandMs = Math.hypot(uI.x, uI.y) < kI ? null === rI.leftInBandMs ? 0 : rI.leftInBandMs + XI : null, rI.rightInBandMs = Math.hypot(DI.x, DI.y) < kI ? null === rI.rightInBandMs ? 0 : rI.rightInBandMs + XI : null, !rI.leftSettled && null !== rI. … [truncated]
```

#### 611. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6779` → after: `L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6755) · [Before (L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6779)

```diff
-             GD = (0, kD.q)(rD, sD.held),
+             hI = (0, pI.p)(HI, rI.held),
```

#### 612. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6798` → after: `L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6774) · [Before (L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6798)

```diff
-         const rD = null !== (FD = null === (sD = xD) || void 0 === sD ? void 0 : sD.slot.held) && void 0 !== FD ? FD : [],
+         const LI = null !== (iI = null === (rI = gI) || void 0 === rI ? void 0 : rI.slot.held) && void 0 !== iI ? iI : [],
```

#### 613. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6812` → after: `L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6788) · [Before (L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6812)

```diff
-           const xD = (0, kD.u)(JD);
+           const EI = (0, pI.r)(JI);
```

#### 614. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6819` → after: `L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6795) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6819)

```diff
-         return JD && (0, zD.i)(JD) ? (0, jD.c)(JD) : JD
+         return JI && (0, MI.h)(JI) ? (0, uI.c)(JI) : JI
```

#### 615. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6830` → after: `L6806-L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6806-L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6806-L6808) · [Before (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6830)

```diff
-         return !(0, pD.e)(DD.id) && ("standard" !== DD.mapping ? (this.warnedNonStandardIds.has(DD.id) || (this.warnedNonStandardIds.add(DD.id), console.warn(`Controller "${DD.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.truste … [truncated]
+         if ((0, gI.o)(II.id)) return !1;
+         const JI = !this.requireTrustedPads || this.trustedIndices.has(II.index);
+         return (0, gI.e)(II, this.androidChromium) ? JI : (this.warnedNonStandardIds.has(II.id) || (this.warnedNonStandardIds.add(II.id), console.warn(`Controller "${II.id}" has no standard button mapping, so it is ignored.`)), JI && (0, wI.d)(II), !1)
```

#### 616. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6836` → after: `L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6814) · [Before (L6836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6836)

```diff
-           family: (0, sD.d)(DD.id, DD.vendorName)
+           family: (0, rI.e)(II.id, II.vendorName)
```

#### 617. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6848` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6826) · [Before (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6848)

```diff
-         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Yj))
+         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.Tx))
```

#### 618. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6850` → after: `L6828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6828) · [Before (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6850)

```diff
-     }(uD.f, !0);
+     }(EI.e, !0);
```

#### 619. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6853` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6831) · [Before (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6853)

```diff
-   11848: (DD, JD, FD) => {
+   12208: (II, JI, iI) => {
```

#### 620. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6872` → after: `L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6850) · [Before (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6872)

```diff
-   11980: (DD, JD, FD) => {
+   12331: (II, JI, iI) => {
```

#### 621. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6874-L6875` → after: `L6852-L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6852-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6852-L6853) · [Before (L6874-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6874-L6875)

```diff
-       c: () => xD,
-       g: () => dD
+       d: () => EI,
+       f: () => gI
```

#### 622. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6877-L6878` → after: `L6855-L6856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6855-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6855-L6856) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6877-L6878)

```diff
-     var kD = FD(22),
-       sD = FD(11969);
+     var pI = iI(19),
+       rI = iI(12316);
```

#### 623. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6882` → after: `L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6860) · [Before (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6882)

```diff
-         DD !== UD && (UD = DD, kD.h.zj(sD.l, UD))
+         II !== mI && (mI = II, pI.p.Mx(rI.k, mI))
```

#### 624. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6885` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6863) · [Before (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6885)

```diff
-   11971: (DD, JD, FD) => {
+   12325: (II, JI, iI) => {
```

#### 625. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6888` → after: `L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6866) · [Before (L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6888)

```diff
-       g: () => uD
+       h: () => wI
```

#### 626. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6890-L6891` → after: `L6868-L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6868-L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6868-L6869) · [Before (L6890-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6890-L6891)

```diff
-     var kD = FD(22),
-       sD = FD(11969);
+     var pI = iI(19),
+       rI = iI(12316);
```

#### 627. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6899` → after: `L6877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6877) · [Before (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6899)

```diff
-         }, kD.h.zj(sD.p, UD))
+         }, pI.p.Mx(rI.l, mI))
```

#### 628. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6902` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6880) · [Before (L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6902)

```diff
-   11984: (DD, JD, FD) => {
+   12335: (II, JI, iI) => {
```

#### 629. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6904` → after: `L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6882) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6904)

```diff
-       e: () => xD,
+       b: () => EI,
```

#### 630. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6907-L6908` → after: `L6885-L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6885-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6885-L6886) · [Before (L6907-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6907-L6908)

```diff
-     var kD = FD(22),
-       sD = FD(11969);
+     var pI = iI(19),
+       rI = iI(12316);
```

#### 631. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6912` → after: `L6890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6890) · [Before (L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6912)

```diff
-         DD !== UD && (UD = DD, kD.h.zj(sD.s, UD))
+         II !== mI && (mI = II, pI.p.Mx(rI.m, mI))
```

#### 632. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6915` → after: `L6893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6893) · [Before (L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6915)

```diff
-   12087: (DD, JD, FD) => {
+   12436: (II, JI, iI) => {
```

#### 633. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6917-L6918` → after: `L6895-L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6895-L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6895-L6896) · [Before (L6917-L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6917-L6918)

```diff
-       c: () => xD,
-       f: () => dD
+       e: () => EI,
+       g: () => gI
```

#### 634. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6920-L6921` → after: `L6898-L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6898-L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6898-L6899) · [Before (L6920-L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6920-L6921)

```diff
-     var kD = FD(22),
-       sD = FD(11969);
+     var pI = iI(19),
+       rI = iI(12316);
```

#### 635. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6925` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6903) · [Before (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6925)

```diff
-         DD !== UD && (UD = DD, kD.h.zj(sD.u, UD))
+         II !== mI && (mI = II, pI.p.Mx(rI.q, mI))
```

#### 636. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6928` → after: `L6906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6906) · [Before (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6928)

```diff
-   11908: (DD, JD, FD) => {
+   12255: (II, JI, iI) => {
```

#### 637. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6930` → after: `L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6908) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6930)

```diff
-       e: () => kD
+       b: () => pI
```

#### 638. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6947` → after: `L6925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6925) · [Before (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6947)

```diff
-   11400: (DD, JD, FD) => {
+   11760: (II, JI, iI) => {
```

#### 639. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6949` → after: `L6927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6927) · [Before (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6949)

```diff
-       e: () => jD,
+       c: () => xI,
```

#### 640. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6951-L6953` → after: `L6929-L6931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6929-L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6929-L6931) · [Before (L6951-L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6951-L6953)

```diff
-       i: () => dD,
-       l: () => LD,
-       p: () => BD
+       j: () => gI,
+       n: () => qI,
+       r: () => HI
```

#### 641. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6955-L6957` → after: `L6933-L6935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6933-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6933-L6935) · [Before (L6955-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6955-L6957)

```diff
-     var kD = FD(27),
-       sD = FD(11369),
-       UD = FD(11329);
+     var pI = iI(32),
+       rI = iI(11732),
+       mI = iI(11696);
```

#### 642. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6960` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6938) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6960)

```diff
-           return FD(11403)
+           return iI(11764)
```

#### 643. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6965` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6943) · [Before (L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6965)

```diff
-       dD = [...UD.S, "LeftStick", "RightStick"],
+       gI = [...mI.Q, "LeftStick", "RightStick"],
```

#### 644. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6987` → after: `L6965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6965) · [Before (L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6987)

```diff
-         return null !== (FD = null === (kD = zD[pD[DD]]) || void 0 === kD ? void 0 : kD[JD]) && void 0 !== FD ? FD : 1
+         return null !== (iI = null === (pI = uI[MI[II]]) || void 0 === pI ? void 0 : pI[JI]) && void 0 !== iI ? iI : 1
```

#### 645. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6990` → after: `L6968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6968) · [Before (L6990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L6990)

```diff
-         const FD = `./${pD[DD]}/${JD}.svg`;
+         const iI = `./${MI[II]}/${JI}.svg`;
```

#### 646. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7011` → after: `L6989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6989) · [Before (L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L7011)

```diff
-         DD !== GD && (GD = DD, kD.h.setItem(rD, DD), hD(DD))
+         II !== XI && (XI = II, pI.g.setItem(LI, II), DI(II))
```

#### 647. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7014-L7015` → after: `L6992-L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6992-L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6992-L6993) · [Before (L7014-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L7014-L7015)

```diff
-         const DD = kD.h.getItem(rD);
-         (0, sD.f)(DD) && DD !== GD && (GD = DD, hD(DD))
+         const II = pI.g.getItem(LI);
+         (0, rI.c)(II) && II !== XI && (XI = II, DI(II))
```

#### 648. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7018` → after: `L6996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6996) · [Before (L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L7018)

```diff
-   12108: (DD, JD, FD) => {
+   12463: (II, JI, iI) => {
```

#### 649. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7020` → after: `L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/controller.js#L6998) · [Before (L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/controller.js#L7020)

```diff
-       d: () => ND,
+       e: () => sI,
```
