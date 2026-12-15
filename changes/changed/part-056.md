# Changed — Bundle Modifications Report (Part 056 / 143)

- **Updated at**: `2026-12-15T20:42 JST`
- **Part**: `56 / 143` (**442** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 055](part-055.md) · [Part 057 →](part-057.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c · continued)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L297-L298` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L297-L298) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L297-L298)

```diff
-             bY = [`${YY.frames} frames (${YY.looked} looked, ${YY.idle} idle${"wasm"===yY.q.client?`, ${YY.sf} carried`:""})`, `dt avg ${fY(QY)} min ${fY(YY.dtMin)} max ${fY(YY.dtMax)}, ${YY.longFrames} long`, `${YY.events} mousemoves (max ${ZY(YY.eventMax)} px, ${YY.bigEvents} b … [truncated]
-           YY.dropped > 0 && bY.push(`${YY.dropped} doubled spike copies dropped`), YY.cameraSets > 0 && bY.push(`${YY.cameraSets} camera sets`), YY.cameraSetsLost > 0 && bY.push(`${YY.cameraSetsLost} camera set records lost`), YY.lost > 0 && bY.push(`${YY.lost} records lost`), YY … [truncated]
+             EO = [`${OO.frames} frames (${OO.looked} looked, ${OO.idle} idle${"wasm"===HO.q.client?`, ${OO.AV} carried`:""})`, `dt avg ${VO(yO)} min ${VO(OO.dtMin)} max ${VO(OO.dtMax)}, ${OO.longFrames} long`, `${OO.events} mousemoves (max ${hO(OO.eventMax)} px, ${OO.bigEvents} b … [truncated]
+           OO.dropped > 0 && EO.push(`${OO.dropped} doubled spike copies dropped`), OO.cameraSets > 0 && EO.push(`${OO.cameraSets} camera sets`), OO.cameraSetsLost > 0 && EO.push(`${OO.cameraSetsLost} camera set records lost`), OO.lost > 0 && EO.push(`${OO.lost} records lost`), OO … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L300)

```diff
-           YY.events > 0 && lY.push(`moves by pointer: ${Array.from(YY.pointers,(YY=>{let[QY,bY]=YY;return`${QY} ${bY}`})).join(", ")}`), "wasm" === yY.q.client && lY.push(`menu ${YY.menuFrames}, frozen ${YY.frozenFrames}, lockless ${YY.locklessFrames} frames`, `moves dropped: unp … [truncated]
+           OO.events > 0 && kO.push(`moves by pointer: ${Array.from(OO.pointers,(OO=>{let[yO,EO]=OO;return`${yO} ${EO}`})).join(", ")}`), "wasm" === HO.q.client && kO.push(`menu ${OO.menuFrames}, frozen ${OO.frozenFrames}, lockless ${OO.locklessFrames} frames`, `moves dropped: unp … [truncated]
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L308)

```diff
-           (0, HY.j)("look", `start: ${YY} client, dpr ${window.devicePixelRatio}, screen ${QY.width}x${QY.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
+           (0, LO.j)("look", `start: ${OO} client, dpr ${window.devicePixelRatio}, screen ${yO.width}x${yO.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L319)

```diff
-           this.topicOn && !this.remote && (0, HY.i)("look", (() => yY.q.dumpText()))
+           this.topicOn && !this.remote && (0, LO.g)("look", (() => HO.q.dumpText()))
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L334)

```diff
-           this.counted(yY.d.stepsLost, YY[0]), this.counted(yY.d.droppedCopies, YY[1]);
+           this.counted(HO.b.stepsLost, OO[0]), this.counted(HO.b.droppedCopies, OO[1]);
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L338-L340` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L338-L340) · [Before (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L338-L340)

```diff
-         if (QY.length >= lY.c) {
-           this.counted(yY.d.cameraSetsLost, QY[0]);
-           for (let YY = lY.c; YY + lY.d <= QY.length; YY += lY.d) yY.q.cameraSet(QY, YY), this.topicOn && (this.tally.cameraSets++, this.outlier(VY(QY, YY)))
+         if (yO.length >= kO.d) {
+           this.counted(HO.b.cameraSetsLost, yO[0]);
+           for (let OO = kO.d; OO + kO.e <= yO.length; OO += kO.e) HO.q.cameraSet(yO, OO), this.topicOn && (this.tally.cameraSets++, this.outlier(BO(yO, OO)))
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L344)

```diff
-         this.counted(yY.d.droppedCopies, 1)
+         this.counted(HO.b.droppedCopies, 1)
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L350)

```diff
-         YY === yY.d.droppedCopies ? bY.dropped += QY : YY === yY.d.stepsLost ? bY.lost += QY : bY.cameraSetsLost += QY
+         OO === HO.b.droppedCopies ? EO.dropped += yO : OO === HO.b.stepsLost ? EO.lost += yO : EO.cameraSetsLost += yO
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/304.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/304.js#L378)

```diff
-       } = await bY.e(39).then((() => bY(9537)));
+       } = await EO.e(39).then((() => EO(9277)));
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   41337: (YY, QY, bY) => {
+   41013: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/305.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/305.js#L8-L13)

```diff
-     bY(6802);
-     var lY = bY(64),
-       HY = bY(1776),
-       vY = bY(6808),
-       qY = bY(6414),
-       BY = bY(1418);
+     EO(6605);
+     var kO = EO(58),
+       LO = EO(1631),
+       zO = EO(6609),
+       nO = EO(6235),
+       dO = EO(1265);
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/305.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/305.js#L22)

```diff
-             YY.saved = !0, (0, qY.n)(bY), QY()
+             OO.saved = !0, (0, nO.s)(EO), yO()
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/305.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/305.js#L30)

```diff
-           YY.saved || (0, qY.r)("popup")
+           OO.saved || (0, nO.t)("popup")
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/305.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/305.js#L41-L42)

```diff
-         (0, qY.j)()
-       }), []), (0, BY.jsx)(vY.c, {
+         (0, nO.p)()
+       }), []), (0, dO.jsx)(zO.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   41371: (YY, QY, bY) => {
+   41065: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L8-L16) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L8-L16)

```diff
-     var lY = bY(64),
-       HY = bY(6898),
-       vY = bY(38514),
-       qY = bY(41376),
-       BY = bY(41409),
-       VY = bY(6874),
-       yY = bY(40842),
-       pY = bY(40847),
-       ZY = bY(6890);
+     var kO = EO(58),
+       LO = EO(6697),
+       zO = EO(38226),
+       nO = EO(41068),
+       dO = EO(41097),
+       BO = EO(6679),
+       HO = EO(40471),
+       QO = EO(40483),
+       hO = EO(6693);
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L23)

```diff
-         this.container = YY, this.onDone = bY, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.AZ = () => {
+         this.container = OO, this.onDone = EO, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.xh = () => {
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L29)

```diff
-               if (void 0 !== ZY.h.current().still(bY)) return;
+               if (void 0 !== hO.f.current().still(EO)) return;
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L58)

```diff
-               const qY = null !== (HY = this.shownSince.get(lY)) && void 0 !== HY ? HY : this.frame;
+               const nO = null !== (LO = this.shownSince.get(kO)) && void 0 !== LO ? LO : this.frame;
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L61-L62) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L61-L62)

```diff
-               const BY = (0, pY.l)(vY);
-               null !== BY ? (ZY.h.keep(bY, BY), QY--) : this.shownSince.set(lY, this.frame)
+               const dO = (0, QO.m)(zO);
+               null !== dO ? (hO.f.keep(EO, dO), yO--) : this.shownSince.set(kO, this.frame)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L64-L65) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L64-L65)

```diff
-           this.cancelFrame = fY(this.AZ)
-         }, this.keys = (0, ZY.d)(QY), this.endAfter(6e4), this.cancelFrame = fY(this.AZ)
+           this.cancelFrame = VO(this.xh)
+         }, this.keys = (0, hO.c)(yO), this.endAfter(6e4), this.cancelFrame = VO(this.xh)
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L79-L82` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L79-L82) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L79-L82)

```diff
-     var oY = bY(4447),
-       FY = bY(3152),
-       xY = bY(446),
-       KY = bY(4779);
+     var gO = EO(4308),
+       wO = EO(3088),
+       bO = EO(404),
+       DO = EO(4661);
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L103)

```diff
-               const bY = (0, xY.jc)(function(YY) {
+               const EO = (0, bO.Pb)(function(OO) {
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L105)

```diff
-                 return QY.length > 0 ? QY : FY.e
+                 return yO.length > 0 ? yO : wO.f
```

#### 11. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L123)

```diff
-           return null !== (QY = bY.get(YY.name)) && void 0 !== QY ? QY : null
+           return null !== (yO = EO.get(OO.name)) && void 0 !== yO ? yO : null
```

#### 12. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L127)

```diff
-     var DY = bY(1418);
+     var RO = EO(1265);
```

#### 13. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L139)

```diff
-         FY = QY.map((YY => Object.entries((0, HY.i)(YY.cosmetics)))),
+         wO = yO.map((OO => Object.entries((0, LO.n)(OO.cosmetics)))),
```

#### 14. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L144-L147` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L144-L147) · [Before (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L144-L147)

```diff
-             size: 0 === QY ? VY.h : VY.l,
-             Um: null,
-             animation: qY.i,
-             lift: VY.d
+             size: 0 === yO ? BO.g : BO.h,
+             JG: null,
+             animation: nO.h,
+             lift: BO.c
```

#### 15. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L160)

```diff
-         LY = (0, lY.useMemo)((() => void 0 === AY ? KY : {
+         FO = (0, kO.useMemo)((() => void 0 === cO ? DO : {
```

#### 16. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L164)

```diff
-       return (0, BY.c)(pY, vY.d, LY), (0, lY.useEffect)((() => {
+       return (0, dO.b)(QO, zO.f, FO), (0, kO.useEffect)((() => {
```

#### 17. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L179)

```diff
-   41409: (YY, QY, bY) => {
+   41097: (OO, yO, EO) => {
```

#### 18. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L181-L184` → after: `L181-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L181-L184) · [Before (L181-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L181-L184)

```diff
-       c: () => vY
-     });
-     var lY = bY(64),
-       HY = bY(5439);
+       b: () => zO
+     });
+     var kO = EO(58),
+       LO = EO(5309);
```

#### 19. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L204)

```diff
-   41376: (YY, QY, bY) => {
+   41068: (OO, yO, EO) => {
```

#### 20. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L206-L211` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L206-L211) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L206-L211)

```diff
-       b: () => fY,
-       e: () => ZY,
-       i: () => VY
-     });
-     var lY = bY(41388),
-       HY = bY(41385);
+       c: () => VO,
+       d: () => hO,
+       h: () => BO
+     });
+     var kO = EO(41084),
+       LO = EO(41077);
```

#### 21. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L218-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L218-L219) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L218-L219)

```diff
-           Iv: "catmull-rom-spline",
-           point: [bY, lY, HY + (.5 === YY ? QY : 0)]
+           Wz: "catmull-rom-spline",
+           point: [EO, kO, LO + (.5 === OO ? yO : 0)]
```

#### 22. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L226)

```diff
-         Wv: 3200,
+         Xz: 3200,
```

#### 23. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L228)

```diff
-         Ev: {
+         Cz: {
```

#### 24. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L233)

```diff
-                 Iv: "catmull-rom-spline",
+                 Wz: "catmull-rom-spline",
```

#### 25. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L242)

```diff
-                 Iv: "catmull-rom-spline",
+                 Wz: "catmull-rom-spline",
```

#### 26. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L257)

```diff
-       VY = (0, HY.c)((0, lY.h)(BY), "mobIdle"),
+       BO = (0, LO.e)((0, kO.c)(dO), "mobIdle"),
```

#### 27. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L260-L261` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L260-L261) · [Before (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L260-L261)

```diff
-       ZY = (0, HY.c)((0, lY.h)(yY), "gunReady"),
-       fY = (0, HY.c)((0, lY.h)(pY), "gunAimed")
+       hO = (0, LO.e)((0, kO.c)(HO), "gunReady"),
+       VO = (0, LO.e)((0, kO.c)(QO), "gunAimed")
```

#### 28. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L263)

```diff
-   41385: (YY, QY, bY) => {
+   41077: (OO, yO, EO) => {
```

#### 29. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L265-L266` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L265-L266) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L265-L266)

```diff
-       c: () => HY,
-       d: () => vY
+       e: () => LO,
+       f: () => zO
```

#### 30. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/306.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/306.js#L276)

```diff
-       return null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
+       return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   54785: (YY, QY, bY) => {
+   54414: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L8-L9)

```diff
-     var lY = bY(64),
-       HY = bY(1391),
+     var kO = EO(58),
+       LO = EO(1230),
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L11-L17) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L11-L17)

```diff
-       qY = bY(38514),
-       BY = bY(41376),
-       VY = bY(41409),
-       yY = bY(2596),
-       pY = bY(41710),
-       ZY = bY(41718),
-       fY = bY(1418);
+       nO = EO(38226),
+       dO = EO(41068),
+       BO = EO(41097),
+       HO = EO(2498),
+       QO = EO(41379),
+       hO = EO(41385),
+       VO = EO(1265);
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L25)

```diff
-         FY = HY.winners.slice(0, (0, pY.r)(HY)),
+         wO = LO.winners.slice(0, (0, QO.o)(LO)),
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L28)

```diff
-           cosmetics: (0, pY.e)(YY, CY.byId),
+           cosmetics: (0, QO.b)(OO, tO.byId),
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L30-L32` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L30-L32) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L30-L32)

```diff
-           Um: null,
-           animation: BY.i
-         })))), [HY.HZ]),
+           JG: null,
+           animation: dO.h
+         })))), [LO.Dh]),
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L37)

```diff
-       return (0, VY.c)(oY, qY.d, eY), (0, fY.jsxs)("div", {
+       return (0, BO.b)(gO, nO.f, UO), (0, VO.jsxs)("div", {
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L41)

```diff
-           "--teamColour": null !== (QY = null === (bY = FY[0]) || void 0 === bY ? void 0 : bY.colour) && void 0 !== QY ? QY : void 0
+           "--teamColour": null !== (yO = null === (EO = wO[0]) || void 0 === EO ? void 0 : EO.colour) && void 0 !== yO ? yO : void 0
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L58)

```diff
-             }), (0, fY.jsx)(ZY.e, {
+             }), (0, VO.jsx)(hO.c, {
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L69)

```diff
-   41409: (YY, QY, bY) => {
+   41097: (OO, yO, EO) => {
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L71)

```diff
-       c: () => vY
+       b: () => zO
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L73-L74` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L73-L74) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L73-L74)

```diff
-     var lY = bY(64),
-       HY = bY(5439);
+     var kO = EO(58),
+       LO = EO(5309);
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L94)

```diff
-   41376: (YY, QY, bY) => {
+   41068: (OO, yO, EO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L96-L98` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L96-L98) · [Before (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L96-L98)

```diff
-       b: () => fY,
-       e: () => ZY,
-       i: () => VY
+       c: () => VO,
+       d: () => hO,
+       h: () => BO
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L100-L101)

```diff
-     var lY = bY(41388),
-       HY = bY(41385);
+     var kO = EO(41084),
+       LO = EO(41077);
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L108-L109` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L108-L109) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L108-L109)

```diff
-           Iv: "catmull-rom-spline",
-           point: [bY, lY, HY + (.5 === YY ? QY : 0)]
+           Wz: "catmull-rom-spline",
+           point: [EO, kO, LO + (.5 === OO ? yO : 0)]
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L116)

```diff
-         Wv: 3200,
+         Xz: 3200,
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L118)

```diff
-         Ev: {
+         Cz: {
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L123)

```diff
-                 Iv: "catmull-rom-spline",
+                 Wz: "catmull-rom-spline",
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L132)

```diff
-                 Iv: "catmull-rom-spline",
+                 Wz: "catmull-rom-spline",
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L147)

```diff
-       VY = (0, HY.c)((0, lY.h)(BY), "mobIdle"),
+       BO = (0, LO.e)((0, kO.c)(dO), "mobIdle"),
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L150-L151)

```diff
-       ZY = (0, HY.c)((0, lY.h)(yY), "gunReady"),
-       fY = (0, HY.c)((0, lY.h)(pY), "gunAimed")
+       hO = (0, LO.e)((0, kO.c)(HO), "gunReady"),
+       VO = (0, LO.e)((0, kO.c)(QO), "gunAimed")
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L153)

```diff
-   41385: (YY, QY, bY) => {
+   41077: (OO, yO, EO) => {
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L155-L156) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L155-L156)

```diff
-       c: () => HY,
-       d: () => vY
+       e: () => LO,
+       f: () => zO
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/307.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/307.js#L166)

```diff
-       return null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
+       return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   41393: (YY, QY, bY) => {
+   41091: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L6-L8)

```diff
-       c: () => BY,
-       e: () => qY,
-       f: () => HY
+       d: () => dO,
+       g: () => nO,
+       h: () => LO
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L51)

```diff
-             const bY = lY && qY > 1 ? QY / qY : QY;
+             const EO = kO && nO > 1 ? yO / nO : yO;
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L69)

```diff
-       return Number.isNaN(YY) ? bY : Math.min(QY, Math.max(-QY, YY))
+       return Number.isNaN(OO) ? EO : Math.min(yO, Math.max(-yO, OO))
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L72)

```diff
-   41388: (YY, QY, bY) => {
+   41084: (OO, yO, EO) => {
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L74-L75` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L74-L75) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L74-L75)

```diff
-       d: () => VY,
-       h: () => BY
+       b: () => BO,
+       c: () => dO
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L77-L83` → after: `L77-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L77-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L77-L83) · [Before (L77-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L77-L83)

```diff
-     var lY = bY(41402),
-       HY = bY(446),
-       vY = bY(2494),
-       qY = bY(41393);
- 
-     function BY(YY) {
-       if ("Wv" in YY) return rY.createAnimationScript(YY);
+     var kO = EO(41094),
+       LO = EO(404),
+       zO = EO(2382),
+       nO = EO(41091);
+ 
+     function dO(OO) {
+       if ("Xz" in OO) return ZO.createAnimationScript(OO);
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L88-L89` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L88-L89) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L88-L89)

```diff
-       const vY = YY.Wv <= 0 ? 1 : QY + bY * Math.max(0, HY) / YY.Wv;
-       return YY.tv === lY.l.LoopOnLastFrame ? vY % 1 : YY.tv === lY.l.NoLoop && vY >= 1 ? null : Math.min(1, vY)
+       const zO = OO.Xz <= 0 ? 1 : yO + EO * Math.max(0, LO) / OO.Xz;
+       return OO.az === kO.m.LoopOnLastFrame ? zO % 1 : OO.az === kO.m.NoLoop && zO >= 1 ? null : Math.min(1, zO)
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L94)

```diff
-           Wv: QY,
+           Xz: yO,
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L96)

```diff
-           Ev: lY
+           Cz: kO
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L99-L101` → after: `L99-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L99-L101) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L99-L101)

```diff
-           Wv: Math.round(QY),
-           tv: this.createLoopMode(null !== bY && void 0 !== bY && bY),
-           Ev: this.createNodeSkeletonAnimationScript(null !== lY && void 0 !== lY ? lY : null)
+           Xz: Math.round(yO),
+           az: this.createLoopMode(null !== EO && void 0 !== EO && EO),
+           Cz: this.createNodeSkeletonAnimationScript(null !== kO && void 0 !== kO ? kO : null)
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L107)

```diff
-             return lY.l.NoLoop;
+             return kO.m.NoLoop;
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L109)

```diff
-             return lY.l.LoopOnLastFrame;
+             return kO.m.LoopOnLastFrame;
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L111-L113` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L111-L113) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L111-L113)

```diff
-             return lY.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${YY}`)
+             return kO.m.HoldOnLastFrame
+         }
+         throw new Error(`Invalid loop mode schema: ${OO}`)
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L148-L150` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L148-L150) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L148-L150)

```diff
-             QY = null !== (qY = HY[yY - 1]) && void 0 !== qY ? qY : YY,
-             lY = null !== (BY = HY[yY + 1]) && void 0 !== BY ? BY : YY,
-             pY = null !== (VY = HY[yY + 2]) && void 0 !== VY ? VY : lY;
+             yO = null !== (nO = LO[HO - 1]) && void 0 !== nO ? nO : OO,
+             kO = null !== (dO = LO[HO + 1]) && void 0 !== dO ? dO : OO,
+             QO = null !== (BO = LO[HO + 2]) && void 0 !== BO ? BO : kO;
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L161)

```diff
-         if ("object" === typeof QY && "point" in QY) vY = null !== (qY = QY.Iv) && void 0 !== qY ? qY : null, lY = QY.point, HY = QY.point;
+         if ("object" === typeof yO && "point" in yO) zO = null !== (nO = yO.Wz) && void 0 !== nO ? nO : null, kO = yO.point, LO = yO.point;
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L164)

```diff
-           vY = null !== (BY = QY.Iv) && void 0 !== BY ? BY : null, lY = QY.pre, HY = QY.post
+           zO = null !== (dO = yO.Wz) && void 0 !== dO ? dO : null, kO = yO.pre, LO = yO.post
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L168)

```diff
-           Iv: this.createLerpMode(vY),
+           Wz: this.createLerpMode(zO),
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L192-L194` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L192-L194) · [Before (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L192-L194)

```diff
-           Wv: Math.round(1e3 * YY),
-           tv: this.createLoopMode(null !== QY && void 0 !== QY && QY),
-           Ev: this.createNodeSkeletonAnimationScript(null !== bY && void 0 !== bY ? bY : null)
+           Xz: Math.round(1e3 * OO),
+           az: this.createLoopMode(null !== yO && void 0 !== yO && yO),
+           Cz: this.createNodeSkeletonAnimationScript(null !== EO && void 0 !== EO ? EO : null)
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L200)

```diff
-             return lY.l.NoLoop;
+             return kO.m.NoLoop;
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L202)

```diff
-             return lY.l.LoopOnLastFrame;
+             return kO.m.LoopOnLastFrame;
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L204-L206` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L204-L206) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L204-L206)

```diff
-             return lY.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid Blockbench loop mode schema: ${YY}`)
+             return kO.m.HoldOnLastFrame
+         }
+         throw new Error(`Invalid Blockbench loop mode schema: ${OO}`)
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L224-L226` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L224-L226) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L224-L226)

```diff
-           rotation: this.createAnimationTimeline(null !== QY && void 0 !== QY ? QY : null, DY, CY, !0),
-           position: this.createAnimationTimeline(null !== bY && void 0 !== bY ? bY : null, AY, FY, !1),
-           scale: this.createAnimationTimeline(null !== lY && void 0 !== lY ? lY : null, xY, FY, !1)
+           rotation: this.createAnimationTimeline(null !== yO && void 0 !== yO ? yO : null, RO, tO, !0),
+           position: this.createAnimationTimeline(null !== EO && void 0 !== EO ? EO : null, cO, wO, !1),
+           scale: this.createAnimationTimeline(null !== kO && void 0 !== kO ? kO : null, bO, wO, !1)
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L259` → after: `L257-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L257-L259) · [Before (L257-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L257-L259)

```diff
-             QY = null !== (qY = HY[yY - 1]) && void 0 !== qY ? qY : YY,
-             lY = null !== (BY = HY[yY + 1]) && void 0 !== BY ? BY : YY,
-             pY = null !== (VY = HY[yY + 2]) && void 0 !== VY ? VY : lY;
+             yO = null !== (nO = LO[HO - 1]) && void 0 !== nO ? nO : OO,
+             kO = null !== (dO = LO[HO + 1]) && void 0 !== dO ? dO : OO,
+             QO = null !== (BO = LO[HO + 2]) && void 0 !== BO ? BO : kO;
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L271)

```diff
-           vY = null !== (qY = QY.lerp_mode) && void 0 !== qY ? qY : null, HY = bY(QY.post), lY = void 0 !== QY.pre ? bY(QY.pre) : HY
+           zO = null !== (nO = yO.lerp_mode) && void 0 !== nO ? nO : null, LO = EO(yO.post), kO = void 0 !== yO.pre ? EO(yO.pre) : LO
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L278)

```diff
-           Iv: this.createLerpMode(vY),
+           Wz: this.createLerpMode(zO),
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L303-L304` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L303-L304) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L303-L304)

```diff
-         sv: yY,
-         nv: ZY
+         Az: HO,
+         ez: hO
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L310-L312` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L310-L312) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L310-L312)

```diff
-         av: HY.d.computeShortestRotation(YY, bY) / vY,
-         Xv: HY.d.computeShortestRotation(QY, lY) / qY,
-         delta: HY.d.computeShortestRotation(QY, bY)
+         Mz: LO.c.computeShortestRotation(OO, EO) / zO,
+         yn: LO.c.computeShortestRotation(yO, kO) / nO,
+         delta: LO.c.computeShortestRotation(yO, EO)
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L322-L323` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L322-L323) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L322-L323)

```diff
-         av: (HY[fY] - YY[fY]) / VY,
-         Xv: (qY[fY] - bY[fY]) / pY,
+         Mz: (LO[VO] - OO[VO]) / BO,
+         yn: (nO[VO] - EO[VO]) / QO,
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L327-L328` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L327-L328) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L327-L328)

```diff
-         sv: yY,
-         nv: ZY
+         Az: HO,
+         ez: hO
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L341-L346` → after: `L341-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L341-L346) · [Before (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L341-L346)

```diff
-       return Number.isFinite(YY) ? Math.min(qY.f, Math.max(-qY.f, YY)) : YY
-     }
- 
-     function DY(YY) {
-       const [QY, bY, lY] = YY, qY = -(0, vY.j)(QY), BY = -(0, vY.j)(bY), VY = (0, vY.j)(lY), yY = HY.d.quaternionFromEulerZYX(qY, BY, VY);
-       return HY.d.eulerYXZFromQuaternion(yY)
+       return Number.isFinite(OO) ? Math.min(nO.h, Math.max(-nO.h, OO)) : OO
+     }
+ 
+     function RO(OO) {
+       const [yO, EO, kO] = OO, nO = -(0, zO.h)(yO), dO = -(0, zO.h)(EO), BO = (0, zO.h)(kO), HO = LO.c.quaternionFromEulerZYX(nO, dO, BO);
+       return LO.c.eulerYXZFromQuaternion(HO)
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L360-L364` → after: `L360-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L360-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L360-L364) · [Before (L360-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L360-L364)

```diff
-       return [QY >= 0 ? Math.PI - QY : -Math.PI - QY, mY(bY + Math.PI), mY(lY + Math.PI)]
-     }
- 
-     function mY(YY) {
-       return HY.d.mod(YY + Math.PI, 2 * Math.PI) - Math.PI
+       return [yO >= 0 ? Math.PI - yO : -Math.PI - yO, fO(EO + Math.PI), fO(kO + Math.PI)]
+     }
+ 
+     function fO(OO) {
+       return LO.c.mod(OO + Math.PI, 2 * Math.PI) - Math.PI
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L368)

```diff
-       return Math.abs(HY.d.computeShortestRotation(YY[0], QY[0])) + Math.abs(HY.d.computeShortestRotation(YY[1], QY[1])) + Math.abs(HY.d.computeShortestRotation(YY[2], QY[2]))
+       return Math.abs(LO.c.computeShortestRotation(OO[0], yO[0])) + Math.abs(LO.c.computeShortestRotation(OO[1], yO[1])) + Math.abs(LO.c.computeShortestRotation(OO[2], yO[2]))
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L372)

```diff
-   41402: (YY, QY, bY) => {
+   41094: (OO, yO, EO) => {
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/308.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/308.js#L377)

```diff
-       l: () => HY
+       m: () => LO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   41423: (YY, QY, bY) => {
+   41107: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L8-L17) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L8-L17)

```diff
-     var lY = bY(1233),
-       HY = bY(2472),
-       vY = bY(1644),
-       qY = bY(2418),
-       BY = bY(16),
-       VY = bY(2834),
-       yY = bY(1521),
-       pY = bY(1163),
-       ZY = bY(1447),
-       fY = bY(2850);
+     var kO = EO(1118),
+       LO = EO(2357),
+       zO = EO(1484),
+       nO = EO(2300),
+       dO = EO(21),
+       BO = EO(2743),
+       HO = EO(1363),
+       QO = EO(1042),
+       hO = EO(1286),
+       VO = EO(2753);
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L20)

```diff
-         await qY.d;
+         await nO.c;
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L22)

```diff
-           bY = pY.e.heldConflict();
+           EO = QO.c.heldConflict();
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L27)

```diff
-           lY = await (0, ZY.postJsonWithMetricsCookiesAndJsonResponse)(`${yY.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+           kO = await (0, hO.postJsonWithMetricsCookiesAndJsonResponse)(`${HO.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L39)

```diff
-             return "hasProgress" === QY.reason && (null === (bY = pY.e.heldConflict()) || void 0 === bY ? void 0 : bY.pageAccountId) !== YY.pageAccountId ? void FY("held", YY) : (await pY.e.settle(), void FY("hasProgress" === QY.reason ? "kp" : QY.reason, YY))
+             return "hasProgress" === yO.reason && (null === (EO = QO.c.heldConflict()) || void 0 === EO ? void 0 : EO.pageAccountId) !== OO.pageAccountId ? void wO("held", OO) : (await QO.c.settle(), void wO("hasProgress" === yO.reason ? "hh" : yO.reason, OO))
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L48)

```diff
-           } = QY, vY = await (0, fY.g)(lY, {
+           } = yO, zO = await (0, VO.h)(kO, {
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L52-L53` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L52-L53) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L52-L53)

```diff
-           if (vY !== lY.accountId) return void console.error(`The app's guest backup gave the device ${lY.accountId}, but it signed in as ${vY}`);
-           (0, VY.g)(await ZY.userContextManager.getCurrentUserContext(), "welcomeBack")
+           if (zO !== kO.accountId) return void console.error(`The app's guest backup gave the device ${kO.accountId}, but it signed in as ${zO}`);
+           (0, BO.f)(await hO.userContextManager.getCurrentUserContext(), "welcomeBack")
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/309.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/309.js#L65)

```diff
-       return bY === QY.pageAccountId && null !== vY && (vY === lY.b.ANONYMOUS || (0, HY.e)(vY)) && !(0, BY.f)(BY.d.get("gameState"))
+       return EO === yO.pageAccountId && null !== zO && (zO === kO.e.ANONYMOUS || (0, LO.b)(zO)) && !(0, dO.h)(dO.e.get("gameState"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L4)

```diff
-   43276: (YY, QY, bY) => {
+   42959: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L10-L17` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L10-L17) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L10-L17)

```diff
-     var lY = bY(720),
-       HY = bY(898),
-       vY = bY(1943),
-       qY = bY(2345),
-       BY = bY(1956),
-       VY = bY(41448),
-       yY = bY(1263),
-       pY = bY(5470);
+     var kO = EO(685),
+       LO = EO(803),
+       zO = EO(1801),
+       nO = EO(2195),
+       dO = EO(1812),
+       BO = EO(41126),
+       HO = EO(1136),
+       QO = EO(5341);
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L20)

```diff
-       (0, qY.reportClientError)("matchmake_failed", YY, lY.l[lY.l.SHADER_PACK])
+       (0, nO.reportClientError)("matchmake_failed", OO, kO.n[kO.n.SHADER_PACK])
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L28)

```diff
-           } = await bY.e(175).then((() => bY(9465)));
+           } = await EO.e(175).then((() => EO(9195)));
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L38-L39` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L38-L39) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L38-L39)

```diff
-         qY = (0, VY.c)();
-       lY && null !== qY && await BY.c.reportShaderPackSession(YY, {
+         nO = (0, BO.d)();
+       kO && null !== nO && await dO.d.reportShaderPackSession(OO, {
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L42)

```diff
-         game: (0, vY.g)(QY, HY.B, "other"),
+         game: (0, zO.f)(yO, LO.B, "other"),
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L48)

```diff
-   41448: (YY, QY, bY) => {
+   41126: (OO, yO, EO) => {
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L50-L53` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L50-L53) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L50-L53)

```diff
-       c: () => fY,
-       e: () => pY,
-       i: () => CY,
-       m: () => ZY
+       d: () => VO,
+       h: () => QO,
+       k: () => tO,
+       n: () => hO
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L55-L58` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L55-L58) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L55-L58)

```diff
-     var lY = bY(446),
-       HY = bY(1171),
-       vY = bY(1271),
-       qY = bY(29);
+     var kO = EO(404),
+       LO = EO(1048),
+       zO = EO(1140),
+       nO = EO(32);
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L68-L69)

```diff
-       let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
-       (0, vY.i)(YY, BY)
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
+       (0, zO.f)(OO, dO)
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L73)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).setItem(yY, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).setItem(HO, !0)
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L77-L78` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L77-L78) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L77-L78)

```diff
-       let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
-       return (0, vY.d)(YY, BY)
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
+       return (0, zO.c)(OO, dO)
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L82-L83` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L82-L83) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L82-L83)

```diff
-       let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY.m;
-       const bY = (0, vY.d)(QY, BY),
+       let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.k;
+       const EO = (0, zO.c)(yO, dO),
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L89)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).getItem(yY)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).getItem(HO)
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L92-L96` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L92-L96) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L92-L96)

```diff
-       return fY = null !== bY && null !== pY && (0, vY.g)(QY, BY) && function(YY, QY, bY) {
-           const HY = (0, lY.Wb)(YY),
-             vY = (0, lY.Wb)(QY),
-             qY = (0, lY.Pb)(YY),
-             BY = (0, lY.Pb)(QY);
+       return VO = null !== EO && null !== QO && (0, zO.d)(yO, dO) && function(OO, yO, EO) {
+           const LO = (0, kO.Cb)(OO),
+             zO = (0, kO.Cb)(yO),
+             nO = (0, kO.Ab)(OO),
+             dO = (0, kO.Ab)(yO);
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L98)

```diff
-         }(pY, YY, ZY) ? bY : (0, HY.f)(), (0, vY.k)(QY, BY, fY), QY.setItem(VY, YY),
+         }(QO, OO, hO) ? EO : (0, LO.g)(), (0, zO.i)(yO, dO, VO), yO.setItem(BO, OO),
```

#### 17. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/310.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/310.js#L100)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).removeItem(yY)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).removeItem(HO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (114 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   43515: (YY, QY, bY) => {
+   43217: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L7)

```diff
-       h: () => qY
+       f: () => nO
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L9)

```diff
-     var lY = bY(2561);
+     var kO = EO(2445);
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L17)

```diff
-       HY && (HY = !1, (0, lY.c)())
+       LO && (LO = !1, (0, kO.b)())
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L20)

```diff
-   41476: (YY, QY, bY) => {
+   41137: (OO, yO, EO) => {
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L22-L23)

```diff
-       e: () => vY,
-       h: () => qY,
+       c: () => zO,
+       g: () => nO,
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L44)

```diff
-   43296: (YY, QY, bY) => {
+   42994: (OO, yO, EO) => {
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L53` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L54) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L53)

```diff
-       i: () => jY,
+       h: () => PO,
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L55-L57` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L56-L58) · [Before (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L55-L57)

```diff
-       l: () => gY,
-       o: () => uY,
-       p: () => iY,
+       k: () => vO,
+       m: () => qO,
+       n: () => sO,
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L59-L61` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L60) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L59-L61)

```diff
-       s: () => WY,
-       t: () => dY,
-       v: () => OY,
+       u: () => iO,
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L65-L71` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L65-L71) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L65-L71)

```diff
-     var lY = bY(1843),
-       HY = bY(18),
-       vY = bY(1626),
-       qY = bY(4127),
-       BY = bY(7484),
-       VY = bY(7443),
-       yY = bY(6093);
+     var kO = EO(1693),
+       LO = EO(24),
+       zO = EO(1468),
+       nO = EO(4041),
+       dO = EO(7286),
+       BO = EO(7253),
+       HO = EO(5959);
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L101)

```diff
-       return (0, vY.x)() && !mY
+       return (0, zO.F)() && !fO
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L120)

```diff
-       (0, BY.f)(qY.x.Menu, (0, vY.x)() ? 0 : qY.x.Menu)
+       (0, dO.f)(nO.z.Menu, (0, zO.F)() ? 0 : nO.z.Menu)
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L142)

```diff
-       fY = !1, oY || !0 !== (0, yY.e)() || (oY = !0, clearTimeout(pY), pY = setTimeout(UY, FY))
+       VO = !1, gO || !0 !== (0, HO.f)() || (gO = !0, clearTimeout(QO), QO = setTimeout(NO, wO))
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L146)

```diff
-       return (!fY || performance.now() - KY > xY) && (fY = (0, VY.H)().lockPointer(), KY = performance.now()), fY
+       return (!VO || performance.now() - DO > bO) && (VO = (0, BO.O)().lockPointer(), DO = performance.now()), VO
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L158)

```diff
-       return CY && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, yY.c)()
+       return tO && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, HO.b)()
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L166)

```diff
-       DY ? (0, yY.d)() ? XY() : GY = AY : sY()
+       RO ? (0, HO.e)() ? rO() : KO = cO : XO()
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L178)

```diff
-       NY() && !0 === (0, yY.e)() && EY()
+       IO() && !0 === (0, HO.f)() && xO()
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L182)

```diff
-       LY = !0, (0, VY.H)().unlockPointer()
+       FO = !0, (0, BO.O)().unlockPointer()
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L193)

```diff
-       HY.n.Rp("pointerLockUpdate", ZY)
+       LO.l.Bh("pointerLockUpdate", hO)
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L196)

```diff
-   42157: (YY, QY, bY) => {
+   41804: (OO, yO, EO) => {
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L198-L199` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L198-L200) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L198-L199)

```diff
-       e: () => fY,
-       f: () => BY,
+       c: () => VO,
+       d: () => dO,
+       g: () => hO,
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L201-L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L202) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L201-L202)

```diff
-       i: () => yY,
-       l: () => qY,
+       k: () => nO,
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L204)

```diff
-       p: () => VY
+       r: () => BO
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L239) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L239)

```diff
-   43506: (YY, QY, bY) => {
+   43206: (OO, yO, EO) => {
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L243` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L242-L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L243)

```diff
-       g: () => BY
+       g: () => zO,
+       h: () => dO
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L245-L246` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L245-L246) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L245-L246)

```diff
-     var lY = bY(43147),
-       HY = bY(41137);
+     var kO = EO(42791),
+       LO = EO(40807);
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L263-L264` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L263-L264) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L263-L264)

```diff
-       if (YY.queries.drawCensus() < lY.Bb.BYTES) return null;
-       const QY = YY.memoryData(YY.scratch(), lY.Bb.BYTES, 4, "the draw census");
+       if (OO.queries.drawCensus() < kO.wb.BYTES) return null;
+       const yO = OO.memoryData(OO.scratch(), kO.wb.BYTES, 4, "the draw census");
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L266-L291` → after: `L266-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L266-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L266-L291) · [Before (L266-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L266-L291)

```diff
-         terrainOpaque: lY.Bb.terrainOpaque(QY, 0),
-         terrainTransparent: lY.Bb.terrainTransparent(QY, 0),
-         terrainPack: lY.Bb.terrainPack(QY, 0),
-         earthSky: lY.Bb.earthSky(QY, 0),
-         skyMeshes: lY.Bb.skyMeshes(QY, 0),
-         regular: lY.Bb.regular(QY, 0),
-         thin: lY.Bb.thin(QY, 0),
-         line: lY.Bb.line(QY, 0),
-         text: lY.Bb.text(QY, 0),
-         particles: lY.Bb.particles(QY, 0),
-         terrainParts: lY.Bb.terrainParts(QY, 0),
-         terrainCompiling: lY.Bb.terrainCompiling(QY, 0),
-         ringCopiesMax: lY.Bb.ringCopiesMax(QY, 0),
-         ringBusyWrites: lY.Bb.ringBusyWrites(QY, 0),
-         glCalls: lY.Bb.glCalls(QY, 0),
-         glDraws: lY.Bb.glDraws(QY, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: kO.wb.terrainOpaque(yO, 0),
+         terrainTransparent: kO.wb.terrainTransparent(yO, 0),
+         terrainPack: kO.wb.terrainPack(yO, 0),
+         earthSky: kO.wb.earthSky(yO, 0),
+         skyMeshes: kO.wb.skyMeshes(yO, 0),
+         regular: kO.wb.regular(yO, 0),
+         thin: kO.wb.thin(yO, 0),
+         line: kO.wb.line(yO, 0),
+         text: kO.wb.text(yO, 0),
+         particles: kO.wb.particles(yO, 0),
+         terrainParts: kO.wb.terrainParts(yO, 0),
+         terrainCompiling: kO.wb.terrainCompiling(yO, 0),
+         ringCopiesMax: kO.wb.ringCopiesMax(yO, 0),
+         ringBusyWrites: kO.wb.ringBusyWrites(yO, 0),
+         glCalls: kO.wb.glCalls(yO, 0),
+         glDraws: kO.wb.glDraws(yO, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L329)

```diff
-           value: `${qY(QY)}`
+           value: `${nO(yO)}`
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L332)

```diff
-           value: `${bY} opaque / ${lY} transparent (${HY} shader pack)`
+           value: `${EO} opaque / ${kO} transparent (${LO} shader pack)`
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L335)

```diff
-           value: `${yY} / ${pY}`
+           value: `${HO} / ${QO}`
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L338)

```diff
-           value: `${fY} / ${ZY}`
+           value: `${VO} / ${hO}`
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L341)

```diff
-           value: `${BY+VY} / ${CY}`
+           value: `${dO+BO} / ${tO}`
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L346)

```diff
-   43481: (YY, QY, bY) => {
+   43176: (OO, yO, EO) => {
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L348-L350` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L348-L350) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L348-L350)

```diff
-       e: () => FY,
-       g: () => CY,
-       i: () => oY
+       b: () => wO,
+       c: () => tO,
+       d: () => gO
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L352-L358` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L352-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L352-L358) · [Before (L352-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L352-L358)

```diff
-     var lY = bY(2563),
-       HY = bY(11855),
-       vY = bY(1628),
-       qY = bY(41137),
-       BY = bY(43171),
-       VY = bY(43175),
-       yY = bY(43187);
+     var kO = EO(2454),
+       LO = EO(11602),
+       zO = EO(1475),
+       nO = EO(40807),
+       dO = EO(42822),
+       BO = EO(42824),
+       HO = EO(42847);
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L368)

```diff
-       ZY || (ZY = !0, (0, yY.k)(BY.n, (YY => {
+       hO || (hO = !0, (0, HO.j)(dO.l, (OO => {
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L370-L371)

```diff
-         const lY = (0, VY.d)(BY.n, YY);
-         if (!(0, VY.b)(lY)) return;
+         const kO = (0, BO.f)(dO.l, OO);
+         if (!(0, BO.e)(kO)) return;
```

#### 40. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L373-L377` → after: `L373-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L373-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L373-L377) · [Before (L373-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L373-L377)

```diff
-         (0, HY.b)(vY.kH, fY) && oY(vY.Yv, {
-           icon: vY.Lv,
-           level: vY.Pv,
-           displayName: null !== (QY = vY.Qv) && void 0 !== QY ? QY : null,
-           durationMs: null !== (bY = vY.mv) && void 0 !== bY ? bY : null
+         (0, LO.b)(zO.Lz, VO) && gO(zO.zz, {
+           icon: zO.pz,
+           level: zO.jz,
+           displayName: null !== (yO = zO.nz) && void 0 !== yO ? yO : null,
+           durationMs: null !== (EO = zO.mz) && void 0 !== EO ? EO : null
```

#### 41. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L379-L381` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L379-L381) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L379-L381)

```diff
-       })), (0, yY.k)(BY.O, (YY => {
-         const QY = (0, VY.d)(BY.O, YY);
-         if (!(0, VY.b)(QY)) return;
+       })), (0, HO.j)(dO.U, (OO => {
+         const yO = (0, BO.f)(dO.U, OO);
+         if (!(0, BO.e)(yO)) return;
```

#### 42. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L383-L387` → after: `L383-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L383-L387) · [Before (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L383-L387)

```diff
-         (0, HY.b)(bY.kH, fY) && lY.c.remove(bY.Yv)
-       })), (0, yY.f)((() => {
-         lY.c.clear()
-       })), (0, HY.l)((() => {
-         lY.c.clear()
+         (0, LO.b)(EO.Lz, VO) && kO.e.remove(EO.zz)
+       })), (0, HO.g)((() => {
+         kO.e.clear()
+       })), (0, LO.k)((() => {
+         kO.e.clear()
```

#### 43. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L392)

```diff
-       lY.c.update(YY, QY), pY.forEach((QY => {
+       kO.e.update(OO, yO), QO.forEach((yO => {
```

#### 44. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L402)

```diff
-   43486: (YY, QY, bY) => {
+   43191: (OO, yO, EO) => {
```

#### 45. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L404)

```diff
-       c: () => pY
+       e: () => QO
```

#### 46. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L406-L411` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L406-L411) · [Before (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L406-L411)

```diff
-     var lY = bY(7463),
-       HY = bY(7455),
-       vY = bY(43179),
-       qY = bY(43187);
-     const BY = new Set(lY.N),
-       VY = lY.N.map((YY => (new TextEncoder).encode(YY))),
+     var kO = EO(7271),
+       LO = EO(7266),
+       zO = EO(42833),
+       nO = EO(42847);
+     const dO = new Set(kO.O),
+       BO = kO.O.map((OO => (new TextEncoder).encode(OO))),
```

#### 47. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L417-L418` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L417-L418) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L417-L418)

```diff
-     }(0, qY.k)(lY.gc.NewOtherEntitySettings, (YY => {
-       YY.payloadKind === HY.mc.Msgpack && VY.some((QY => function(YY, QY) {
+     }(0, nO.j)(kO.vc.NewOtherEntitySettings, (OO => {
+       OO.payloadKind === LO.sc.Msgpack && BO.some((yO => function(OO, yO) {
```

#### 48. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L438)

```diff
-     })), (0, qY.f)((() => {
+     })), (0, nO.g)((() => {
```

#### 49. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L442)

```diff
-   43477: (YY, QY, bY) => {
+   43171: (OO, yO, EO) => {
```

#### 50. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L444)

```diff
-       d: () => fY,
+       e: () => VO,
```

#### 51. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L446` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L446) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L446)

```diff
-       i: () => pY
+       g: () => QO
```

#### 52. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L448-L452` → after: `L448-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L448-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L448-L452) · [Before (L448-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L448-L452)

```diff
-     var lY = bY(2553),
-       HY = bY(1628),
-       vY = bY(43171),
-       qY = bY(43175),
-       BY = bY(43187);
+     var kO = EO(2441),
+       LO = EO(1475),
+       zO = EO(42822),
+       nO = EO(42824),
+       dO = EO(42847);
```

#### 53. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L463-L464` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L463-L464) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L463-L464)

```diff
-         for (const lY of YY.eY) {
-           let YY = this.members.get(lY.DY);
+         for (const kO of OO.UO) {
+           let OO = this.members.get(kO.RO);
```

#### 54. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L468-L469` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L468-L469) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L468-L469)

```diff
-             }, this.members.set(lY.DY, YY), QY.added.push(lY.DY)), null !== lY.GY && (YY.name = lY.GY), null !== lY.AY || lY.LY.length > 0) {
-             const bY = null === lY.AY ? {} : JSON.parse(lY.AY);
+             }, this.members.set(kO.RO, OO), yO.added.push(kO.RO)), null !== kO.KO && (OO.name = kO.KO), null !== kO.cO || kO.FO.length > 0) {
+             const EO = null === kO.cO ? {} : JSON.parse(kO.cO);
```

#### 55. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L471)

```diff
-             for (const QY of lY.LY) delete YY.settings[QY], bY[QY] = void 0;
+             for (const yO of kO.FO) delete OO.settings[yO], EO[yO] = void 0;
```

#### 56. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L473)

```diff
-               playerId: lY.DY,
+               playerId: kO.RO,
```

#### 57. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L478)

```diff
-         for (const lY of YY.mY) {
+         for (const kO of OO.fO) {
```

#### 58. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L483)

```diff
-             name: null !== (bY = YY.name) && void 0 !== bY ? bY : void 0
+             name: null !== (EO = OO.name) && void 0 !== EO ? EO : void 0
```

#### 59. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L496)

```diff
-         return null !== (QY = null === (bY = this.members.get(YY)) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : void 0
+         return null !== (yO = null === (EO = this.members.get(OO)) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : void 0
```

#### 60. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L523-L524` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L523-L524) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L523-L524)

```diff
-     }(0, BY.k)(vY.Z, (YY => {
-       const QY = (0, qY.d)(vY.Z, YY);
+     }(0, dO.j)(zO.$, (OO => {
+       const yO = (0, nO.f)(zO.$, OO);
```

#### 61. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L526)

```diff
-       const bY = QY.eY.some((YY => {
+       const EO = yO.UO.some((OO => {
```

#### 62. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L528-L529` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L528-L529) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L528-L529)

```diff
-             DY: QY,
-             GY: bY
+             RO: yO,
+             KO: EO
```

#### 63. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L549)

```diff
-         lY.d.replaceAll(YY)
+         kO.c.replaceAll(OO)
```

#### 64. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L555-L556` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L555-L556) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L555-L556)

```diff
-     })), (0, BY.k)(vY.L, (YY => {
-       const QY = (0, qY.d)(vY.L, YY);
+     })), (0, dO.j)(zO.T, (OO => {
+       const yO = (0, nO.f)(zO.T, OO);
```

#### 65. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L559-L561` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L559-L561) · [Before (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L559-L561)

```diff
-             kb: YY,
-             Yl: bY,
-             Ql: lY
+             zk: OO,
+             nk: EO,
+             dk: kO
```

#### 66. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L572-L573` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L572-L573) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L572-L573)

```diff
-     })), (0, BY.f)((() => {
-       VY.clear(), yY = {}, lY.d.clear(), CY({
+     })), (0, dO.g)((() => {
+       BO.clear(), HO = {}, kO.c.clear(), tO({
```

#### 67. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L584)

```diff
-   43493: (YY, QY, bY) => {
+   43194: (OO, yO, EO) => {
```

#### 68. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L586-L589` → after: `L586-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L586-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L586-L589) · [Before (L586-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L586-L589)

```diff
-       c: () => cY,
-       e: () => xY,
-       i: () => gY,
-       l: () => zY
+       d: () => JO,
+       f: () => bO,
+       h: () => sO,
+       j: () => oO
```

#### 69. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L591-L601` → after: `L591-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L591-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L591-L601) · [Before (L591-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L591-L601)

```diff
-     var lY = bY(1577),
-       HY = bY(722),
-       vY = bY(105),
-       qY = bY(7463),
-       BY = bY(43147),
-       VY = bY(43167),
-       yY = bY(41137),
-       pY = bY(43486),
-       ZY = bY(43477),
-       fY = bY(43175),
-       CY = bY(43187);
+     var kO = EO(1418),
+       LO = EO(687),
+       zO = EO(92),
+       nO = EO(7271),
+       dO = EO(42791),
+       BO = EO(42816),
+       HO = EO(40807),
+       QO = EO(43191),
+       hO = EO(43171),
+       VO = EO(42824),
+       tO = EO(42847);
```

#### 70. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L646)

```diff
-       return ZY.f.has(YY) ? null === (bY = ZY.f.getSettings(YY)) || void 0 === bY ? void 0 : bY[QY] : (0, pY.c)(YY, QY)
+       return hO.f.has(OO) ? null === (EO = hO.f.getSettings(OO)) || void 0 === EO ? void 0 : EO[yO] : (0, QO.e)(OO, yO)
```

#### 71. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L662)

```diff
-           lifeformType: null === YY && null !== FY && void 0 !== FY ? FY : null,
+           lifeformType: null === OO && null !== wO && void 0 !== wO ? wO : null,
```

#### 72. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L671-L673` → after: `L671-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L671-L673) · [Before (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L671-L673)

```diff
-         LY = null !== (bY = ZY.f.getName(xY)) && void 0 !== bY ? bY : null,
-         mY = null !== (qY = DY(xY, "hideNameSeed")) && void 0 !== qY ? qY : null;
-       let PY = null === LY ? null : (0, lY.b)(LY, !vY.featureFlags.canSeeRealPlayerNames, mY) || null,
+         FO = null !== (EO = hO.f.getName(bO)) && void 0 !== EO ? EO : null,
+         fO = null !== (nO = RO(bO, "hideNameSeed")) && void 0 !== nO ? nO : null;
+       let GO = null === FO ? null : (0, kO.c)(FO, !zO.featureFlags.canSeeRealPlayerNames, fO) || null,
```

#### 73. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L677)

```diff
-         "Player" !== YY && (PY = (0, VY.h)(GY, +xY) || null), rY = HY.g.includes(YY) ? YY : null
+         "Player" !== OO && (GO = (0, BO.i)(KO, +bO) || null), ZO = LO.j.includes(OO) ? OO : null
```

#### 74. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L682-L683` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L682-L683) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L682-L683)

```diff
-         lifeformType: null === PY && null !== (BY = null !== (pY = rY) && void 0 !== pY ? pY : FY) && void 0 !== BY ? BY : null,
-         colour: oY || DY(xY, "killfeedColour") || (AY ? KY : eY),
+         lifeformType: null === GO && null !== (dO = null !== (QO = ZO) && void 0 !== QO ? QO : wO) && void 0 !== dO ? dO : null,
+         colour: gO || RO(bO, "killfeedColour") || (cO ? DO : UO),
```

#### 75. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L699-L705` → after: `L699-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L699-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L699-L705) · [Before (L699-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L699-L705)

```diff
-       rY || (rY = !0, (0, CY.k)(qY.gc.PlayerKilled, (YY => {
-         const QY = (0, fY.f)(YY);
-         (0, fY.b)(QY) && jY((() => oY(QY)))
-       })), (0, CY.k)(qY.gc.CustomKillfeed, (YY => {
-         const QY = (0, fY.f)(YY);
-         (0, fY.b)(QY) && (0, fY.b)(QY.killer) && (0, fY.b)(QY.victim) && jY((() => FY(QY)))
-       })), (0, CY.f)((() => {
+       ZO || (ZO = !0, (0, tO.j)(nO.vc.PlayerKilled, (OO => {
+         const yO = (0, VO.i)(OO);
+         (0, VO.e)(yO) && vO((() => gO(yO)))
+       })), (0, tO.j)(nO.vc.CustomKillfeed, (OO => {
+         const yO = (0, VO.i)(OO);
+         (0, VO.e)(yO) && (0, VO.e)(yO.killer) && (0, VO.e)(yO.victim) && vO((() => wO(yO)))
+       })), (0, tO.g)((() => {
```

#### 76. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L738)

```diff
-           for (let bY = 0; bY < 3; bY++) wY[bY] = BY.v.localPos(QY, 0, bY);
+           for (let EO = 0; EO < 3; EO++) mO[EO] = dO.r.localPos(yO, 0, EO);
```

#### 77. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L743-L744` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L743-L744) · [Before (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L743-L744)

```diff
-           if (null === YY || BY.v.targetBlockId(YY.api.apiView, 0) === BY.kd) return null;
-           for (let QY = 0; QY < 3; QY++) dY[QY] = BY.v.targetBlock(YY.api.apiView, 0, QY);
+           if (null === OO || dO.r.targetBlockId(OO.api.apiView, 0) === dO.Sc) return null;
+           for (let yO = 0; yO < 3; yO++) jO[yO] = dO.r.targetBlock(OO.api.apiView, 0, yO);
```

#### 78. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L749` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L749) · [Before (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L749)

```diff
-   43167: (YY, QY, bY) => {
+   42816: (OO, yO, EO) => {
```

#### 79. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L751)

```diff
-       d: () => yY,
+       c: () => HO,
```

#### 80. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L753)

```diff
-       h: () => BY
+       i: () => dO
```

#### 81. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L755-L756` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L755-L756) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L755-L756)

```diff
-     var lY = bY(1577),
-       HY = bY(43147);
+     var kO = EO(1418),
+       LO = EO(42791);
```

#### 82. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L762) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L762)

```diff
-       if (bY === HY.Lc) return;
+       if (EO === LO.zc) return;
```

#### 83. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L767)

```diff
-       return (0, lY.b)(VY, !1, BY === HY.ae ? null : BY)
+       return (0, kO.c)(BO, !1, dO === LO.Nd ? null : dO)
```

#### 84. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L772` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L772) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L772)

```diff
-       if (lY.length > HY.Eb) return !1;
+       if (kO.length > LO.yb) return !1;
```

#### 85. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L779)

```diff
-       if (qY === HY.Lc) return;
+       if (nO === LO.zc) return;
```

#### 86. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L784` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L784) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L784)

```diff
-   43156: (YY, QY, bY) => {
+   42804: (OO, yO, EO) => {
```

#### 87. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L788-L791` → after: `L787-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L787-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L787-L790) · [Before (L788-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L788-L791)

```diff
-       D: () => mY,
-       G: () => wY,
-       J: () => GY,
-       K: () => AY,
+       E: () => ZO,
+       F: () => fO,
+       I: () => mO,
+       L: () => KO,
```

#### 88. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L793` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L792) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L793)

```diff
-       R: () => jY,
+       O: () => bO,
```

#### 89. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L795-L799` → after: `L794-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L794-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L794-L796) · [Before (L795-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L795-L799)

```diff
-       U: () => oY,
-       Y: () => OY,
-       ab: () => KY,
-       c: () => HY,
-       db: () => DY,
+       W: () => sO,
+       _: () => gO,
+       bb: () => TO,
```

#### 90. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L804-L805` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L803-L804) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L804-L805)

```diff
-       m: () => CY,
-       o: () => FY,
+       n: () => jO,
+       nb: () => FO,
```

#### 91. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L808` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L807-L808) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L808)

```diff
-       t: () => uY,
+       s: () => pO,
+       w: () => GO,
```

#### 92. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L811)

```diff
-     var lY = bY(3817);
+     var kO = EO(3745);
```

#### 93. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L844)

```diff
-       return !ArrayBuffer.isView(YY) || YY instanceof DataView ? Array.isArray(YY) ? YY.map((YY => QY(YY))) : YY : Array.from(YY, (YY => QY(YY)))
+       return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => yO(OO))) : OO : Array.from(OO, (OO => yO(OO)))
```

#### 94. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L864)

```diff
-       return null === YY || "object" !== typeof YY ? YY : [qY(YY.policy), qY(YY.uB)]
+       return null === OO || "object" !== typeof OO ? OO : [nO(OO.policy), nO(OO.Md)]
```

#### 95. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L868)

```diff
-       return null === YY || "object" !== typeof YY ? YY : [vY(YY.Cb, yY), vY(YY.LV, yY)]
+       return null === OO || "object" !== typeof OO ? OO : [zO(OO.KE, HO), zO(OO.NB, HO)]
```

#### 96. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L872` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L872) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L872)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.vB), qY(QY.qB)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Rd), nO(yO.Kd)];
```

#### 97. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L877) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L877)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.id, QY.zV];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.id, yO.eB];
```

#### 98. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L882)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.Vv, qY(QY.yv), QY.pv, qY(QY.Cv), QY.Kv, QY.ev, QY.Sv, qY(QY.Jv), qY(QY.kv)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.gz, nO(yO.wz), yO.bz, nO(yO.Rz), yO.fz, yO.Gz, yO.Ln, nO(yO.zn), nO(yO.nn)];
```

#### 99. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L887) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L887)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.Vq, yY), QY.yq];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.wn, HO), yO.bn];
```

#### 100. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L892)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.EV, (YY => qY(YY))), qY(QY.NV), QY.IV];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.zH, (OO => nO(OO))), nO(yO.nH), yO.dH];
```

#### 101. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L897)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [vY(QY.FB, yY), qY(QY.xB), qY(QY.eB), QY.DB];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [zO(yO.sd, HO), nO(yO.od), nO(yO.ld), yO.Td];
```

#### 102. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L902) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L902)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Yl), qY(QY.Ql)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nk), nO(yO.dk)];
```

#### 103. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L907)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.BB)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Fd)];
```

#### 104. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L916)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.zB), qY(QY.iB), qY(QY.policy), qY(QY.uB), vY(QY.OB, (YY => qY(YY)))];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.ed), nO(yO.Sd), nO(yO.policy), nO(yO.Md), zO(yO.OB, (OO => nO(OO)))];
```

#### 105. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L929)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Mq)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.zd)];
```

#### 106. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L938` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L938) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L938)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.Zq), qY(QY.fq)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.Dn), nO(yO.Un)];
```

#### 107. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L955)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.aq)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.nd)];
```

#### 108. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L960) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L960)

```diff
-       return (pY ??= (0, lY.g)().map((YY => YY.name)), pY).map((QY => {
+       return (QO ??= (0, kO.c)().map((OO => OO.name)), QO).map((yO => {
```

#### 109. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L971)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [qY(QY.dV), qY(QY.gV)];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [nO(yO.WB), nO(yO.AB)];
```

#### 110. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L976)

```diff
-       return null === (QY = YY) || "object" !== typeof QY ? QY : [QY.EB, QY.UB, QY.NB];
+       return null === (yO = OO) || "object" !== typeof yO ? yO : [yO.kB, yO.LB, yO.zB];
```

#### 111. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L980` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L980) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L980)

```diff
-   43208: (YY, QY, bY) => {
+   42875: (OO, yO, EO) => {
```

#### 112. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L982-L983` → after: `L982-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L982-L983) · [Before (L982-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L982-L983)

```diff
-       c: () => vY,
-       d: () => BY
+       e: () => zO,
+       i: () => dO
```

#### 113. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L985-L987` → after: `L985-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L985-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L985-L987) · [Before (L985-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L985-L987)

```diff
-     var lY = bY(446),
-       HY = bY(12637);
-     const vY = new Set(HY.o),
+     var kO = EO(404),
+       LO = EO(12386);
+     const zO = new Set(LO.m),
```

#### 114. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/311.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/311.js#L994)

```diff
-       return void 0 === HY && (HY = `${YY}${(0,lY.y)(QY)}`, bY.set(YY, HY)), HY
+       return void 0 === LO && (LO = `${OO}${(0,kO.t)(yO)}`, EO.set(OO, LO)), LO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   41540: (YY, QY, bY) => {
+   41202: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L6-L7)

```diff
-       c: () => pY,
-       g: () => VY
+       b: () => QO,
+       f: () => BO
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L9-L11)

```diff
-     var lY = bY(1932),
-       HY = bY(2569),
-       vY = bY(2547);
+     var kO = EO(1787),
+       LO = EO(2463),
+       zO = EO(2436);
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L24)

```diff
-           VY = HY.c.subscribe("lobbyManage", (YY => {
+           BO = LO.e.subscribe("lobbyManage", (OO => {
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L27)

```diff
-               return null !== (bY = null === YY || void 0 === YY ? void 0 : YY.results.find((YY => YY.requestId === QY))) && void 0 !== bY ? bY : null
+               return null !== (EO = null === OO || void 0 === OO ? void 0 : OO.results.find((OO => OO.requestId === yO))) && void 0 !== EO ? EO : null
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L50)

```diff
-         return this.statuses.delete(QY), this.pending.set(QY, (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 0) + 1), this.sendAction(YY).then((YY => {
+         return this.statuses.delete(yO), this.pending.set(yO, (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 0) + 1), this.sendAction(OO).then((OO => {
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L52)

```diff
-           const HY = null !== YY && void 0 !== YY ? YY : {
+           const LO = null !== OO && void 0 !== OO ? OO : {
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L57)

```diff
-             vY = (null !== (lY = this.pending.get(QY)) && void 0 !== lY ? lY : 1) - 1;
+             zO = (null !== (kO = this.pending.get(yO)) && void 0 !== kO ? kO : 1) - 1;
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L80)

```diff
-           YY = Math.min(null !== (QY = YY) && void 0 !== QY ? QY : 1 / 0, bY.until)
+           OO = Math.min(null !== (yO = OO) && void 0 !== yO ? yO : 1 / 0, EO.until)
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L96)

```diff
-   41543: (YY, QY, bY) => {
+   41211: (OO, yO, EO) => {
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L99-L102` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L99-L102) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L99-L102)

```diff
-       d: () => ZY,
-       h: () => pY,
-       l: () => yY,
-       n: () => qY,
+       f: () => hO,
+       g: () => QO,
+       k: () => HO,
+       m: () => nO,
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L104)

```diff
-       r: () => vY
+       s: () => zO
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L170)

```diff
-       return QY.some((QY => QY !== YY.role)) ? QY : []
+       return yO.some((yO => yO !== OO.role)) ? yO : []
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L196)

```diff
-   41816: (YY, QY, bY) => {
+   41471: (OO, yO, EO) => {
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L198)

```diff
-       e: () => ZY
+       c: () => hO
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L200-L201)

```diff
-     var lY = bY(64),
-       HY = bY(1391),
+     var kO = EO(58),
+       LO = EO(1230),
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L203-L207` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L203-L207) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L203-L207)

```diff
-       qY = bY(2213),
-       BY = bY(1900),
-       VY = bY(1914),
-       yY = bY(1813),
-       pY = bY(1418);
+       nO = EO(2086),
+       dO = EO(1768),
+       BO = EO(1772),
+       HO = EO(1674),
+       QO = EO(1265);
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L241-L242)

```diff
-           className: vY()("AddFriendBodyOverlay", `AddFriendBodyOverlay${FY}`),
-           children: ["Loading" === FY && (0, pY.jsx)(VY.d, {}), "Success" === FY && (0, pY.jsx)(yY.e, {
+           className: zO()("AddFriendBodyOverlay", `AddFriendBodyOverlay${wO}`),
+           children: ["Loading" === wO && (0, QO.jsx)(BO.d, {}), "Success" === wO && (0, QO.jsx)(HO.c, {
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L247)

```diff
-           children: [(0, pY.jsx)(qY.b, {
+           children: [(0, QO.jsx)(nO.d, {
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L258)

```diff
-           }), (0, pY.jsxs)(BY.e, {
+           }), (0, QO.jsxs)(dO.d, {
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L262)

```diff
-             children: [(0, pY.jsx)(yY.e, {
+             children: [(0, QO.jsx)(HO.c, {
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L270)

```diff
-   41800: (YY, QY, bY) => {
+   41452: (OO, yO, EO) => {
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L272)

```diff
-       c: () => ZY
+       e: () => hO
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L274-L275` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L274-L275) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L274-L275)

```diff
-     var lY = bY(64),
-       HY = bY(1391),
+     var kO = EO(58),
+       LO = EO(1230),
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L277-L279` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L277-L279) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L277-L279)

```diff
-       qY = bY(1517),
-       BY = bY(1813),
-       VY = bY(1418);
+       nO = EO(1358),
+       dO = EO(1674),
+       BO = EO(1265);
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L324)

```diff
-               children: (0, VY.jsx)(BY.e, {
+               children: (0, BO.jsx)(dO.c, {
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L331)

```diff
-                 children: HY(`worldSocial:${YY}`)
+                 children: LO(`worldSocial:${OO}`)
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L334)

```diff
-                 children: HY(`worldSocial:${YY}Description`)
+                 children: LO(`worldSocial:${OO}Description`)
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L342)

```diff
-   41809: (YY, QY, bY) => {
+   41462: (OO, yO, EO) => {
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L344)

```diff
-       e: () => BY
+       d: () => dO
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L346-L349` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L346-L349) · [Before (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L346-L349)

```diff
-     var lY = bY(1517),
-       HY = bY(5119),
-       vY = bY(6488),
-       qY = bY(1418);
+     var kO = EO(1358),
+       LO = EO(5008),
+       zO = EO(6302),
+       nO = EO(1265);
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L353)

```diff
-         AZ: QY,
+         xh: yO,
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L365) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L365)

```diff
-         children: (0, qY.jsx)(HY.e, {
+         children: (0, nO.jsx)(LO.f, {
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L375)

```diff
-               children: (0, qY.jsx)(vY.c, {
+               children: (0, nO.jsx)(zO.d, {
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L391)

```diff
-   41792: (YY, QY, bY) => {
+   41447: (OO, yO, EO) => {
```

#### 36. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L393)

```diff
-       d: () => xY
+       c: () => bO
```

#### 37. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L395-L407` → after: `L395-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L395-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L395-L407) · [Before (L395-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L395-L407)

```diff
-     var lY = bY(64),
-       HY = bY(1517),
-       vY = bY(2116),
-       qY = bY(105),
-       BY = bY(16),
-       VY = bY(1932),
-       yY = bY(5163),
-       pY = bY(6394),
-       ZY = bY(38144),
-       fY = bY(1900),
-       CY = bY(1813),
-       oY = bY(1587),
-       FY = bY(1418);
+     var kO = EO(58),
+       LO = EO(1358),
+       zO = EO(1986),
+       nO = EO(92),
+       dO = EO(21),
+       BO = EO(1787),
+       HO = EO(5056),
+       QO = EO(6223),
+       hO = EO(37829),
+       VO = EO(1768),
+       tO = EO(1674),
+       gO = EO(1431),
+       wO = EO(1265);
```

#### 38. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L419)

```diff
-       } = (0, BY.o)(["isTouchScreen"]), DY = qY.featureFlags.canUseInviteLinks, GY = (0, ZY.j)(DY && null === bY), [AY, LY] = (0, yY.j)(), mY = (0, lY.useRef)(null);
+       } = (0, dO.r)(["isTouchScreen"]), RO = nO.featureFlags.canUseInviteLinks, KO = (0, hO.e)(RO && null === EO), [cO, FO] = (0, HO.h)(), fO = (0, kO.useRef)(null);
```

#### 39. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L422)

```diff
-         children: [(0, FY.jsx)(CY.e, {
+         children: [(0, wO.jsx)(tO.c, {
```

#### 40. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L428-L429` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L428-L429) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L428-L429)

```diff
-       const PY = DY ? GY : QY,
-         rY = eY && DY && (0, yY.d)();
+       const GO = RO ? KO : yO,
+         ZO = UO && RO && (0, HO.e)();
```

#### 41. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L435` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L435) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L435)

```diff
-         }), (0, FY.jsx)(oY.c, {
+         }), (0, wO.jsx)(gO.b, {
```

#### 42. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L442)

```diff
-           value: null !== PY && void 0 !== PY ? PY : "",
+           value: null !== GO && void 0 !== GO ? GO : "",
```

#### 43. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L447)

```diff
-         }), (0, FY.jsxs)(fY.e, {
+         }), (0, wO.jsxs)(VO.d, {
```

#### 44. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L456)

```diff
-                     value: "copied" !== YY || DY ? YY : "code"
+                     value: "copied" !== OO || RO ? OO : "code"
```

#### 45. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L460)

```diff
-                   null === (QY = mY.current) || void 0 === QY || QY.focus(), vY.j.showMessage({
+                   null === (yO = fO.current) || void 0 === yO || yO.focus(), zO.k.showMessage({
```

#### 46. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L467)

```diff
-           children: [(0, FY.jsx)(CY.e, {
+           children: [(0, wO.jsx)(tO.c, {
```

#### 47. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L470)

```diff
-         }), xY && (0, FY.jsxs)(fY.e, {
+         }), bO && (0, wO.jsxs)(VO.d, {
```

#### 48. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L473)

```diff
-           children: [(0, FY.jsx)(CY.e, {
+           children: [(0, wO.jsx)(tO.c, {
```

#### 49. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L480)

```diff
-   41802: (YY, QY, bY) => {
+   41455: (OO, yO, EO) => {
```

#### 50. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L486-L493` → after: `L486-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L486-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L486-L493) · [Before (L486-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L486-L493)

```diff
-     var lY = bY(717),
-       HY = bY(1517),
-       vY = bY(2107),
-       qY = bY(5119),
-       BY = bY(4734),
-       VY = bY(1900),
-       yY = bY(41809),
-       pY = bY(1418);
+     var kO = EO(681),
+       LO = EO(1358),
+       zO = EO(1973),
+       nO = EO(5008),
+       dO = EO(4626),
+       BO = EO(1768),
+       HO = EO(41462),
+       QO = EO(1265);
```

#### 51. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L501-L502` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L501-L502) · [Before (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L501-L502)

```diff
-         cosmetics: null !== QY && void 0 !== QY ? QY : {},
-         nameColour: null !== (bY = null === QY || void 0 === QY ? void 0 : QY.nameColour) && void 0 !== bY ? bY : lY.e,
+         cosmetics: null !== yO && void 0 !== yO ? yO : {},
+         nameColour: null !== (EO = null === yO || void 0 === yO ? void 0 : yO.nameColour) && void 0 !== EO ? EO : kO.e,
```

#### 52. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L515)

```diff
-         AZ: ZY,
+         xh: hO,
```

#### 53. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L525)

```diff
-         children: [null !== lY && void 0 !== lY ? lY : (0, pY.jsx)(BY.e, {
+         children: [null !== kO && void 0 !== kO ? kO : (0, QO.jsx)(dO.b, {
```

#### 54. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L537)

```diff
-           vY.b.removeFriendFromState(YY)
+           zO.e.removeFriendFromState(OO)
```

#### 55. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L544)

```diff
-       return ZY ? (0, pY.jsx)(yY.e, {
+       return hO ? (0, QO.jsx)(HO.d, {
```

#### 56. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L546)

```diff
-         AZ: ZY,
+         xh: hO,
```

#### 57. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L548)

```diff
-       }) : (0, pY.jsx)(qY.e, {
+       }) : (0, QO.jsx)(nO.f, {
```

#### 58. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L558)

```diff
-         AZ: bY,
+         xh: EO,
```

#### 59. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L566)

```diff
-       } = (0, HY.B)(), ZY = "online" === QY.place ? VY.e : VY.g;
+       } = (0, LO.B)(), hO = "online" === yO.place ? BO.d : BO.g;
```

#### 60. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L572)

```diff
-         AZ: bY,
+         xh: EO,
```

#### 61. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L578)

```diff
-           ariaLabel: `${yY("worldSocial:invite")} ${QY.friend.name}`,
+           ariaLabel: `${HO("worldSocial:invite")} ${yO.friend.name}`,
```

#### 62. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L584)

```diff
-   41780: (YY, QY, bY) => {
+   41440: (OO, yO, EO) => {
```

#### 63. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L587-L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L588) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L587-L588)

```diff
-       f: () => qY,
-       h: () => yY
+       d: () => HO
```

#### 64. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L590-L592` → after: `L590-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L590-L592) · [Before (L590-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L590-L592)

```diff
-     var lY = bY(64),
-       HY = bY(2953),
-       vY = bY(2116);
+     var kO = EO(58),
+       LO = EO(2854),
+       zO = EO(1986);
```

#### 65. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L598)

```diff
-         response: HY.e.getSocialSettings(YY)
+         response: LO.b.getSocialSettings(OO)
```

#### 66. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L613) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L613)

```diff
-         const bY = null !== (QY = BY.get(YY)) && void 0 !== QY ? QY : null;
+         const EO = null !== (yO = dO.get(OO)) && void 0 !== yO ? yO : null;
```

#### 67. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L623)

```diff
-             lY = await (null !== QY && void 0 !== QY ? QY : HY.e.getSocialSettings(YY));
+             kO = await (null !== yO && void 0 !== yO ? yO : LO.b.getSocialSettings(OO));
```

#### 68. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L652)

```diff
-           const VY = await HY.e.setSocialSettings(YY, QY);
+           const BO = await LO.b.setSocialSettings(OO, yO);
```

#### 69. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L657)

```diff
-           else if ("error" in VY) vY.j.showMessage({
+           else if ("error" in BO) zO.k.showMessage({
```

#### 70. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L661)

```diff
-             for (const YY of VY.notFound) vY.j.showMessage({
+             for (const OO of BO.notFound) zO.k.showMessage({
```

#### 71. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L674)

```diff
-   41784: (YY, QY, bY) => {
+   41443: (OO, yO, EO) => {
```

#### 72. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L738-L740` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L738) · [Before (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L738-L740)

```diff
-       c: () => BY,
-       f: () => vY,
-       g: () => HY,
+       e: () => dO,
```

#### 73. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L742` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L740) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L742)

```diff
-       k: () => yY,
+       l: () => LO,
```

#### 74. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L744` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L742-L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L744)

```diff
-       q: () => VY
+       p: () => HO,
+       q: () => nO,
+       t: () => BO
```

#### 75. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L747)

```diff
-   42036: (YY, QY, bY) => {
+   41691: (OO, yO, EO) => {
```

#### 76. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L751-L752` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L751-L752) · [Before (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L751-L752)

```diff
-     var lY = bY(64),
-       HY = bY(4158);
+     var kO = EO(58),
+       LO = EO(4082);
```

#### 77. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/312.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/312.js#L766)

```diff
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${HY.join(", ")}`), lY
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${LO.join(", ")}`), kO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   42405: (YY, QY, bY) => {
+   42041: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L8-L21) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L8-L21)

```diff
-     bY(9212);
-     var lY = bY(64),
-       HY = bY(42412),
-       vY = bY(42690),
-       qY = bY(42832),
-       BY = bY(42880),
-       VY = bY(42889),
-       yY = bY(42991),
-       pY = bY(42996),
-       ZY = bY(42582),
-       fY = bY(42659),
-       CY = bY(43003),
-       oY = bY(43015),
-       FY = bY(43031);
+     EO(8942);
+     var kO = EO(58),
+       LO = EO(42043),
+       zO = EO(42346),
+       nO = EO(42478),
+       dO = EO(42522),
+       BO = EO(42529),
+       HO = EO(42645),
+       QO = EO(42652),
+       hO = EO(42213),
+       VO = EO(42297),
+       tO = EO(42660),
+       gO = EO(42672),
+       wO = EO(42690);
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L63)

```diff
-       for (let oY = 0; oY < 6; oY++) void 0 === GY[oY] && (GY[oY] = new ZY.o(0, 0, 1, 1)), AY && void 0 === AY[oY] && (AY[oY] = new fY.f(1, 1, 1, 1));
+       for (let gO = 0; gO < 6; gO++) void 0 === KO[gO] && (KO[gO] = new hO.r(0, 0, 1, 1)), cO && void 0 === cO[gO] && (cO[gO] = new VO.e(1, 1, 1, 1));
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L65)

```diff
-         if (lY.push(GY[ZY].z, FY.c ? 1 - GY[ZY].w : GY[ZY].w), lY.push(GY[ZY].x, FY.c ? 1 - GY[ZY].w : GY[ZY].w), lY.push(GY[ZY].x, FY.c ? 1 - GY[ZY].y : GY[ZY].y), lY.push(GY[ZY].z, FY.c ? 1 - GY[ZY].y : GY[ZY].y), AY)
+         if (kO.push(KO[hO].z, wO.e ? 1 - KO[hO].w : KO[hO].w), kO.push(KO[hO].x, wO.e ? 1 - KO[hO].w : KO[hO].w), kO.push(KO[hO].x, wO.e ? 1 - KO[hO].y : KO[hO].y), kO.push(KO[hO].z, wO.e ? 1 - KO[hO].y : KO[hO].y), cO)
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L79-L80` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L79-L80) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L79-L80)

```diff
-       const lY = new CY.d(YY, bY);
-       QY.sideOrientation = CY.d._GetDefaultSideOrientation(QY.sideOrientation), lY._originalBuilderSideOrientation = QY.sideOrientation;
+       const kO = new tO.c(OO, EO);
+       yO.sideOrientation = tO.c._GetDefaultSideOrientation(yO.sideOrientation), kO._originalBuilderSideOrientation = yO.sideOrientation;
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L84)

```diff
-     eY || (eY = !0, oY.b.CreateBox = xY, CY.d.CreateBox = function(YY, QY) {
+     UO || (UO = !0, gO.b.CreateBox = bO, tO.c.CreateBox = function(OO, yO) {
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L91-L93` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L91-L93) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L91-L93)

```diff
-     var DY = bY(43045),
-       GY = bY(42751),
-       AY = bY(42441);
+     var RO = EO(42696),
+       KO = EO(42406),
+       cO = EO(42079);
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L134)

```diff
-         BY = ZY.l.Zero();
+         dO = hO.p.Zero();
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L154)

```diff
-         const YY = lY.getVerticesData(GY.l.PositionKind);
+         const OO = kO.getVerticesData(KO.h.PositionKind);
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L156)

```diff
-         vY && (QY = lY.getVerticesData(GY.l.ColorKind));
+         zO && (yO = kO.getVerticesData(KO.h.ColorKind));
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L163)

```diff
-         return lY.updateVerticesData(GY.l.PositionKind, YY, !1, !1), vY && QY && lY.updateVerticesData(GY.l.ColorKind, QY, !1, !1), lY.refreshBoundingInfo(), lY
+         return kO.updateVerticesData(KO.h.PositionKind, OO, !1, !1), zO && yO && kO.updateVerticesData(KO.h.ColorKind, yO, !1, !1), kO.refreshBoundingInfo(), kO
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L166)

```diff
-         BY = new DY.e(YY, bY, null, void 0, void 0, qY, QY.useVertexAlpha, QY.material);
+         dO = new RO.c(OO, EO, null, void 0, void 0, nO, yO.useVertexAlpha, yO.material);
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L191)

```diff
-           const QY = ZY.l.Zero(),
+           const yO = hO.p.Zero(),
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L205-L206` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L205-L206) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L205-L206)

```diff
-       const BY = new DY.e(YY, bY, null, void 0, void 0, void 0, QY.useVertexAlpha, QY.material);
-       return mY(QY).applyToMesh(BY, QY.updatable), BY._creationDataStorage = new CY.h, BY._creationDataStorage.dashSize = qY, BY._creationDataStorage.gapSize = vY, BY
+       const dO = new RO.c(OO, EO, null, void 0, void 0, void 0, yO.useVertexAlpha, yO.material);
+       return fO(yO).applyToMesh(dO, yO.updatable), dO._creationDataStorage = new tO.g, dO._creationDataStorage.dashSize = nO, dO._creationDataStorage.gapSize = zO, dO
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L209)

```diff
-     cY || (cY = !0, oY.b.CreateLineSystem = LY, oY.b.CreateDashedLines = mY, CY.d.CreateLines = function(YY, QY) {
+     JO || (JO = !0, gO.b.CreateLineSystem = FO, gO.b.CreateDashedLines = fO, tO.c.CreateLines = function(OO, yO) {
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L215)

```diff
-     }, CY.d.CreateDashedLines = function(YY, QY, bY, lY, HY) {
+     }, tO.c.CreateDashedLines = function(OO, yO, EO, kO, LO) {
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L225-L237` → after: `L225-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L225-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L225-L237) · [Before (L225-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L225-L237)

```diff
-     bY(43059);
-     var hY = bY(425),
-       wY = bY(912),
-       dY = bY(1517),
-       gY = bY(16),
-       zY = bY(5439),
-       iY = bY(1900),
-       uY = bY(1813),
-       OY = bY(9205),
-       WY = bY(9221),
-       tY = bY(43068),
-       EY = bY(41752),
-       UY = bY(1418);
+     EO(42706);
+     var pO = EO(393),
+       mO = EO(809),
+       jO = EO(1358),
+       sO = EO(21),
+       oO = EO(5309),
+       iO = EO(1768),
+       lO = EO(1674),
+       TO = EO(8934),
+       uO = EO(8944),
+       qO = EO(42714),
+       xO = EO(41423),
+       NO = EO(1265);
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L293)

```diff
-       } = (0, gY.o)(["clientEscMenuOptions"]), mY = (0, lY.useRef)(null), rY = (0, lY.useRef)(null), jY = (0, lY.useRef)(null), cY = (0, zY.b)(mY), [TY, YQ] = (0, lY.useState)(!1), [QQ, bQ] = (0, lY.useState)(!1), [lQ, HQ] = (0, lY.useState)(!0), vQ = (0, lY.useRef)(!1), [qQ, VQ] … [truncated]
+       } = (0, sO.r)(["clientEscMenuOptions"]), fO = (0, kO.useRef)(null), ZO = (0, kO.useRef)(null), vO = (0, kO.useRef)(null), JO = (0, oO.b)(fO), [WO, Oy] = (0, kO.useState)(!1), [yy, Ey] = (0, kO.useState)(!1), [ky, Ly] = (0, kO.useState)(!0), zy = (0, kO.useRef)(!1), [ny, By] … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L326)

```diff
-         tQ = null !== jQ && void 0 !== jQ ? jQ : WQ,
+         qy = null !== vy && void 0 !== vy ? vy : uy,
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L343)

```diff
-               return null !== (HY = null === (vY = QY.frequencies[YY + hQ[0]]) || void 0 === vY || null === (qY = vY[bY + hQ[1]]) || void 0 === qY ? void 0 : qY[lY + hQ[2]]) && void 0 !== HY ? HY : 0
+               return null !== (LO = null === (zO = yO.frequencies[OO + py[0]]) || void 0 === zO || null === (nO = zO[EO + py[1]]) || void 0 === nO ? void 0 : nO[kO + py[2]]) && void 0 !== LO ? LO : 0
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L374)

```diff
-             }(tQ.position, FQ(tQ), gQ, ((QY, lY, HY) => (0, OY.w)(YY(QY, lY, HY), bY, ZY)));
+             }(qy.position, wy(qy), sy, ((yO, kO, LO) => (0, TO.r)(OO(yO, kO, LO), EO, hO)));
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L384)

```diff
-         } = (0, WY.c)({
+         } = (0, uO.h)({
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L387)

```diff
-           po: YY => {
+           cg: OO => {
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L395)

```diff
-             }(null !== QY && void 0 !== QY ? QY : EQ.current.fittedView, YY)))
+             }(null !== yO && void 0 !== yO ? yO : xy.current.fittedView, OO)))
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L405) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L405)

```diff
-             const bY = new HY.c(YY, !0, {
+             const EO = new LO.e(OO, !0, {
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L408-L411` → after: `L408-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L408-L411) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L408-L411)

```diff
-               lY = new vY.e(bY),
-               [ZY, fY, CY] = OY.N;
-             lY.clearColor = new yY.g(ZY / 255, fY / 255, CY / 255, 1);
-             const oY = new qY.e("Heatmap3DCamera", pY.l.Zero(), lY);
+               kO = new zO.d(EO),
+               [hO, VO, tO] = TO.G;
+             kO.clearColor = new HO.f(hO / 255, VO / 255, tO / 255, 1);
+             const gO = new nO.c("Heatmap3DCamera", QO.m.Zero(), kO);
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L413-L416` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L413-L416) · [Before (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L413-L416)

```diff
-             const FY = new BY.c("Heatmap3DLight", new pY.l(.4, 1, -.6), lY);
-             FY.diffuse = yY.d.White(), FY.groundColor = yY.d.Black(), FY.specular = yY.d.Black();
-             const xY = new VY.c("Heatmap3DCellMaterial", lY);
-             xY.diffuseColor = new yY.d(.4, .4, .4), xY.emissiveColor = new yY.d(.62, .62, .62), xY.specularColor = yY.d.Black();
+             const wO = new dO.c("Heatmap3DLight", new QO.m(.4, 1, -.6), kO);
+             wO.diffuse = HO.c.White(), wO.groundColor = HO.c.Black(), wO.specular = HO.c.Black();
+             const bO = new BO.e("Heatmap3DCellMaterial", kO);
+             bO.diffuseColor = new HO.c(.4, .4, .4), bO.emissiveColor = new HO.c(.62, .62, .62), bO.specularColor = HO.c.Black();
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L420)

```diff
-             eY.material = xY, eY.rT = !1, eY.jT = !0, eY.isVisible = !1;
+             UO.material = bO, UO.oN = !1, UO.iN = !0, UO.isVisible = !1;
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L424-L426` → after: `L424-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L424-L426) · [Before (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L424-L426)

```diff
-             DY.material = xY, DY.hasVertexAlpha = !0, DY.rT = !1, DY.jT = !0, DY.isVisible = !1;
-             const GY = new VY.c("Heatmap3DSchematicMaterial", lY);
-             GY.diffuseColor = new yY.d(.6, .6, .6), GY.emissiveColor = new yY.d(.4, .4, .4), GY.specularColor = yY.d.Black();
+             RO.material = bO, RO.hasVertexAlpha = !0, RO.oN = !1, RO.iN = !0, RO.isVisible = !1;
+             const KO = new BO.e("Heatmap3DSchematicMaterial", kO);
+             KO.diffuseColor = new HO.c(.6, .6, .6), KO.emissiveColor = new HO.c(.4, .4, .4), KO.specularColor = HO.c.Black();
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L430)

```diff
-             AY.material = GY, AY.rT = !1, AY.jT = !0, AY.isVisible = !1;
+             cO.material = KO, cO.oN = !1, cO.iN = !0, cO.isVisible = !1;
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L434)

```diff
-             return LY.color = new yY.d(.06, .14, .23), LY.renderingGroupId = 1, LY.rT = !1, LY.isVisible = !1, {
+             return FO.color = new HO.c(.06, .14, .23), FO.renderingGroupId = 1, FO.oN = !1, FO.isVisible = !1, {
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L436` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L436) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L436)

```diff
-               KB: lY,
+               TO: kO,
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L441)

```diff
-                 qC: new Float32Array(0),
+                 Vt: new Float32Array(0),
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L460)

```diff
-           YY.fov !== QY.targetFieldOfView && (YY.fov += (QY.targetFieldOfView - YY.fov) * (YY.fov > QY.targetFieldOfView ? .3 : .2), Math.abs(QY.targetFieldOfView - YY.fov) < 5e-4 && (YY.fov = QY.targetFieldOfView), QY.needsRender = !0), QY.needsRender && (QY.KB.render(), QY.need … [truncated]
+           OO.fov !== yO.targetFieldOfView && (OO.fov += (yO.targetFieldOfView - OO.fov) * (OO.fov > yO.targetFieldOfView ? .3 : .2), Math.abs(yO.targetFieldOfView - OO.fov) < 5e-4 && (OO.fov = yO.targetFieldOfView), yO.needsRender = !0), yO.needsRender && (yO.TO.render(), yO.need … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L476)

```diff
-             const lY = EQ.current.mouseSensitivity * EY.i;
+             const kO = xy.current.mouseSensitivity * xO.f;
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L484) · [Before (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L484)

```diff
-             }(null !== YY && void 0 !== YY ? YY : EQ.current.fittedView, QY.movementX * lY, QY.movementY * lY)))
+             }(null !== OO && void 0 !== OO ? OO : xy.current.fittedView, yO.movementX * kO, yO.movementY * kO)))
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L487` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L487) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L487)

```diff
-           document.removeEventListener("pointerlockchange", QY), document.removeEventListener("pointerlockerror", bY), document.removeEventListener("pointermove", lY), document.pointerLockElement === YY && (0, tY.c)()
+           document.removeEventListener("pointerlockchange", yO), document.removeEventListener("pointerlockerror", EO), document.removeEventListener("pointermove", kO), document.pointerLockElement === OO && (0, qO.b)()
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L494)

```diff
-         null !== YY && (YY.targetFieldOfView = iQ * (GQ ? IY : 1))
+         null !== OO && (OO.targetFieldOfView = iy * (Ky ? YO : 1))
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L504)

```diff
-               yY = (0, OY.w)(YY, bY, lY);
+               HO = (0, TO.r)(OO, EO, kO);
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L506-L507` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L506-L507) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L506-L507)

```diff
-             const [pY, ZY, fY] = (0, OY.q)((0, OY.E)(YY, bY)), CY = yY >= 1;
-             (CY ? HY : qY).push(QY.positions[3 * VY] + .5, QY.positions[3 * VY + 1] + .5, QY.positions[3 * VY + 2] + .5), (CY ? vY : BY).push(pY / 255, ZY / 255, fY / 255, yY)
+             const [QO, hO, VO] = (0, TO.m)((0, TO.A)(OO, EO)), tO = HO >= 1;
+             (tO ? LO : nO).push(yO.positions[3 * BO] + .5, yO.positions[3 * BO + 1] + .5, yO.positions[3 * BO + 2] + .5), (tO ? zO : dO).push(QO / 255, hO / 255, VO / 255, HO)
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L510)

```diff
-             qC: Float32Array.from(qY),
+             Vt: Float32Array.from(nO),
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L548` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L548) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L548)

```diff
-           const HY = (RY + 1) * wY.f.ZZ * Math.sqrt(3);
+           const LO = (AO + 1) * mO.i.Zh * Math.sqrt(3);
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L565-L566` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L565-L566) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L565-L566)

```diff
-             width: `${cY.width}px`,
-             height: `${cY.height}px`
+             width: `${JO.width}px`,
+             height: `${JO.height}px`
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L585)

```diff
-               null !== YY && document.pointerLockElement === YY ? (0, tY.c)() : null === YY || void 0 === YY || YY.blur()
+               null !== OO && document.pointerLockElement === OO ? (0, qO.b)() : null === OO || void 0 === OO || OO.blur()
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L588` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L588) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L588)

```diff
-             return yQ && void 0 !== QY ? (YY.preventDefault(), void xY(QY)) : yQ && (0, WY.b)("replayPlayPause", YY.code) && !(0, WY.b)("Zoom", YY.code) ? (YY.preventDefault(), void(YY.repeat || DY())) : yQ && YY.code === MY ? (YY.preventDefault(), void eY()) : yQ && YY.code ===  … [truncated]
+             return Hy && void 0 !== yO ? (OO.preventDefault(), void bO(yO)) : Hy && (0, uO.d)("replayPlayPause", OO.code) && !(0, uO.d)("Zoom", OO.code) ? (OO.preventDefault(), void(OO.repeat || RO())) : Hy && OO.code === CO ? (OO.preventDefault(), void UO()) : Hy && OO.code ===  … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L614)

```diff
-                 pitch: QY[1] < 0 ? kY : -kY
+                 pitch: yO[1] < 0 ? MO : -MO
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L624)

```diff
-             }(null !== bY && void 0 !== bY ? bY : EQ.current.fittedView, DQ(OQ), YY, QY)))
+             }(null !== EO && void 0 !== EO ? EO : xy.current.fittedView, Ry(Ty), OO, yO)))
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L632)

```diff
-             }(null !== YY && void 0 !== YY ? YY : EQ.current.fittedView, DQ(OQ))))
+             }(null !== OO && void 0 !== OO ? OO : xy.current.fittedView, Ry(Ty))))
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L640)

```diff
-             count: (0, hY.J)(UQ.value)
+             count: (0, pO.K)(Ny.value)
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L644)

```diff
-           children: [FY, (0, UY.jsx)(iY.Y, {
+           children: [wO, (0, NO.jsx)(iO.X, {
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L649)

```diff
-             children: (0, UY.jsx)(uY.e, {
+             children: (0, NO.jsx)(lO.c, {
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L696)

```diff
-             side: null === HY ? null : null !== (QY = null === (bY = CY[Number(HY)]) || void 0 === bY ? void 0 : bY.direction) && void 0 !== QY ? QY : null,
+             side: null === LO ? null : null !== (yO = null === (EO = tO[Number(LO)]) || void 0 === EO ? void 0 : EO.direction) && void 0 !== yO ? yO : null,
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L731)

```diff
-               r: bY ? vQ : vQ - 1,
+               r: EO ? zy : zy - 1,
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L737)

```diff
-                 children: `${BY("View from")} ${bY?"+":"\u2212"}${YY.name}`
+                 children: `${dO("View from")} ${EO?"+":"\u2212"}${OO.name}`
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L750)

```diff
-           }, `${bY?"+":"-"}${YY.name}`)
+           }, `${EO?"+":"-"}${OO.name}`)
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L774)

```diff
-         BY = [0, 2].map((YY => Math.floor((qY[YY] + HY[YY]) / wY.f.ZZ))),
+         dO = [0, 2].map((OO => Math.floor((nO[OO] + LO[OO]) / mO.i.Zh))),
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L781)

```diff
-         for (let lY = BY[QY] - RY; lY <= BY[QY] + RY + 1; lY++) bY.push(lY * wY.f.ZZ - HY[YY]);
+         for (let kO = dO[yO] - AO; kO <= dO[yO] + AO + 1; kO++) EO.push(kO * mO.i.Zh - LO[OO]);
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L784-L785` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L784-L785) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L784-L785)

```diff
-       for (const yY of CY) FY.push([new pY.l(fY[0], oY, yY), new pY.l(fY[fY.length - 1], oY, yY)]);
-       for (const yY of fY) FY.push([new pY.l(yY, oY, CY[0]), new pY.l(yY, oY, CY[CY.length - 1])]);
+       for (const HO of tO) wO.push([new QO.m(VO[0], gO, HO), new QO.m(VO[VO.length - 1], gO, HO)]);
+       for (const HO of VO) wO.push([new QO.m(HO, gO, tO[0]), new QO.m(HO, gO, tO[tO.length - 1])]);
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L788-L789` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L788-L789) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L788-L789)

```diff
-       }, YY.KB);
-       xY.color = new yY.d(.45, .6, .78), xY.rT = !1, xY.isVisible = ZY, YY.chunkGrid = xY, YY.chunkGridCentre = BY, YY.needsRender = !0
+       }, OO.TO);
+       bO.color = new HO.c(.45, .6, .78), bO.oN = !1, bO.isVisible = hO, OO.chunkGrid = bO, OO.chunkGridCentre = dO, OO.needsRender = !0
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L793) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L793)

```diff
-       YY.aT("matrix", function(YY, QY) {
+       OO.xI("matrix", function(OO, yO) {
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L800)

```diff
-       }(QY, lY), 16, !0), YY.aT("color", bY, 4, !0), YY.isVisible = lY > 0
+       }(yO, kO), 16, !0), OO.xI("color", EO, 4, !0), OO.isVisible = kO > 0
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L813-L815` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L813-L815) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L813-L815)

```diff
-         const YY = bY.qC[3 * yY] - lY[0],
-           QY = bY.qC[3 * yY + 1] - lY[1],
-           HY = bY.qC[3 * yY + 2] - lY[2];
+         const OO = EO.Vt[3 * HO] - kO[0],
+           yO = EO.Vt[3 * HO + 1] - kO[1],
+           LO = EO.Vt[3 * HO + 2] - kO[2];
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L822)

```diff
-         BY.set(bY.qC.subarray(3 * YY, 3 * YY + 3), 3 * QY), VY.set(bY.colours.subarray(4 * YY, 4 * YY + 4), 4 * QY)
+         dO.set(EO.Vt.subarray(3 * OO, 3 * OO + 3), 3 * yO), BO.set(EO.colours.subarray(4 * OO, 4 * OO + 4), 4 * yO)
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L827)

```diff
-       const bY = (bY, lY, HY) => new pY.l(0 === bY ? YY[0] : QY[0], 0 === lY ? YY[1] : QY[1], 0 === HY ? YY[2] : QY[2]),
+       const EO = (EO, kO, LO) => new QO.m(0 === EO ? OO[0] : yO[0], 0 === kO ? OO[1] : yO[1], 0 === LO ? OO[2] : yO[2]),
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L906)

```diff
-   41752: (YY, QY, bY) => {
+   41423: (OO, yO, EO) => {
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L908-L912` → after: `L908-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L908-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L908-L912) · [Before (L908-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L908-L912)

```diff
-       C: () => pY,
-       e: () => lY,
-       i: () => HY,
-       l: () => fY,
-       m: () => ZY,
+       D: () => QO,
+       c: () => kO,
+       f: () => LO,
+       j: () => VO,
+       k: () => hO,
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L914)

```diff
-       p: () => oY,
+       r: () => gO,
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L916-L917` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L916-L917) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L916-L917)

```diff
-       x: () => yY,
-       y: () => VY
+       v: () => HO,
+       z: () => BO
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L936)

```diff
-       return QY < vY ? QY : 0
+       return yO < zO ? yO : 0
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L965) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L965)

```diff
-   43068: (YY, QY, bY) => {
+   42714: (OO, yO, EO) => {
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L967)

```diff
-       c: () => qY
+       b: () => nO
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L969-L970` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L969-L970) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L969-L970)

```diff
-     var lY = bY(4127),
-       HY = bY(4133);
+     var kO = EO(4041),
+       LO = EO(4050);
```

#### 73. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/313.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/313.js#L978)

```diff
-       (0, HY.q)(lY.i.PointerLock, lY.l.Releasing, 0, 0, 0), YY()
+       (0, LO.u)(kO.j.PointerLock, kO.l.Releasing, 0, 0, 0), OO()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L4)

```diff
-   43601: (YY, QY, bY) => {
+   43301: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L6-L7)

```diff
-       b: () => VY,
-       d: () => BY
+       e: () => BO,
+       i: () => dO
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L9-L15` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L9-L15) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L9-L15)

```diff
-     var lY = bY(4343),
-       HY = bY(1517),
-       vY = bY(41278),
-       qY = bY(1418);
- 
-     function BY(YY) {
-       return `AchievementDifficulty-${YY}`
+     var kO = EO(4230),
+       LO = EO(1358),
+       zO = EO(40957),
+       nO = EO(1265);
+ 
+     function dO(OO) {
+       return `AchievementDifficulty-${OO}`
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L25)

```diff
-       } = (0, HY.B)(), yY = lY.g.indexOf(QY) + 1;
+       } = (0, LO.B)(), HO = kO.e.indexOf(yO) + 1;
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L27)

```diff
-         className: `AchievementDifficultyPips ${BY(QY)}`,
+         className: `AchievementDifficultyPips ${dO(yO)}`,
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L31)

```diff
-           children: lY.g.map(((YY, QY) => (0, qY.jsx)("span", {
+           children: kO.e.map(((OO, yO) => (0, nO.jsx)("span", {
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L36)

```diff
-           children: (0, vY.n)(VY, QY)
+           children: (0, zO.o)(BO, yO)
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L41)

```diff
-   43628: (YY, QY, bY) => {
+   43330: (OO, yO, EO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L43)

```diff
-       c: () => BY
+       b: () => dO
```

#### 10. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L45)

```diff
-     var lY = bY(1391),
+     var kO = EO(1230),
```

#### 11. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L47-L48)

```diff
-       vY = bY(1517),
-       qY = bY(1418);
+       zO = EO(1358),
+       nO = EO(1265);
```

#### 12. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L77)

```diff
-               width: `${Math.min(100,100*QY/bY)}%`
+               width: `${Math.min(100,100*yO/EO)}%`
```

#### 13. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L87)

```diff
-   43634: (YY, QY, bY) => {
+   43339: (OO, yO, EO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L89)

```diff
-       d: () => yY
+       b: () => HO
```

#### 15. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L91)

```diff
-     var lY = bY(1391),
+     var kO = EO(1230),
```

#### 16. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L93-L96` → after: `L93-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L93-L96) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L93-L96)

```diff
-       vY = bY(1517),
-       qY = bY(1813),
-       BY = bY(41278),
-       VY = bY(1418);
+       zO = EO(1358),
+       nO = EO(1674),
+       dO = EO(40957),
+       BO = EO(1265);
```

#### 17. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L108-L109` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L108-L109) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L108-L109)

```diff
-         className: HY()("AchievementRarityLabel", `AchievementRarity-${QY.tier}`, bY),
-         children: [(0, VY.jsx)(qY.e, {
+         className: LO()("AchievementRarityLabel", `AchievementRarity-${yO.tier}`, EO),
+         children: [(0, BO.jsx)(nO.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L111)

```diff
-         }), (0, BY.x)(lY, yY.code, QY)]
+         }), (0, dO.v)(kO, HO.code, yO)]
```

#### 19. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L115)

```diff
-   43582: (YY, QY, bY) => {
+   43289: (OO, yO, EO) => {
```

#### 20. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L117` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L117-L119) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L117)

```diff
-       d: () => CY,
+       D: () => QO,
+       e: () => tO,
+       f: () => hO,
```

#### 21. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L124-L127` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L126-L127) · [Before (L124-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L124-L127)

```diff
-       u: () => FY,
-       w: () => yY,
-       x: () => oY,
-       y: () => pY
+       v: () => HO,
+       z: () => gO
```

#### 22. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L129-L131` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L129-L131) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L129-L131)

```diff
-     var lY = bY(4343),
-       HY = bY(43537),
-       vY = bY(43587);
+     var kO = EO(4230),
+       LO = EO(43243),
+       zO = EO(43291);
```

#### 23. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L136-L137` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L136-L137) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L136-L137)

```diff
-         HY = null !== (QY = lY.at(-1)) && void 0 !== QY ? QY : YY[0],
-         vY = null !== (bY = YY.slice(null === HY.unlockedAt ? 0 : YY.indexOf(HY) + 1).find((YY => null === YY.unlockedAt))) && void 0 !== bY ? bY : null,
+         LO = null !== (yO = kO.at(-1)) && void 0 !== yO ? yO : OO[0],
+         zO = null !== (EO = OO.slice(null === LO.unlockedAt ? 0 : OO.indexOf(LO) + 1).find((OO => null === OO.unlockedAt))) && void 0 !== EO ? EO : null,
```

#### 24. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L151)

```diff
-         bY = QY.length > 0 ? QY : YY.toClaim;
+         EO = yO.length > 0 ? yO : OO.toClaim;
```

#### 25. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L157)

```diff
-         rewards: (0, HY.k)(bY.map((YY => YY.reward))),
+         rewards: (0, LO.i)(EO.map((OO => OO.reward))),
```

#### 26. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L170-L174` → after: `L170-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L170-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L170-L174) · [Before (L170-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L170-L174)

```diff
-       return ZY((0, vY.r)(YY, QY, bY).filter((YY => !(0, lY.fb)(YY.definition, bY))), (0, lY.W)(QY))
-     }
- 
-     function pY(YY, QY) {
-       return (0, lY.ab)(YY, QY).length > 0
+       return hO((0, zO.o)(OO, yO, EO).filter((OO => !(0, kO.jb)(OO.definition, EO))), (0, kO.bb)(yO))
+     }
+ 
+     function QO(OO, yO) {
+       return (0, kO.gb)(OO, yO).length > 0
```

#### 27. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L183)

```diff
-           return null !== (QY = bY.get(YY)) && void 0 !== QY ? QY : []
+           return null !== (yO = EO.get(OO)) && void 0 !== yO ? yO : []
```

#### 28. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L197)

```diff
-       const bY = YY.scopes.filter((YY => YY !== lY.bb)),
+       const EO = OO.scopes.filter((OO => OO !== kO.ib)),
```

#### 29. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L199)

```diff
-           if (YY.scope === lY.bb) return bY.length;
+           if (OO.scope === kO.ib) return EO.length;
```

#### 30. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L212)

```diff
-       return null !== (bY = YY.tiers.find((YY => YY.key === QY))) && void 0 !== bY ? bY : YY.face
+       return null !== (EO = OO.tiers.find((OO => OO.key === yO))) && void 0 !== EO ? EO : OO.face
```

#### 31. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L221)

```diff
-       return null !== (bY = YY.find((YY => CY(YY, QY)))) && void 0 !== bY ? bY : null
+       return null !== (EO = OO.find((OO => tO(OO, yO)))) && void 0 !== EO ? EO : null
```

#### 32. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L232)

```diff
-         if (!YY || !(0, vY.x)(YY)) continue;
+         if (!OO || !(0, zO.t)(OO)) continue;
```

#### 33. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L234-L236` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L234-L236) · [Before (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L234-L236)

```diff
-         (!QY || (0, vY.f)(YY, QY) < 0) && (lY = qY)
-       }
-       return null !== (QY = null === (bY = lY) || void 0 === bY ? void 0 : bY.key) && void 0 !== QY ? QY : null
+         (!yO || (0, zO.e)(OO, yO) < 0) && (kO = nO)
+       }
+       return null !== (yO = null === (EO = kO) || void 0 === EO ? void 0 : EO.key) && void 0 !== yO ? yO : null
```

#### 34. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L257-L258` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L257-L258) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L257-L258)

```diff
-         return null !== QY && (0, vY.x)(QY)
-       }))) && void 0 !== qY ? qY : QY.find((YY => {
+         return null !== yO && (0, zO.t)(yO)
+       }))) && void 0 !== nO ? nO : yO.find((OO => {
```

#### 35. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L263)

```diff
-       }))) && void 0 !== HY ? HY : QY.find((YY => {
+       }))) && void 0 !== LO ? LO : yO.find((OO => {
```

#### 36. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L268-L269` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L268-L269) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L268-L269)

```diff
-       }))) && void 0 !== lY ? lY : QY[0];
-       return null !== (BY = null === fY || void 0 === fY ? void 0 : fY.key) && void 0 !== BY ? BY : null
+       }))) && void 0 !== kO ? kO : yO[0];
+       return null !== (dO = null === VO || void 0 === VO ? void 0 : VO.key) && void 0 !== dO ? dO : null
```

#### 37. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L272)

```diff
-   43572: (YY, QY, bY) => {
+   43279: (OO, yO, EO) => {
```

#### 38. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L274-L276` → after: `L274-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L274-L276) · [Before (L274-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L274-L276)

```diff
-       d: () => ZY,
-       g: () => yY,
-       j: () => CY
+       b: () => hO,
+       f: () => HO,
+       i: () => tO
```

#### 39. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L278-L279` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L278-L279) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L278-L279)

```diff
-     var lY = bY(64),
-       HY = bY(43530);
+     var kO = EO(58),
+       LO = EO(43237);
```

#### 40. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L296-L298` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L296-L298) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L296-L298)

```diff
-     var qY = bY(1956),
-       BY = bY(1447),
-       VY = bY(16);
+     var nO = EO(1812),
+       dO = EO(1286),
+       BO = EO(21);
```

#### 41. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L336)

```diff
-     }((async () => qY.c.makeSocialApiRequest("/social/get-achievement-rarity", await BY.userContextManager.getCurrentUserContext())));
+     }((async () => nO.d.makeSocialApiRequest("/social/get-achievement-rarity", await dO.userContextManager.getCurrentUserContext())));
```

#### 42. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L350)

```diff
-         } = (0, VY.o)(["gameState"]),
+         } = (0, BO.r)(["gameState"]),
```

#### 43. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L354)

```diff
-       return null !== YY && void 0 !== YY ? YY : "inGame" === QY && bY
+       return null !== OO && void 0 !== OO ? OO : "inGame" === yO && EO
```

#### 44. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L357` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L357) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L357)

```diff
-   43612: (YY, QY, bY) => {
+   43321: (OO, yO, EO) => {
```

#### 45. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L359` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L359) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L359)

```diff
-       d: () => ZY,
+       b: () => hO,
```

#### 46. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L363-L365` → after: `L362-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L362-L365) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L363-L365)

```diff
-       k: () => KY,
-       l: () => xY,
-       n: () => AY
+       m: () => UO,
+       n: () => DO,
+       o: () => bO,
+       q: () => cO
```

#### 47. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L367-L371` → after: `L367-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L367-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L367-L371) · [Before (L367-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L367-L371)

```diff
-     var lY = bY(64),
-       HY = bY(4343),
-       vY = bY(43582),
-       qY = bY(41278),
-       BY = bY(43587);
+     var kO = EO(58),
+       LO = EO(4230),
+       zO = EO(43289),
+       nO = EO(40957),
+       dO = EO(43291);
```

#### 48. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/314.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/314.js#L402)

```diff
-       return (0, HY.fb)(YY, QY) ? null : CY(YY)
+       return (0, LO.jb)(OO, yO) ? null : tO(OO)
```
