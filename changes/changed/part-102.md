# Changed — Bundle Modifications Report (Part 102 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `102 / 231` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 101](part-101.md) · [Part 103 →](part-103.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L234)

```diff
-                 BJ: new Float32Array(0),
+                 FT: new Float32Array(0),
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L253)

```diff
-           ss.fov !== Ms.targetFieldOfView && (ss.fov += (Ms.targetFieldOfView - ss.fov) * (ss.fov > Ms.targetFieldOfView ? .3 : .2), Math.abs(Ms.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = Ms.targetFieldOfView), Ms.needsRender = !0), Ms.needsRender && (Ms.mO.render(), Ms.need … [truncated]
+           ss.fov !== Cs.targetFieldOfView && (ss.fov += (Cs.targetFieldOfView - ss.fov) * (ss.fov > Cs.targetFieldOfView ? .3 : .2), Math.abs(Cs.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = Cs.targetFieldOfView), Cs.needsRender = !0), Cs.needsRender && (Cs.fT.render(), Cs.need … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L287)

```diff
-         null !== ss && (ss.targetFieldOfView = LM * (WM ? cs : 1))
+         null !== ss && (ss.targetFieldOfView = LC * (vC ? ls : 1))
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L291)

```diff
-           const as = [],
+           const os = [],
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L297)

```diff
-               Fs = (0, Zs.z)(ss, qs, Ps);
+               hs = (0, As.y)(ss, ts, ks);
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L299-L300` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L299-L300) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L299-L300)

```diff
-             const [zs, Xs, ds] = (0, Zs.s)((0, Zs.J)(ss, qs)), os = Fs >= 1;
-             (os ? as : bs).push(Ms.positions[3 * vs] + .5, Ms.positions[3 * vs + 1] + .5, Ms.positions[3 * vs + 2] + .5), (os ? Ys : gs).push(zs / 255, Xs / 255, ds / 255, Fs)
+             const [ps, xs, Ds] = (0, As.q)((0, As.K)(ss, ts)), qs = hs >= 1;
+             (qs ? os : Ps).push(Cs.positions[3 * zs] + .5, Cs.positions[3 * zs + 1] + .5, Cs.positions[3 * zs + 2] + .5), (qs ? Es : Os).push(ps / 255, xs / 255, Ds / 255, hs)
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L302-L303` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L302-L303) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L302-L303)

```diff
-           ms(ss.cells, Float32Array.from(as), Float32Array.from(Ys), Ys.length / 4), ss.translucent = {
-             BJ: Float32Array.from(bs),
+           ms(ss.cells, Float32Array.from(os), Float32Array.from(Es), Es.length / 4), ss.translucent = {
+             FT: Float32Array.from(Ps),
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L317)

```diff
-             as = [];
+             os = [];
```

#### 35. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L326)

```diff
-               [0, 1, 2].every((ss => bs[ss] >= qs.min[ss] - Is && bs[ss] <= qs.max[ss] + Is)) && (Ps.push(bs[0] - qs.min[0] + .5, bs[1] - qs.min[1] + .5, bs[2] - qs.min[2] + .5), as.push(Ys[3 * Ms] / 255, Ys[3 * Ms + 1] / 255, Ys[3 * Ms + 2] / 255, 1))
+               [0, 1, 2].every((ss => Ps[ss] >= ts.min[ss] - bs && Ps[ss] <= ts.max[ss] + bs)) && (ks.push(Ps[0] - ts.min[0] + .5, Ps[1] - ts.min[1] + .5, Ps[2] - ts.min[2] + .5), os.push(Es[3 * Cs] / 255, Es[3 * Cs + 1] / 255, Es[3 * Cs + 2] / 255, 1))
```

#### 36. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L329)

```diff
-           ms(ss.schematicBlocks, Float32Array.from(Ps), Float32Array.from(as), as.length / 4), ss.needsRender = !0
+           ms(ss.schematicBlocks, Float32Array.from(ks), Float32Array.from(os), os.length / 4), ss.needsRender = !0
```

#### 37. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L341-L342)

```diff
-           const as = (xs + 1) * Bs.f.bX * Math.sqrt(3);
-           Ps.maxZ = Math.max(as, Math.hypot(...vM(Ms.position, FM(bM({
+           const os = (Ks + 1) * fs.f.Zx * Math.sqrt(3);
+           ks.maxZ = Math.max(os, Math.hypot(...zC(Cs.position, hC(PC({
```

#### 38. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L358-L359` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L358-L359) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L358-L359)

```diff
-             width: `${oM.width}px`,
-             height: `${oM.height}px`
+             width: `${qC.width}px`,
+             height: `${qC.height}px`
```

#### 39. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L380-L381` → after: `L380-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L380-L381) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L380-L381)

```diff
-             const Ms = Hs[ss.code];
-             return QM && void 0 !== Ms ? (ss.preventDefault(), void Cs(Ms)) : QM && (0, Us.e)("replayPlayPause", ss.code) && !(0, Us.e)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || hs())) : QM && ss.code === Ks ? (ss.preventDefault(), void es()) : QM && ss.code ===  … [truncated]
+             const Cs = as[ss.code];
+             return nC && void 0 !== Cs ? (ss.preventDefault(), void rs(Cs)) : nC && (0, Ss.b)("replayPlayPause", ss.code) && !(0, Ss.b)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || Qs())) : nC && ss.code === Fs ? (ss.preventDefault(), void Zs()) : nC && ss.code ===  … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L407)

```diff
-                 pitch: Ms[1] < 0 ? ls : -ls
+                 pitch: Cs[1] < 0 ? gs : -gs
```

#### 41. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L417)

```diff
-             }(null !== qs && void 0 !== qs ? qs : RM.current.fittedView, bM(lM), ss, Ms)))
+             }(null !== ts && void 0 !== ts ? ts : iC.current.fittedView, PC(UC), ss, Cs)))
```

#### 42. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L433)

```diff
-             count: (0, os.T)(yM.value)
+             count: (0, qs.J)(rC.value)
```

#### 43. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L454)

```diff
-         onViewFrom: as,
+         onViewFrom: os,
```

#### 44. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L460)

```diff
-       } = (0, Os.H)(), vs = (0, Ps.useRef)(null), Fs = qM({
+       } = (0, Hs.F)(), zs = (0, ks.useRef)(null), hs = tC({
```

#### 45. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L483)

```diff
-             as = Ps.getAttribute("data-end");
+             os = ks.getAttribute("data-end");
```

#### 46. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L489)

```diff
-             side: null === as ? null : null !== (Ms = null === (qs = os[Number(as)]) || void 0 === qs ? void 0 : qs.direction) && void 0 !== Ms ? Ms : null,
+             side: null === os ? null : null !== (Cs = null === (ts = qs[Number(os)]) || void 0 === ts ? void 0 : ts.direction) && void 0 !== Cs ? Cs : null,
```

#### 47. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L502` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L502) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L502)

```diff
-           vs.current = null, null === Ms || Ms.pointerId !== ss.pointerId || Ms.travel >= us || (null !== Ms.side ? as(Ms.side) : Ms.isOnMiddle && bs())
+           zs.current = null, null === Cs || Cs.pointerId !== ss.pointerId || Cs.travel >= Ys || (null !== Cs.side ? os(Cs.side) : Cs.isOnMiddle && Ps())
```

#### 48. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L524)

```diff
-               r: qs ? es : es - 1,
+               r: ts ? Zs : Zs - 1,
```

#### 49. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L530)

```diff
-                 children: `${gs("View from")} ${qs?"+":"\u2212"}${ss.name}`
+                 children: `${Os("View from")} ${ts?"+":"\u2212"}${ss.name}`
```

#### 50. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L543) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L543)

```diff
-           }, `${qs?"+":"-"}${ss.name}`)
+           }, `${ts?"+":"-"}${ss.name}`)
```

#### 51. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L562)

```diff
-         chunkGridOrigin: as,
+         chunkGridOrigin: os,
```

#### 52. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L565)

```diff
-       if (null === as) return;
+       if (null === os) return;
```

#### 53. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L567)

```diff
-         gs = [0, 2].map((ss => Math.floor((bs[ss] + as[ss]) / Bs.f.bX))),
+         Os = [0, 2].map((ss => Math.floor((Ps[ss] + os[ss]) / fs.f.Zx))),
```

#### 54. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L574)

```diff
-         for (let Ps = gs[Ms] - xs; Ps <= gs[Ms] + xs + 1; Ps++) qs.push(Ps * Bs.f.bX - as[ss]);
+         for (let ks = Os[Cs] - Ks; ks <= Os[Cs] + Ks + 1; ks++) ts.push(ks * fs.f.Zx - os[ss]);
```

#### 55. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L576-L579` → after: `L576-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L576-L579) · [Before (L576-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L576-L579)

```diff
-       })), is = -as[1], Ds = [];
-       for (const Fs of Os) Ds.push([new zs.uB(os[0], is, Fs), new zs.uB(os[os.length - 1], is, Fs)]);
-       for (const Fs of os) Ds.push([new zs.uB(Fs, is, Os[0]), new zs.uB(Fs, is, Os[Os.length - 1])]);
-       const ts = (0, ds.b)("Heatmap3DChunkGrid", {
+       })), Ts = -os[1], Ms = [];
+       for (const hs of Hs) Ms.push([new ps.pH(qs[0], Ts, hs), new ps.pH(qs[qs.length - 1], Ts, hs)]);
+       for (const hs of qs) Ms.push([new ps.pH(hs, Ts, Hs[0]), new ps.pH(hs, Ts, Hs[Hs.length - 1])]);
+       const ws = (0, Ds.c)("Heatmap3DChunkGrid", {
```

#### 56. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L581-L582` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L581-L582) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L581-L582)

```diff
-       }, ss.mO);
-       ts.color = new Fs.Color3(.45, .6, .78), ts.MJ = !1, ts.isVisible = Xs, ss.chunkGrid = ts, ss.chunkGridCentre = gs, ss.needsRender = !0
+       }, ss.fT);
+       ws.color = new hs.Color3(.45, .6, .78), ws.TT = !1, ws.isVisible = xs, ss.chunkGrid = ws, ss.chunkGridCentre = Os, ss.needsRender = !0
```

#### 57. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L586) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L586)

```diff
-       ss.bPs("matrix", function(ss, Ms) {
+       ss.vks("matrix", function(ss, Cs) {
```

#### 58. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L593)

```diff
-       }(Ms, Ps), 16, !0), ss.bPs("color", qs, 4, !0), ss.isVisible = Ps > 0
+       }(Cs, ks), 16, !0), ss.vks("color", ts, 4, !0), ss.isVisible = ks > 0
```

#### 59. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L600-L601` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L600-L601) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L600-L601)

```diff
-       } = ss, Ps = [Ms.position.x, Ms.position.y, Ms.position.z], as = ss.translucentSortedFrom;
-       if (null !== as && Math.hypot(Ps[0] - as[0], Ps[1] - as[1], Ps[2] - as[2]) < ks) return;
+       } = ss, ks = [Cs.position.x, Cs.position.y, Cs.position.z], os = ss.translucentSortedFrom;
+       if (null !== os && Math.hypot(ks[0] - os[0], ks[1] - os[1], ks[2] - os[2]) < cs) return;
```

#### 60. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L606-L609` → after: `L606-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L606-L609) · [Before (L606-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L606-L609)

```diff
-         const ss = qs.BJ[3 * Fs] - Ps[0],
-           Ms = qs.BJ[3 * Fs + 1] - Ps[1],
-           as = qs.BJ[3 * Fs + 2] - Ps[2];
-         Ys[Fs] = ss * ss + Ms * Ms + as * as, bs[Fs] = Fs
+         const ss = ts.FT[3 * hs] - ks[0],
+           Cs = ts.FT[3 * hs + 1] - ks[1],
+           os = ts.FT[3 * hs + 2] - ks[2];
+         Es[hs] = ss * ss + Cs * Cs + os * os, Ps[hs] = hs
```

#### 61. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L615)

```diff
-         gs.set(qs.BJ.subarray(3 * ss, 3 * ss + 3), 3 * Ms), vs.set(qs.colours.subarray(4 * ss, 4 * ss + 4), 4 * Ms)
+         Os.set(ts.FT.subarray(3 * ss, 3 * ss + 3), 3 * Cs), zs.set(ts.colours.subarray(4 * ss, 4 * ss + 4), 4 * Cs)
```

#### 62. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L620)

```diff
-       const qs = (qs, Ps, as) => new zs.uB(0 === qs ? ss[0] : Ms[0], 0 === Ps ? ss[1] : Ms[1], 0 === as ? ss[2] : Ms[2]),
+       const ts = (ts, ks, os) => new ps.pH(0 === ts ? ss[0] : Cs[0], 0 === ks ? ss[1] : Cs[1], 0 === os ? ss[2] : Cs[2]),
```

#### 63. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L622-L623` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L622-L623) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L622-L623)

```diff
-       for (const as of [0, 1])
-         for (const ss of [0, 1]) Ps.push([qs(0, as, ss), qs(1, as, ss)], [qs(as, 0, ss), qs(as, 1, ss)], [qs(as, ss, 0), qs(as, ss, 1)]);
+       for (const os of [0, 1])
+         for (const ss of [0, 1]) ks.push([ts(0, os, ss), ts(1, os, ss)], [ts(os, 0, ss), ts(os, 1, ss)], [ts(os, ss, 0), ts(os, ss, 1)]);
```

#### 64. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L640)

```diff
-       const as = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
+       const os = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
```

#### 65. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L647-L649` → after: `L647-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L647-L649) · [Before (L647-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L647-L649)

```diff
-       for (const Xs of [-as[0] / 2, as[0] / 2])
-         for (const ss of [-as[1] / 2, as[1] / 2])
-           for (const Ms of [-as[2] / 2, as[2] / 2]) {
+       for (const xs of [-os[0] / 2, os[0] / 2])
+         for (const ss of [-os[1] / 2, os[1] / 2])
+           for (const Cs of [-os[2] / 2, os[2] / 2]) {
```

#### 66. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L655)

```diff
-         position: vM([ss.min[0] + as[0] / 2, ss.min[1] + as[1] / 2, ss.min[2] + as[2] / 2], FM(Ys, -zs * Rs)),
+         position: zC([ss.min[0] + os[0] / 2, ss.min[1] + os[1] / 2, ss.min[2] + os[2] / 2], hC(Es, -ps * Ws)),
```

#### 67. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L663)

```diff
-         as = gM(qs),
+         os = OC(ts),
```

#### 68. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/311.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/311.js#L665)

```diff
-         bs = [0, 1, 2].reduce(((ss, Ms) => vM(ss, FM(as[Ms], zM(Ys, Ps[Ms])))), [0, 0, 0]);
+         Ps = [0, 1, 2].reduce(((ss, Cs) => zC(ss, hC(os[Cs], pC(Es, ks[Cs])))), [0, 0, 0]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (03psyh.04fd175c → g2svyd.62c6887b)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (1063 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   43751: (ss, Ms, qs) => {
+   43782: (ss, Cs, ts) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L6-L7)

```diff
-       b: () => is,
-       e: () => Gs
+       e: () => Ts,
+       f: () => Xs
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L9-L21` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L9-L21) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L9-L21)

```diff
-     var Ps = qs(43529),
-       as = qs(43533),
-       Ys = qs(43646),
-       bs = qs(40093),
-       gs = qs(40067),
-       vs = qs(43753),
-       Fs = qs(41789),
-       zs = qs(40115),
-       Xs = qs(43408),
-       ds = qs(41144),
-       os = qs(40801),
-       Bs = qs(43487),
-       Os = qs(43552);
+     var ks = ts(43585),
+       os = ts(43588),
+       Es = ts(43692),
+       Ps = ts(40199),
+       Os = ts(40170),
+       zs = ts(43787),
+       hs = ts(41872),
+       ps = ts(40220),
+       xs = ts(43468),
+       Ds = ts(41185),
+       qs = ts(40833),
+       fs = ts(43543),
+       Hs = ts(43608);
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L24)

```diff
-       let Ms, qs, zs, is, Ds, ts, Gs, Zs, Us, Qs, Ws, Es, cs, Ss, ps, Hs, Ks, ns, Is = vs.c,
+       let Cs, ts, ps, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs, Bs, bs = zs.e,
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L65)

```diff
-           if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (qs = 2 * this.minZ * Math.tan(this.fov / 2), Ms = this.hB().getAspectRatio(this) * qs) : (Ms = 2 * this.minZ * Math.tan(this.fov / 2), qs = Ms / this.hB().getAspectRatio(this));
+           if (this.mode === ss.PERSPECTIVE_CAMERA) this.fovMode === ss.FOVMODE_VERTICAL_FIXED ? (ts = 2 * this.minZ * Math.tan(this.fov / 2), Cs = this.zH().getAspectRatio(this) * ts) : (Cs = 2 * this.minZ * Math.tan(this.fov / 2), ts = Cs / this.zH().getAspectRatio(this));
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L67-L68) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L67-L68)

```diff
-             const ss = this.hB().getRenderWidth() / 2,
-               Ps = this.hB().getRenderHeight() / 2;
+             const ss = this.zH().getRenderWidth() / 2,
+               ks = this.zH().getRenderHeight() / 2;
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L121)

```diff
-         constructor(Ms, qs, as) {
+         constructor(Cs, ts, os) {
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L123)

```diff
-           (0, Bs.e)(), super(Ms, as, !1), this.inputs = (0, Ps.m)(this, ks), this._position = (0, Ps.m)(this, xs, gs.l.Zero()), this._upVector = ((0, Ps.m)(this, Ls), (0, Ps.m)(this, Ts, gs.l.Up())), this.oblique = ((0, Ps.m)(this, ls), null), this._orthoLeft = null, this._orthoR … [truncated]
+           (0, fs.b)(), super(Cs, os, !1), this.inputs = (0, ks.k)(this, cs), this._position = (0, ks.k)(this, Ks, Os.r.Zero()), this._upVector = ((0, ks.k)(this, Rs), (0, ks.k)(this, Ls, Os.r.Up())), this.oblique = ((0, ks.k)(this, gs), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L138)

```diff
-           return "gi"
+           return "aM"
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L167)

```diff
-           super._initCache(), this._cache.position = new gs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+           super._initCache(), this._cache.position = new Os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new Os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L170)

```diff
-           ss || super._updateCache(), this._cache.position.uL(this.position), this._cache.upVector.uL(this.upVector)
+           ss || super._updateCache(), this._cache.position.UW(this.position), this._cache.upVector.UW(this.upVector)
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L182)

```diff
-           const Ps = this.hB();
+           const ks = this.zH();
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L217` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L217) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L217)

```diff
-           return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (Fs.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Ms || Ms < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[Ms] ? this._postProcesses[Ms] = ss : … [truncated]
+           return !ss.isReusable() && this._postProcesses.indexOf(ss) > -1 ? (hs.e.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == Cs || Cs < 0 ? this._postProcesses.push(ss) : null === this._postProcesses[Cs] ? this._postProcesses[Cs] = ss : … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L220)

```diff
-           const Ms = this._postProcesses.indexOf(ss); - 1 !== Ms && (this._postProcesses[Ms] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.dYs(), this._cascadePostProcessesToRigCams()
+           const Cs = this._postProcesses.indexOf(ss); - 1 !== Cs && (this._postProcesses[Cs] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.FEs(), this._cascadePostProcessesToRigCams()
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L226)

```diff
-           return gs.c.Identity()
+           return Os.b.Identity()
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L229)

```diff
-           return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.kN().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
+           return !ss && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.JY().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L241-L243` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L241-L243) · [Before (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L241-L243)

```diff
-           const Ps = this.hB(),
-             as = this.kN(),
-             Ys = Ps.wbs;
+           const ks = this.zH(),
+             os = this.JY(),
+             Es = ks.hOs;
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L246)

```diff
-             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = Ps.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Ms = as.useRightHandedSystem ? gs.c.PerspectiveFovRHToRef … [truncated]
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = ks.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), Cs = os.useRightHandedSystem ? Os.b.PerspectiveFovRHToRef … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L250)

```diff
-             as.useRightHandedSystem ? this.oblique ? gs.c.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Ms, this.orthoTop ?? Ms, Ys ? qs : this.minZ, Ys ? this.minZ : qs, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+             os.useRightHandedSystem ? this.oblique ? Os.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -ss, this.orthoRight ?? ss, this.orthoBottom ?? -Cs, this.orthoTop ?? Cs, Es ? ts : this.minZ, Es ? this.minZ : ts, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L258)

```diff
-           return (this.radius || (this.target ? gs.l.Distance(this.position, this.target) : this.position.length())) + ss
+           return (this.radius || (this.target ? Os.r.Distance(this.position, this.target) : this.position.length())) + ss
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L261)

```diff
-           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? os.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = os.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? qs.e.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = qs.e.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L276)

```diff
-           throw (0, Xs.m)("Ray")
+           throw (0, xs.j)("Ray")
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L279)

```diff
-           throw (0, Xs.m)("Ray")
+           throw (0, xs.j)("Ray")
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L283)

```diff
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.kN().stopAnimation(this), this.kN().removeCamera … [truncated]
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.JY().stopAnimation(this), this.JY().removeCamera … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L302)

```diff
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.kN().hB().releaseRenderPassId(this.renderPassId), super.dispose(Ms, qs)
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.JY().zH().releaseRenderPassId(this.renderPassId), super.dispose(Cs, ts)
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L339)

```diff
-           return gs.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.hB().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+           return Os.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.zH().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L348)

```diff
-           for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.uL(this.upVector);
+           for (let ss = 0; ss < this._rigCameras.length; ss++) this._rigCameras[ss].minZ = this.minZ, this._rigCameras[ss].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ss].fov = this.fov, this._rigCameras[ss].upVector.UW(this.upVector);
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L353-L354` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L353-L354) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L353-L354)

```diff
-           const ss = Os.e.Serialize(this);
-           return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), Os.e.AppendSerializedAnimations(this, ss), ss.GJ = this.serializeAnimationRanges(), ss.isEnabled = this.isEnab … [truncated]
+           const ss = Hs.c.Serialize(this);
+           return ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ss), this.inputs && this.inputs.serialize(ss), Hs.c.AppendSerializedAnimations(this, ss), ss.LT = this.serializeAnimationRanges(), ss.isEnabled = this.isEnab … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L358)

```diff
-           const Ps = Os.e.Clone(ss.GetConstructorFromName(this.getClassName(), Ms, this.kN(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           const ks = Hs.c.Clone(ss.GetConstructorFromName(this.getClassName(), Cs, this.JY(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L361-L362` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L361-L362) · [Before (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L361-L362)

```diff
-         oMs(ss) {
-           const Ms = gs.l.Zero();
+         ACs(ss) {
+           const Cs = Os.r.Zero();
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L369)

```diff
-           gs.l.TransformNormalToRef(ss, this.getWorldMatrix(), Ms)
+           Os.r.TransformNormalToRef(ss, this.getWorldMatrix(), Cs)
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L372` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L372) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L372)

```diff
-           let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L374-L375` → after: `L374-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L374-L375) · [Before (L374-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L374-L375)

```diff
-           const bs = vs.c.Construct(Ms, qs, Ps, {
-             interaxial_distance: as,
+           const Ps = zs.e.Construct(Cs, ts, ks, {
+             interaxial_distance: os,
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L384)

```diff
-           let ss = this.kN().useRightHandedSystem ? -1 : 1;
+           let ss = this.JY().useRightHandedSystem ? -1 : 1;
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L389)

```diff
-         Ms = [(0, as.L)("position")], qs = [(0, as.L)("upVector")], zs = [(0, as.M)()], is = [(0, as.M)()], Ds = [(0, as.M)()], ts = [(0, as.M)()], Gs = [(0, as.M)()], Zs = [(0, as.M)()], Us = [(0, as.M)()], Qs = [(0, as.M)()], Ws = [(0, as.M)()], Es = [(0, as.M)()], cs = [(0, as … [truncated]
+         Cs = [(0, os.A)("position")], ts = [(0, os.A)("upVector")], ps = [(0, os.C)()], Ts = [(0, os.C)()], Ms = [(0, os.C)()], ws = [(0, os.C)()], Xs = [(0, os.C)()], As = [(0, os.C)()], Ss = [(0, os.C)()], us = [(0, os.C)()], ns = [(0, os.C)()], vs = [(0, os.C)()], ls = [(0, os … [truncated]
```

#### 36. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L399)

```diff
-         }, null, ks), (0, Ps.i)(ss, null, is, {
+         }, null, cs), (0, ks.h)(ss, null, Ts, {
```

#### 37. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L409)

```diff
-         }, null, ks), (0, Ps.i)(ss, null, Ds, {
+         }, null, cs), (0, ks.h)(ss, null, Ms, {
```

#### 38. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L419)

```diff
-         }, null, ks), (0, Ps.i)(ss, null, ts, {
+         }, null, cs), (0, ks.h)(ss, null, ws, {
```

#### 39. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L429) · [Before (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L429)

```diff
-         }, null, ks), (0, Ps.i)(ss, null, Ws, {
+         }, null, cs), (0, ks.h)(ss, null, ns, {
```

#### 40. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L439)

```diff
-         }, null, ks), (0, Ps.i)(ss, null, Es, {
+         }, null, cs), (0, ks.h)(ss, null, vs, {
```

#### 41. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L449)

```diff
-         }, null, ks), (0, Ps.i)(null, null, Ms, {
+         }, null, cs), (0, ks.h)(null, null, Cs, {
```

#### 42. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L462)

```diff
-         }, xs, Ls), (0, Ps.i)(null, null, qs, {
+         }, Ks, Rs), (0, ks.h)(null, null, ts, {
```

#### 43. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L475)

```diff
-         }, Ts, ls), (0, Ps.i)(null, null, Gs, {
+         }, Ls, gs), (0, ks.h)(null, null, Xs, {
```

#### 44. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L488)

```diff
-         }, As, fs), (0, Ps.i)(null, null, Zs, {
+         }, Us, ys), (0, ks.h)(null, null, As, {
```

#### 45. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L501)

```diff
-         }, Rs, ys), (0, Ps.i)(null, null, Us, {
+         }, Ws, is), (0, ks.h)(null, null, Ss, {
```

#### 46. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L514` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L514) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L514)

```diff
-         }, Cs, es), (0, Ps.i)(null, null, Qs, {
+         }, rs, Zs), (0, ks.h)(null, null, us, {
```

#### 47. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L527)

```diff
-         }, hs, Ns), (0, Ps.i)(null, null, cs, {
+         }, Qs, Is), (0, ks.h)(null, null, ls, {
```

#### 48. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L540)

```diff
-         }, us, Vs), (0, Ps.i)(null, null, Ss, {
+         }, Ys, ds), (0, ks.h)(null, null, Vs, {
```

#### 49. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L553)

```diff
-         }, ws, rs), (0, Ps.i)(null, null, ps, {
+         }, es, Ns), (0, ks.h)(null, null, Gs, {
```

#### 50. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L566)

```diff
-         }, ms, sM), (0, Ps.i)(null, null, Hs, {
+         }, ms, sC), (0, ks.h)(null, null, as, {
```

#### 51. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L579)

```diff
-         }, MM, qM), (0, Ps.i)(null, null, Ks, {
+         }, CC, tC), (0, ks.h)(null, null, Fs, {
```

#### 52. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L592)

```diff
-         }, PM, aM), (0, Ps.i)(null, null, ns, {
+         }, kC, oC), (0, ks.h)(null, null, Bs, {
```

#### 53. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L612)

```diff
-         throw (0, Xs.m)("UniversalCamera")
+         throw (0, xs.j)("UniversalCamera")
```

#### 54. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L619-L620)

```diff
-         as = Os.e.Parse(Ps, ss, Ms);
-       if (void 0 !== ss.parentId && (as._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (as._waitingParentInstanceIndex = ss.parentInstanceIndex), as.inputs && (as.inputs.parse(ss), as._setupInputs()), ss.upVector && (as.upVector = gs.l.FromArray(ss.upVector … [truncated]
+         os = Hs.c.Parse(ks, ss, Cs);
+       if (void 0 !== ss.parentId && (os._waitingParentId = ss.parentId), void 0 !== ss.parentInstanceIndex && (os._waitingParentInstanceIndex = ss.parentInstanceIndex), os.inputs && (os.inputs.parse(ss), os._setupInputs()), ss.upVector && (os.upVector = Os.r.FromArray(ss.upVector … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L624)

```diff
-         as.setCameraRigMode(ss.cameraRigMode, Ms)
+         os.setCameraRigMode(ss.cameraRigMode, Cs)
```

#### 56. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L629-L630` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L629-L630) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L629-L630)

```diff
-             Ps = (0, zs.b)("BABYLON.Animation");
-           Ps && as.animations.push(Ps.Parse(qs))
+             ks = (0, ps.e)("BABYLON.Animation");
+           ks && os.animations.push(ks.Parse(ts))
```

#### 57. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L632)

```diff
-         vs.c.ParseAnimationRanges(as, ss, Ms)
+         zs.e.ParseAnimationRanges(os, ss, Cs)
```

#### 58. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L634)

```diff
-       return ss.autoAnimate && Ms.beginAnimation(as, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && as.WU(ss.isEnabled), as
+       return ss.autoAnimate && Cs.beginAnimation(os, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), void 0 !== ss.isEnabled && os.wG(ss.isEnabled), os
```

#### 59. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L642)

```diff
-   43761: (ss, Ms, qs) => {
+   43792: (ss, Cs, ts) => {
```

#### 60. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L644)

```diff
-       d: () => as
+       b: () => os
```

#### 61. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L646-L647` → after: `L646-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L646-L647) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L646-L647)

```diff
-     var Ps = qs(40067);
-     class as {
+     var ks = ts(40170);
+     class os {
```

#### 62. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L649)

```diff
-         this._cameraPosition = Ms, this._behavior = qs, this.activeInput = !1, this.speed = 1, this.Hss = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+         this._cameraPosition = Cs, this._behavior = ts, this.activeInput = !1, this.speed = 1, this.Wss = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L652)

```diff
-         const ss = this._scene.hB().getDeltaTime(),
+         const ss = this._scene.zH().getDeltaTime(),
```

#### 64. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L654-L656` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L654-L656) · [Before (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L654-L656)

```diff
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.lqs(0), this.rotationDeltaCurrentFrame.lqs(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.BPs(this._calculateCurrentVelocity(this._p … [truncated]
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.tks(0), this.rotationDeltaCurrentFrame.tks(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Bks(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L659)

```diff
-         this._rotationVelocity.lqs(0), this.rotationAccumulatedPixels.lqs(0)
+         this._rotationVelocity.tks(0), this.rotationAccumulatedPixels.tks(0)
```

#### 66. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L662)

```diff
-         this._panVelocity.lqs(0), this.panAccumulatedPixels.lqs(0)
+         this._panVelocity.tks(0), this.panAccumulatedPixels.tks(0)
```

#### 67. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L671) · [Before (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L671)

```diff
-         const Ms = this._scene.hB().getDeltaTime(),
+         const Cs = this._scene.zH().getDeltaTime(),
```

#### 68. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L686-L687` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L686-L687) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L686-L687)

```diff
-         const as = this._scene.hB().getDeltaTime(),
-           Ys = this._getEffectiveDeltaMs(as);
+         const os = this._scene.zH().getDeltaTime(),
+           Es = this._getEffectiveDeltaMs(os);
```

#### 69. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L698)

```diff
-   43764: (ss, Ms, qs) => {
+   43797: (ss, Cs, ts) => {
```

#### 70. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L700)

```diff
-       c: () => Ps
+       e: () => ks
```

#### 71. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L716-L717` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L716-L717) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L716-L717)

```diff
-         for (let as = 0; as < Ps.length; as++) {
-           const Ys = Ps[as];
+         for (let os = 0; os < ks.length; os++) {
+           const Es = ks[os];
```

#### 72. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L723-L725` → after: `L723-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L723-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L723-L725) · [Before (L723-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L723-L725)

```diff
-           as = this.inputMap;
-         for (let Ys = 0; Ys < as.length; Ys++) {
-           const bs = as[Ys];
+           os = this.inputMap;
+         for (let Es = 0; Es < os.length; Es++) {
+           const Ps = os[Es];
```

#### 73. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L763-L765` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L763-L765) · [Before (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L763-L765)

```diff
-         const as = this.inputMap;
-         for (let Ys = 0; Ys < as.length; Ys++) {
-           const bs = as[Ys];
+         const os = this.inputMap;
+         for (let Es = 0; Es < os.length; Es++) {
+           const Ps = os[Es];
```

#### 74. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L812)

```diff
-   43745: (ss, Ms, qs) => {
+   43779: (ss, Cs, ts) => {
```

#### 75. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L815)

```diff
-       e: () => Os
+       h: () => Hs
```

#### 76. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L817-L826` → after: `L817-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L817-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L817-L826) · [Before (L817-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L817-L826)

```diff
-     var Ps = qs(43529),
-       as = qs(43533),
-       Ys = qs(43751),
-       bs = qs(40067),
-       gs = qs(40076),
-       vs = qs(43757),
-       Fs = qs(43753),
-       zs = qs(43761),
-       Xs = qs(43764);
-     class ds extends zs.d {
+     var ks = ts(43585),
+       os = ts(43588),
+       Es = ts(43782),
+       Ps = ts(40170),
+       Os = ts(40179),
+       zs = ts(43789),
+       hs = ts(43787),
+       ps = ts(43792),
+       xs = ts(43797);
+     class Ds extends ps.b {
```

#### 77. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L828)

```diff
-         super(ss, Ms, qs), this.input = new Xs.c({
+         super(ss, Cs, ts), this.input = new xs.e({
```

#### 78. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L856-L857` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L856-L857) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L856-L857)

```diff
-     const os = bs.c.Zero(),
-       Bs = bs.f.Identity();
+     const qs = Ps.b.Zero(),
+       fs = Ps.d.Identity();
```

#### 79. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L860)

```diff
-         let Ms, qs, Fs, zs, Xs = Ys.b,
+         let Cs, ts, hs, ps, xs = Es.e,
```

#### 80. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L877` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L877) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L877)

```diff
-             super(ss, Ms, qs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new bs.l(0, 0, 0), this.cameraRotation = new bs.k(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, Ps.m)(this, Os, !1), this.rotation =  … [truncated]
+             super(ss, Cs, ts, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Ps.r(0, 0, 0), this.cameraRotation = new Ps.n(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, ks.k)(this, Hs, !1), this.rotation =  … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L881-L882` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L881-L882) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L881-L882)

```diff
-             const Ms = bs.i.uB[0],
-               qs = bs.i.uB[1];
+             const Cs = Ps.j.pH[0],
+               ts = Ps.j.pH[1];
```

#### 82. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L897)

```diff
-             return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.c … [truncated]
+             return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.c … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L900)

```diff
-             super._initCache(), this._cache.lockedTarget = new bs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new bs.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new bs.f(Number.MAX_VALUE, Number.MAX … [truncated]
+             super._initCache(), this._cache.lockedTarget = new Ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Ps.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Ps.d(Number.MAX_VALUE, Number.MAX … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L905)

```diff
-             Ms ? this._cache.lockedTarget ? this._cache.lockedTarget.uL(Ms) : this._cache.lockedTarget = Ms.clone() : this._cache.lockedTarget = null, this._cache.rotation.uL(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.uL(this.rotationQuaternion)
+             Cs ? this._cache.lockedTarget ? this._cache.lockedTarget.UW(Cs) : this._cache.lockedTarget = Cs.clone() : this._cache.lockedTarget = null, this._cache.rotation.UW(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.UW(this.rotationQuaternion)
```

#### 85. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L913)

```diff
-             const ss = this.hB();
+             const ss = this.zH();
```

#### 86. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L917)

```diff
-             this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += gs.c), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.kN().useRightHandedSystem ? bs.c.LookAtR … [truncated]
+             this.upVector.normalize(), this._initialFocalDistance = ss.subtract(this.position).length(), this.position.z === ss.z && (this.position.z += Os.d), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.JY().useRightHandedSystem ? Ps.b.LookAtR … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L919` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L919) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L919)

```diff
-             bs.f.FromRotationMatrixToRef(os, Ms), Ms.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
+             Ps.d.FromRotationMatrixToRef(qs, Cs), Cs.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 88. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L934-L935` → after: `L934-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L934-L935) · [Before (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L934-L935)

```diff
-             if (this.parent) return this.parent.getWorldMatrix().invertToRef(bs.i.Matrix[0]), bs.l.TransformNormalToRef(this.cameraDirection, bs.i.Matrix[0], bs.i.uB[0]), this._deferredPositionUpdate.addInPlace(bs.i.uB[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this … [truncated]
-             this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.uL(this._deferredPositionUpdate)
+             if (this.parent) return this.parent.getWorldMatrix().invertToRef(Ps.j.Matrix[0]), Ps.r.TransformNormalToRef(this.cameraDirection, Ps.j.Matrix[0], Ps.j.pH[0]), this._deferredPositionUpdate.addInPlace(Ps.j.pH[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this … [truncated]
+             this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.UW(this._deferredPositionUpdate)
```

#### 89. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L940)

```diff
-             ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.uL(ss.panDeltaCurrentFrame), this.cameraRot … [truncated]
+             ss.panAccumulatedPixels.addInPlace(this.cameraDirection), ss.rotationAccumulatedPixels.x += this.cameraRotation.x, ss.rotationAccumulatedPixels.y += this.cameraRotation.y, ss.computeCurrentFrameDeltas(), this.cameraDirection.UW(ss.panDeltaCurrentFrame), this.cameraRot … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L942)

```diff
-             !Ms && Math.abs(this.cameraDirection.x) < qs && Math.abs(this.cameraDirection.y) < qs && Math.abs(this.cameraDirection.z) < qs && (this.cameraDirection.lqs(0), ss.resetPanVelocity());
+             !Cs && Math.abs(this.cameraDirection.x) < ts && Math.abs(this.cameraDirection.y) < ts && Math.abs(this.cameraDirection.z) < ts && (this.cameraDirection.tks(0), ss.resetPanVelocity());
```

#### 91. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L944)

```diff
-               as = this._decideIfNeedsToMove(),
+               os = this._decideIfNeedsToMove(),
```

#### 92. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L946)

```diff
-             if (this._deferredUpdated = !1, this._deferredRotationUpdate.uL(this.rotation), this._deferredPositionUpdate.uL(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.uL(this.rotationQuaternion), as && this._updatePosition(), Ys) {
+             if (this._deferredUpdated = !1, this._deferredRotationUpdate.UW(this.rotation), this._deferredPositionUpdate.UW(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.UW(this.rotationQuaternion), os && this._updatePosition(), Es) {
```

#### 93. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L951-L952` → after: `L951-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L951-L952) · [Before (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L951-L952)

```diff
-               if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.uL(this._deferredRotationUpdate), this.rotationQuaternion) {
-                 this._deferredRotationUpdate.lengthSquared() && (bs.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 :  … [truncated]
+               if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.UW(this._deferredRotationUpdate), this.rotationQuaternion) {
+                 this._deferredRotationUpdate.lengthSquared() && (Ps.d.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 :  … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L955)

```diff
-             this.cameraDirection.lqs(0), this.cameraRotation.set(0, 0), super._checkInputs()
+             this.cameraDirection.tks(0), this.cameraRotation.set(0, 0), super._checkInputs()
```

#### 95. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L958)

```diff
-             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : bs.c.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Ps.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 96. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L961)

```diff
-             return bs.l.TransformNormalToRef(bs.l.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+             return Ps.r.TransformNormalToRef(Ps.r.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 97. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L964)

```diff
-             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
+             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
```

#### 98. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L967)

```diff
-             if (this.kN().useRightHandedSystem ? bs.c.LookAtRHToRef(ss, Ms, qs, this._viewMatrix) : bs.c.LookAtLHToRef(ss, Ms, qs, this._viewMatrix), this.parent) {
+             if (this.JY().useRightHandedSystem ? Ps.b.LookAtRHToRef(ss, Cs, ts, this._viewMatrix) : Ps.b.LookAtLHToRef(ss, Cs, ts, this._viewMatrix), this.parent) {
```

#### 99. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L973-L975` → after: `L973-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L973-L975) · [Before (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L973-L975)

```diff
-             if (this.cameraRigMode !== Ys.b.RIG_MODE_NONE) {
-               const qs = new ss(Ms, this.position.clone(), this.kN());
-               return qs.isRigCamera = !0, qs.rigParent = this, this.cameraRigMode === Ys.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new bs.f), qs._cameraRigParams = {}, qs.rotationQuaternion = new bs.f), qs.mode = this.mode, qs.orthoLeft = this.orthoL … [truncated]
+             if (this.cameraRigMode !== Es.e.RIG_MODE_NONE) {
+               const ts = new ss(Cs, this.position.clone(), this.JY());
+               return ts.isRigCamera = !0, ts.rigParent = this, this.cameraRigMode === Es.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Ps.d), ts._cameraRigParams = {}, ts.rotationQuaternion = new Ps.d), ts.mode = this.mode, ts.orthoLeft = this.orthoL … [truncated]
```

#### 100. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L983-L989` → after: `L983-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L983-L989) · [Before (L983-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L983-L989)

```diff
-               case Ys.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-               case Ys.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case Ys.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-                 const qs = this.cameraRigMode === Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                   Ps = this.cameraRigMode === Ys.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+               case Es.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+               case Es.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case Es.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+                 const ts = this.cameraRigMode === Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                   ks = this.cameraRigMode === Es.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
```

#### 101. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L993-L994` → after: `L993-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L993-L994) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L993-L994)

```diff
-               case Ys.b.RIG_MODE_VR:
-                 ss.rotationQuaternion && Ms.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.uL(this.rotationQuaternion), Ms.rotationQuaternion.uL(this.rotationQuaternion)) : (ss.rotation.uL(this.rotation), Ms.rotation.uL(this.rotation)), ss.position.uL(this … [truncated]
+               case Es.e.RIG_MODE_VR:
+                 ss.rotationQuaternion && Cs.rotationQuaternion && this.rotationQuaternion ? (ss.rotationQuaternion.UW(this.rotationQuaternion), Cs.rotationQuaternion.UW(this.rotationQuaternion)) : (ss.rotation.UW(this.rotation), Cs.rotation.UW(this.rotation)), ss.position.UW(this … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1001)

```diff
-             bs.c.TranslationToRef(-Ps.x, -Ps.y, -Ps.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(bs.c.RotationAxis(qs.upVector, Ms), ss._RigCamTransformMatrix), bs.c.TranslationToRef(Ps.x, Ps.y, Ps.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix … [truncated]
+             Ps.b.TranslationToRef(-ks.x, -ks.y, -ks.z, ss._TargetTransformMatrix), ss._TargetTransformMatrix.multiplyToRef(Ps.b.RotationAxis(ts.upVector, Cs), ss._RigCamTransformMatrix), Ps.b.TranslationToRef(ks.x, ks.y, ks.z, ss._TargetTransformMatrix), ss._RigCamTransformMatrix … [truncated]
```

#### 103. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1008)

```diff
-           Ms = [(0, as.M)()], qs = [(0, as.L)()], Fs = [(0, as.M)()], zs = [(0, as.A)("lockedTargetId")], (0, Ps.i)(null, null, Ms, {
+           Cs = [(0, os.C)()], ts = [(0, os.A)()], hs = [(0, os.C)()], ps = [(0, os.o)("lockedTargetId")], (0, ks.h)(null, null, Cs, {
```

#### 104. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1021)

```diff
-           }, Os, is), (0, Ps.i)(null, null, qs, {
+           }, Hs, Ts), (0, ks.h)(null, null, ts, {
```

#### 105. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1034)

```diff
-           }, Ds, ts), (0, Ps.i)(null, null, Fs, {
+           }, Ms, ws), (0, ks.h)(null, null, hs, {
```

#### 106. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1047)

```diff
-           }, Gs, Zs), (0, Ps.i)(null, null, zs, {
+           }, Xs, As), (0, ks.h)(null, null, ps, {
```

#### 107. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1066` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1066) · [Before (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1066)

```diff
-         })(), ss._RigCamTransformMatrix = new bs.c, ss._TargetTransformMatrix = new bs.c, ss._TargetFocalPoint = new bs.l, ss
+         })(), ss._RigCamTransformMatrix = new Ps.b, ss._TargetTransformMatrix = new Ps.b, ss._TargetFocalPoint = new Ps.r, ss
```

#### 108. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1071)

```diff
-       is || (is = !0, Fs.c.AddNodeConstructor("TargetCamera", ((ss, Ms) => () => new Os(ss, bs.l.Zero(), Ms))))
+       Ts || (Ts = !0, hs.e.AddNodeConstructor("TargetCamera", ((ss, Cs) => () => new Hs(ss, Ps.r.Zero(), Cs))))
```

#### 109. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1074` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1074) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1074)

```diff
-   43478: (ss, Ms, qs) => {
+   43541: (ss, Cs, ts) => {
```

#### 110. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1076)

```diff
-       c: () => Ys
+       b: () => Es
```

#### 111. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1078-L1079` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1078-L1079) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1078-L1079)

```diff
-     var Ps = qs(43425);
-     let as = !1;
+     var ks = ts(43484);
+     let os = !1;
```

#### 112. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1082)

```diff
-       as || (as = !0, Ps.d.prototype.getInputElement = function() {
+       os || (os = !0, ks.d.prototype.getInputElement = function() {
```

#### 113. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1099-L1101` → after: `L1099-L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1099-L1101) · [Before (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1099-L1101)

```diff
-   43571: (ss, Ms, qs) => {
-     var Ps = qs(43425),
-       as = qs(43580);
+   43626: (ss, Cs, ts) => {
+     var ks = ts(43484),
+       os = ts(43632);
```

#### 114. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1103-L1104` → after: `L1103-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1103-L1104) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1103-L1104)

```diff
-     Ys || (Ys = !0, (0, as.v)(), Ps.d.prototype._loadFileAsync = async function(ss, Ms, qs) {
-       return await new Promise(((Ps, as) => {
+     Es || (Es = !0, (0, os.u)(), ks.d.prototype._loadFileAsync = async function(ss, Cs, ts) {
+       return await new Promise(((ks, os) => {
```

#### 115. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1108` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1108) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1108)

```diff
-           as(Ms)
+           os(Cs)
```

#### 116. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1113-L1114` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1113-L1114) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1113-L1114)

```diff
-   43569: (ss, Ms, qs) => {
-     (0, qs(43487).e)()
+   43619: (ss, Cs, ts) => {
+     (0, ts(43543).b)()
```

#### 117. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1116)

```diff
-   43487: (ss, Ms, qs) => {
+   43543: (ss, Cs, ts) => {
```

#### 118. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1118` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1118) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1118)

```diff
-       e: () => Ys
+       b: () => Es
```

#### 119. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1120-L1121` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1120-L1121) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1120-L1121)

```diff
-     var Ps = qs(43425);
-     let as = !1;
+     var ks = ts(43484);
+     let os = !1;
```

#### 120. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1124` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1124) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1124)

```diff
-       as || (as = !0, Ps.d.prototype.getRenderPassNames = function() {
+       os || (os = !0, ks.d.prototype.getRenderPassNames = function() {
```

#### 121. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1137-L1139` → after: `L1137-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1137-L1139) · [Before (L1137-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1137-L1139)

```diff
-             if (Ps._releaseRenderPassId(ss), Ps.iH)
-               for (let Ms = 0; Ms < Ps.iH.length; ++Ms) {
-                 Ps.iH[Ms]._removeDrawWrapper(ss)
+             if (ks._releaseRenderPassId(ss), ks.sK)
+               for (let Cs = 0; Cs < ks.sK.length; ++Cs) {
+                 ks.sK[Cs]._removeDrawWrapper(ss)
```

#### 122. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1147-L1149` → after: `L1147-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1147-L1149) · [Before (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1147-L1149)

```diff
-   43613: (ss, Ms, qs) => {
-     var Ps = qs(43619),
-       as = qs(43425);
+   43666: (ss, Cs, ts) => {
+     var ks = ts(43671),
+       os = ts(43484);
```

#### 123. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1151)

```diff
-     Ys || (Ys = !0, as.d.GetCompatibleTextureLoader = Ps.e)
+     Es || (Es = !0, os.d.GetCompatibleTextureLoader = ks.c)
```

#### 124. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1153` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1153) · [Before (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1153)

```diff
-   43493: (ss, Ms, qs) => {
+   43546: (ss, Cs, ts) => {
```

#### 125. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1155` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1155) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1155)

```diff
-       c: () => Ys
+       b: () => Es
```

#### 126. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1157-L1158` → after: `L1157-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1157-L1158) · [Before (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1157-L1158)

```diff
-     var Ps = qs(43364);
-     let as = !1;
+     var ks = ts(43433);
+     let os = !1;
```

#### 127. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1161` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1161) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1161)

```diff
-       as || (as = !0, Ps.ThinEngine.prototype.setAlphaMode = function(ss) {
+       os || (os = !0, ks.ThinEngine.prototype.setAlphaMode = function(ss) {
```

#### 128. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1176-L1182` → after: `L1176-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1176-L1182) · [Before (L1176-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1176-L1182)

```diff
-   43505: (ss, Ms, qs) => {
-     var Ps = qs(43358),
-       as = qs(41789),
-       Ys = qs(43364),
-       bs = qs(43514),
-       gs = qs(43466);
-     class vs extends bs.b {
+   43558: (ss, Cs, ts) => {
+     var ks = ts(43417),
+       os = ts(41872),
+       Es = ts(43433),
+       Ps = ts(43566),
+       Os = ts(43531);
+     class zs extends Ps.c {
```

#### 129. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1188-L1189` → after: `L1188-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1188-L1189) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1188-L1189)

```diff
-           as = ss._hardwareTexture;
-         if (as && ss._autoMSAAManagement && this._MSAAFramebuffer) {
+           os = ss._hardwareTexture;
+         if (os && ss._autoMSAAManagement && this._MSAAFramebuffer) {
```

#### 130. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1191` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1191) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1191)

```diff
-           qs._bindUnboundFramebuffer(this._MSAAFramebuffer), Ps.framebufferRenderbuffer(Ps.FRAMEBUFFER, (0, gs.b)(ss.format) ? Ps.DEPTH_STENCIL_ATTACHMENT : Ps.DEPTH_ATTACHMENT, Ps.RENDERBUFFER, as.getMSAARenderBuffer()), qs._bindUnboundFramebuffer(Ms)
+           ts._bindUnboundFramebuffer(this._MSAAFramebuffer), ks.framebufferRenderbuffer(ks.FRAMEBUFFER, (0, Os.e)(ss.format) ? ks.DEPTH_STENCIL_ATTACHMENT : ks.DEPTH_ATTACHMENT, ks.RENDERBUFFER, os.getMSAARenderBuffer()), ts._bindUnboundFramebuffer(Cs)
```

#### 131. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1194-L1195` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1194-L1195) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1194-L1195)

```diff
-       constructor(ss, Ms, qs, Ps, as) {
-         super(ss, Ms, qs, Ps), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = as
+       constructor(ss, Cs, ts, ks, os) {
+         super(ss, Cs, ts, ks), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = os
```

#### 132. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1209)

```diff
-           as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
```

#### 133. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1217` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1217) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1217)

```diff
-         return super.createDepthStencilTexture(ss, Ms, qs, Ps, as, Ys)
+         return super.createDepthStencilTexture(ss, Cs, ts, ks, os, Es)
```

#### 134. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1224) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1224)

```diff
-           as = this._engine;
+           os = this._engine;
```

#### 135. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1227)

```diff
-         as._bindUnboundFramebuffer(Ps), Ms.framebufferRenderbuffer(Ms.FRAMEBUFFER, Ys, Ms.RENDERBUFFER, qs), as._bindUnboundFramebuffer(null)
+         os._bindUnboundFramebuffer(ks), Cs.framebufferRenderbuffer(Cs.FRAMEBUFFER, Es, Cs.RENDERBUFFER, ts), os._bindUnboundFramebuffer(null)
```

#### 136. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1233-L1234` → after: `L1233-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1233-L1234) · [Before (L1233-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1233-L1234)

```diff
-         const as = ss._hardwareTexture;
-         if (!as) return;
+         const os = ss._hardwareTexture;
+         if (!os) return;
```

#### 137. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1239)

```diff
-         if (bs._bindUnboundFramebuffer(Ys), bs.tO > 1) {
+         if (Ps._bindUnboundFramebuffer(Es), Ps.LH > 1) {
```

#### 138. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1241)

```diff
-           vs = Ys["COLOR_ATTACHMENT" + Ms], ss.is2DArray || ss.is3D ? (qs = qs ?? this.layerIndices?.[Ms] ?? 0, Ys.framebufferTextureLayer(Ys.FRAMEBUFFER, vs, as.underlyingResource, Ps, qs)) : ss.isCube ? (qs = qs ?? this.faceIndices?.[Ms] ?? 0, Ys.framebufferTexture2D(Ys.FRAMEBU … [truncated]
+           zs = Es["COLOR_ATTACHMENT" + Cs], ss.is2DArray || ss.is3D ? (ts = ts ?? this.layerIndices?.[Cs] ?? 0, Es.framebufferTextureLayer(Es.FRAMEBUFFER, zs, os.underlyingResource, ks, ts)) : ss.isCube ? (ts = ts ?? this.faceIndices?.[Cs] ?? 0, Es.framebufferTexture2D(Es.FRAMEBU … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1245-L1246` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1245-L1246) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1245-L1246)

```diff
-           const Ys = void 0 !== qs ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + qs : ss.TEXTURE_2D;
-           ss.framebufferTexture2D(ss.FRAMEBUFFER, vs, Ys, as.underlyingResource, Ps)
+           const Es = void 0 !== ts ? ss.TEXTURE_CUBE_MAP_POSITIVE_X + ts : ss.TEXTURE_2D;
+           ss.framebufferTexture2D(ss.FRAMEBUFFER, zs, Es, os.underlyingResource, ks)
```

#### 140. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1250) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1250)

```diff
-           bs._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, vs, ss.RENDERBUFFER, as.getMSAARenderBuffer())
+           Ps._bindUnboundFramebuffer(this._MSAAFramebuffer), ss.framebufferRenderbuffer(ss.FRAMEBUFFER, zs, ss.RENDERBUFFER, os.getMSAARenderBuffer())
```

#### 141. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1292)

```diff
-       let Ps, as, Ys = !0,
+       let ks, os, Es = !0,
```

#### 142. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1296)

```diff
-       void 0 !== Ms && "object" === typeof Ms && (Ys = Ms.generateDepthBuffer ?? !0, bs = !!Ms.generateStencilBuffer, gs = !!Ms.noColorAttachment, Ps = Ms.colorAttachment, vs = Ms.samples ?? 1, as = Ms.label);
+       void 0 !== Cs && "object" === typeof Cs && (Es = Cs.generateDepthBuffer ?? !0, Ps = !!Cs.generateStencilBuffer, Os = !!Cs.noColorAttachment, ks = Cs.colorAttachment, zs = Cs.samples ?? 1, os = Cs.label);
```

#### 143. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1303` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1303) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1303)

```diff
-       if (this._bindUnboundFramebuffer(Bs), qs._depthStencilBuffer = this._setupFramebufferDepthAttachments(bs, Ys, zs, Xs), !Fs || Fs.is2DArray || Fs.is3D || os.framebufferTexture2D(os.FRAMEBUFFER, os.COLOR_ATTACHMENT0, os.TEXTURE_2D, Fs._hardwareTexture.underlyingResource, 0),  … [truncated]
+       if (this._bindUnboundFramebuffer(fs), ts._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ps, Es, ps, xs), !hs || hs.is2DArray || hs.is3D || qs.framebufferTexture2D(qs.FRAMEBUFFER, qs.COLOR_ATTACHMENT0, qs.TEXTURE_2D, hs._hardwareTexture.underlyingResource, 0),  … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1317) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1317)

```diff
-       if (zs.label = Ms.label, !this._caps.depthTextureExtension) return as.e.Error("Depth texture is not supported by your browser or hardware."), zs;
+       if (ps.label = Cs.label, !this._caps.depthTextureExtension) return os.e.Error("Depth texture is not supported by your browser or hardware."), ps;
```

#### 145. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1325)

```diff
-         if (15 !== Xs.depthTextureFormat && 16 !== Xs.depthTextureFormat && 17 !== Xs.depthTextureFormat && 13 !== Xs.depthTextureFormat && 14 !== Xs.depthTextureFormat && 18 !== Xs.depthTextureFormat) return as.e.Error(`Depth texture ${Xs.depthTextureFormat} format is not suppor … [truncated]
+         if (15 !== xs.depthTextureFormat && 16 !== xs.depthTextureFormat && 17 !== xs.depthTextureFormat && 13 !== xs.depthTextureFormat && 14 !== xs.depthTextureFormat && 18 !== xs.depthTextureFormat) return os.e.Error(`Depth texture ${xs.depthTextureFormat} format is not suppor … [truncated]
```

#### 146. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1328` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1328) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1328)

```diff
-       const ds = (0, gs.b)(zs.format),
+       const Ds = (0, Os.e)(ps.format),
```

#### 147. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1334` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1334) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1334)

```diff
-       if (this.tO < 2 || !ss) return 1;
+       if (this.LH < 2 || !ss) return 1;
```

#### 148. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1340-L1342` → after: `L1340-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1340-L1342) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1340-L1342)

```diff
-         const as = qs.createFramebuffer();
-         if (!as) throw new Error("Unable to create multi sampled framebuffer");
-         ss._MSAAFramebuffer = as, this._bindUnboundFramebuffer(ss._MSAAFramebuffer);
+         const os = ts.createFramebuffer();
+         if (!os) throw new Error("Unable to create multi sampled framebuffer");
+         ss._MSAAFramebuffer = os, this._bindUnboundFramebuffer(ss._MSAAFramebuffer);
```

#### 149. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1348-L1349` → after: `L1348-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1348-L1349) · [Before (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1348-L1349)

```diff
-       const as = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
-       return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Ms, as), this._bindUnboundFramebuffer(null), Ms
+       const os = ss._depthStencilTexture ? ss._depthStencilTexture.format : void 0;
+       return ss._depthStencilBuffer = this._setupFramebufferDepthAttachments(ss._generateStencilBuffer, ss._generateDepthBuffer, ss.width, ss.height, Cs, os), this._bindUnboundFramebuffer(null), Cs
```

#### 150. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1351) · [Before (L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1351)

```diff
-       let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+       let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
```

#### 151. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1356` → after: `L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1356) · [Before (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1356)

```diff
-       ss.baseWidth = Ys, ss.baseHeight = bs, ss.width = Ys, ss.height = bs, ss.is2DArray = gs > 0, ss.depth = gs || vs, ss.isReady = !0, ss.samples = as, ss.generateMipMaps = !1, ss.samplingMode = qs ? 2 : 1, ss.type = 0, ss._comparisonFunction = Ps;
+       ss.baseWidth = Es, ss.baseHeight = Ps, ss.width = Es, ss.height = Ps, ss.is2DArray = Os > 0, ss.depth = Os || zs, ss.isReady = !0, ss.samples = os, ss.generateMipMaps = !1, ss.samplingMode = ts ? 2 : 1, ss.type = 0, ss._comparisonFunction = ks;
```

#### 152. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1360` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1360) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1360)

```diff
-       Fs.texParameteri(zs, Fs.TEXTURE_MAG_FILTER, Xs.mag), Fs.texParameteri(zs, Fs.TEXTURE_MIN_FILTER, Xs.min), Fs.texParameteri(zs, Fs.TEXTURE_WRAP_S, Fs.CLAMP_TO_EDGE), Fs.texParameteri(zs, Fs.TEXTURE_WRAP_T, Fs.CLAMP_TO_EDGE), this.tO > 1 && (0 === Ps ? (Fs.texParameteri(zs, F … [truncated]
+       hs.texParameteri(ps, hs.TEXTURE_MAG_FILTER, xs.mag), hs.texParameteri(ps, hs.TEXTURE_MIN_FILTER, xs.min), hs.texParameteri(ps, hs.TEXTURE_WRAP_S, hs.CLAMP_TO_EDGE), hs.texParameteri(ps, hs.TEXTURE_WRAP_T, hs.CLAMP_TO_EDGE), this.LH > 1 && (0 === ks ? (hs.texParameteri(ps, h … [truncated]
```

#### 153. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1363)

```diff
-   43349: (ss, Ms, qs) => {
+   43406: (ss, Cs, ts) => {
```

#### 154. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1365` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1365) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1365)

```diff
-       b: () => Ps.e
+       d: () => ks.d
```

#### 155. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1367-L1369` → after: `L1367-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1367-L1369) · [Before (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1367-L1369)

```diff
-     var Ps = qs(43354);
-     (0, qs(43493).c)();
-     var as = qs(43364);
+     var ks = ts(43408);
+     (0, ts(43546).b)();
+     var os = ts(43433);
```

#### 156. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1378` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1378) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1378)

```diff
-       as.ThinEngine.prototype.getAlphaToCoverage = function() {
+       os.ThinEngine.prototype.getAlphaToCoverage = function() {
```

#### 157. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1380` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1380) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1380)

```diff
-       }, as.ThinEngine.prototype.setAlphaToCoverage = function(qs) {
+       }, os.ThinEngine.prototype.setAlphaToCoverage = function(ts) {
```

#### 158. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1382)

```diff
-       }, Object.defineProperty(as.ThinEngine.prototype, "currentSampleCount", {
+       }, Object.defineProperty(os.ThinEngine.prototype, "currentSampleCount", {
```

#### 159. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1390-L1392` → after: `L1390-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1390-L1392) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1390-L1392)

```diff
-     var bs = qs(43358),
-       gs = qs(41789),
-       vs = qs(43453);
+     var Ps = ts(43417),
+       Os = ts(41872),
+       zs = ts(43524);
```

#### 160. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1396-L1397` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1396-L1397) · [Before (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1396-L1397)

```diff
-         let as, Ys = 1;
-         1 === Ps ? as = new Float32Array(Ms * qs * 4) : 2 === Ps ? (as = new Uint16Array(Ms * qs * 4), Ys = 15360) : as = 7 === Ps ? new Uint32Array(Ms * qs * 4) : new Uint8Array(Ms * qs * 4);
+         let os, Es = 1;
+         1 === ks ? os = new Float32Array(Cs * ts * 4) : 2 === ks ? (os = new Uint16Array(Cs * ts * 4), Es = 15360) : os = 7 === ks ? new Uint32Array(Cs * ts * 4) : new Uint8Array(Cs * ts * 4);
```

#### 161. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1402` → after: `L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1402) · [Before (L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1402)

```diff
-             as[gs + 0] = ss[qs + 0], as[gs + 1] = ss[qs + 1], as[gs + 2] = ss[qs + 2], as[gs + 3] = Ys
+             os[Os + 0] = ss[ts + 0], os[Os + 1] = ss[ts + 1], os[Os + 2] = ss[ts + 2], os[Os + 3] = Es
```

#### 162. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1404` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1404) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1404)

```diff
-         return as
+         return os
```

#### 163. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1408) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1408)

```diff
-         return function(Ms, qs, Ps, as, Ys, gs, vs, Fs) {
+         return function(Cs, ts, ks, os, Es, Os, zs, hs) {
```

#### 164. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1414` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1414) · [Before (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1414)

```diff
-           Bs.baseWidth = qs, Bs.baseHeight = Ps, Bs.baseDepth = as, Bs.width = qs, Bs.height = Ps, Bs.depth = as, Bs.format = Ys, Bs.type = Xs, Bs.generateMipMaps = gs, Bs.samplingMode = Fs, ss ? Bs.is3D = !0 : Bs.is2DArray = !0, this._doNotHandleContextLost || (Bs._bufferView =  … [truncated]
+           fs.baseWidth = ts, fs.baseHeight = ks, fs.baseDepth = os, fs.width = ts, fs.height = ks, fs.depth = os, fs.format = Es, fs.type = xs, fs.generateMipMaps = Os, fs.samplingMode = hs, ss ? fs.is3D = !0 : fs.is2DArray = !0, this._doNotHandleContextLost || (fs._bufferView =  … [truncated]
```

#### 165. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1421` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1421) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1421)

```diff
-         return function(Ms, qs, Ps, as) {
+         return function(Cs, ts, ks, os) {
```

#### 166. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1428` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1428) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1428)

```diff
-           this._bindTextureDirectly(gs, Ms, !0), this._unpackFlipY(void 0 === as || !!as), this._doNotHandleContextLost || (Ms._bufferView = qs, Ms.format = Ps, Ms.invertY = as, Ms._compression = Ys), Ms.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Ys && … [truncated]
+           this._bindTextureDirectly(Os, Cs, !0), this._unpackFlipY(void 0 === os || !!os), this._doNotHandleContextLost || (Cs._bufferView = ts, Cs.format = ks, Cs.invertY = os, Cs._compression = Es), Cs.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Es && … [truncated]
```

#### 167. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1431-L1432` → after: `L1431-L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1431-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1431-L1432) · [Before (L1431-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1431-L1432)

```diff
-       Fs || (Fs = !0, as.ThinEngine.prototype.updateRawTexture = function(ss, Ms, qs, Ps) {
-         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+       hs || (hs = !0, os.ThinEngine.prototype.updateRawTexture = function(ss, Cs, ts, ks) {
+         let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
```

#### 168. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1439-L1440` → after: `L1439-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1439-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1439-L1440) · [Before (L1439-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1439-L1440)

```diff
-         this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === Ps || !!Ps), this._doNotHandleContextLost || (ss._bufferView = Ms, ss.format = qs, ss.type = Ys, ss.invertY = Ps, ss._compression = as), ss.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
-       }, as.ThinEngine.prototype.createRawTexture = function(ss, Ms, qs, Ps, as, Ys, gs) {
+         this._bindTextureDirectly(this._gl.TEXTURE_2D, ss, !0), this._unpackFlipY(void 0 === ks || !!ks), this._doNotHandleContextLost || (ss._bufferView = Cs, ss.format = ts, ss.type = Es, ss.invertY = ks, ss._compression = os), ss.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
+       }, os.ThinEngine.prototype.createRawTexture = function(ss, Cs, ts, ks, os, Es, Os) {
```

#### 169. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1445-L1448` → after: `L1445-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1445-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1445-L1448) · [Before (L1445-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1445-L1448)

```diff
-         Xs.baseWidth = Ms, Xs.baseHeight = qs, Xs.width = Ms, Xs.height = qs, Xs.format = Ps, Xs.generateMipMaps = as, Xs.samplingMode = gs, Xs.invertY = Ys, Xs._compression = vs, Xs.type = Fs, Xs._useSRGBBuffer = this._getUseSRGBBuffer(zs, !as), this._doNotHandleContextLost || ( … [truncated]
-         const ds = this._getSamplingParameters(gs, as);
-         return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, ds.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, ds.min), as && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, nu … [truncated]
-       }, as.ThinEngine.prototype.createRawCubeTexture = function(ss, Ms, qs, Ps, as, Ys, Fs) {
+         xs.baseWidth = Cs, xs.baseHeight = ts, xs.width = Cs, xs.height = ts, xs.format = ks, xs.generateMipMaps = os, xs.samplingMode = Os, xs.invertY = Es, xs._compression = zs, xs.type = hs, xs._useSRGBBuffer = this._getUseSRGBBuffer(ps, !os), this._doNotHandleContextLost || ( … [truncated]
+         const Ds = this._getSamplingParameters(Os, os);
+         return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, Ds.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, Ds.min), os && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, nu … [truncated]
+       }, os.ThinEngine.prototype.createRawCubeTexture = function(ss, Cs, ts, ks, os, Es, hs) {
```

#### 170. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1455` → after: `L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1455) · [Before (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1455)

```diff
-         Bs === Xs.RGB && (Bs = Xs.RGBA), os !== Xs.FLOAT || this._caps.textureFloatLinearFiltering ? os !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? os !== Xs.FLOAT || this._caps.textureFloatRender ? os !== Xs.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
+         fs === xs.RGB && (fs = xs.RGBA), qs !== xs.FLOAT || this._caps.textureFloatLinearFiltering ? qs !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? qs !== xs.FLOAT || this._caps.textureFloatRender ? qs !== xs.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
```

#### 171. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1459` → after: `L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1459) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1459)

```diff
-         if (!this.needPOTTextures || (0, vs.f)(ds.width) && (0, vs.f)(ds.height) || (as = !1), ss) this.updateRawCubeTexture(ds, ss, qs, Ps, Ys, zs);
+         if (!this.needPOTTextures || (0, zs.h)(Ds.width) && (0, zs.h)(Ds.height) || (os = !1), ss) this.updateRawCubeTexture(Ds, ss, ts, ks, Es, ps);
```

#### 172. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1467-L1470` → after: `L1467-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1467-L1470) · [Before (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1467-L1470)

```diff
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ds, !0), ss && as && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
-         const Ds = this._getSamplingParameters(Fs, as);
-         return Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_MAG_FILTER, Ds.mag), Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_MIN_FILTER, Ds.min), Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_WRAP_S, Xs.CLAMP_TO_EDGE), Xs.texParameteri(Xs.TEXTURE_CUBE_MAP, Xs.TEXTURE_ … [truncated]
-       }, as.ThinEngine.prototype.updateRawCubeTexture = function(Ms, qs, Ps, as, Ys) {
+         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, Ds, !0), ss && os && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
+         const Ms = this._getSamplingParameters(hs, os);
+         return xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_MAG_FILTER, Ms.mag), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_MIN_FILTER, Ms.min), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_WRAP_S, xs.CLAMP_TO_EDGE), xs.texParameteri(xs.TEXTURE_CUBE_MAP, xs.TEXTURE_ … [truncated]
+       }, os.ThinEngine.prototype.updateRawCubeTexture = function(Cs, ts, ks, os, Es) {
```

#### 173. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1473` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1473) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1473)

```diff
-         Ms._bufferViewArray = qs, Ms.format = Ps, Ms.type = as, Ms.invertY = Ys, Ms._compression = bs;
+         Cs._bufferViewArray = ts, Cs.format = ks, Cs.type = os, Cs.invertY = Es, Cs._compression = Ps;
```

#### 174. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1475` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1475) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1475)

```diff
-           zs = this._getWebGLTextureType(as);
+           ps = this._getWebGLTextureType(os);
```

#### 175. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1477) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1477)

```diff
-         const ds = this._getRGBABufferInternalSizedFormat(as);
+         const Ds = this._getRGBABufferInternalSizedFormat(os);
```

#### 176. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1482-L1484` → after: `L1482-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1482-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1482-L1484) · [Before (L1482-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1482-L1484)

```diff
-           bs ? Fs.compressedTexImage2D(Fs.TEXTURE_CUBE_MAP_POSITIVE_X + vs, gs, this.getCaps().s3tc[bs], Ms.width, Ms.height, 0, Ps) : (os && (Ps = ss(Ps, Ms.width, Ms.height, as)), Fs.texImage2D(Fs.TEXTURE_CUBE_MAP_POSITIVE_X + vs, gs, ds, Ms.width, Ms.height, 0, Xs, zs, Ps))
-         }(!this.needPOTTextures || (0, vs.f)(Ms.width) && (0, vs.f)(Ms.height)) && Ms.generateMipMaps && 0 === gs && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Ms.isReady = !0
-       }, as.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Ms, qs, Ps, as, Ys, bs, gs, vs) {
+           Ps ? hs.compressedTexImage2D(hs.TEXTURE_CUBE_MAP_POSITIVE_X + zs, Os, this.getCaps().s3tc[Ps], Cs.width, Cs.height, 0, ks) : (qs && (ks = ss(ks, Cs.width, Cs.height, os)), hs.texImage2D(hs.TEXTURE_CUBE_MAP_POSITIVE_X + zs, Os, Ds, Cs.width, Cs.height, 0, xs, ps, ks))
+         }(!this.needPOTTextures || (0, zs.h)(Cs.width) && (0, zs.h)(Cs.height)) && Cs.generateMipMaps && 0 === Os && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Cs.isReady = !0
+       }, os.ThinEngine.prototype.createRawCubeTextureFromUrl = function(Cs, ts, ks, os, Es, Ps, Os, zs) {
```

#### 177. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1490) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1490)

```diff
-           Bs = this.createRawCubeTexture(null, Ps, as, Ys, !bs, ds, Xs, null);
+           fs = this.createRawCubeTexture(null, ks, os, Es, !Ps, Ds, xs, null);
```

#### 178. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1499) · [Before (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1499)

```diff
-             const bs = Ps instanceof Promise ? await Ps : Ps,
+             const Ps = ks instanceof Promise ? await ks : ks,
```

#### 179. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1503` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1503) · [Before (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1503)

```diff
-               let qs = this._getInternalFormat(as);
+               let ts = this._getInternalFormat(os);
```

#### 180. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1508-L1509` → after: `L1508-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1508-L1509) · [Before (L1508-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1508-L1509)

```diff
-               for (let as = 0; as < Fs.length; as++) {
-                 const bs = zs >> as;
+               for (let os = 0; os < hs.length; os++) {
+                 const Ps = ps >> os;
```

#### 181. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1511-L1512)

```diff
-                   let zs = Fs[as][vs];
-                   gs && (zs = ss(zs, bs, bs, Ys)), os.texImage2D(vs, as, Ps, bs, bs, 0, qs, Ms, zs)
+                   let ps = hs[os][zs];
+                   Os && (ps = ss(ps, Ps, Ps, Es)), qs.texImage2D(zs, os, ks, Ps, Ps, 0, ts, Cs, ps)
```

#### 182. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1516)

```diff
-             } else this.updateRawCubeTexture(Bs, bs, as, Ys, ds);
+             } else this.updateRawCubeTexture(fs, Ps, os, Es, Ds);
```

#### 183. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1524` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1524) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1524)

```diff
-       }, as.ThinEngine.prototype.createRawTexture2DArray = Ms(!1), as.ThinEngine.prototype.createRawTexture3D = Ms(!0), as.ThinEngine.prototype.updateRawTexture2DArray = qs(!1), as.ThinEngine.prototype.updateRawTexture3D = qs(!0))
+       }, os.ThinEngine.prototype.createRawTexture2DArray = Cs(!1), os.ThinEngine.prototype.createRawTexture3D = Cs(!0), os.ThinEngine.prototype.updateRawTexture2DArray = ts(!1), os.ThinEngine.prototype.updateRawTexture3D = ts(!0))
```

#### 184. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1526) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1526)

```diff
-     var zs = qs(43404);
+     var ps = ts(43463);
```

#### 185. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1528` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1528) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1528)

```diff
-     Xs || (Xs = !0, as.ThinEngine.prototype._readTexturePixelsSync = function(ss, Ms, qs) {
+     xs || (xs = !0, os.ThinEngine.prototype._readTexturePixelsSync = function(ss, Cs, ts) {
```

#### 186. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1530` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1530) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1530)

```diff
-         as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
```

#### 187. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1543` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1543) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1543)

```diff
-       Xs.bindFramebuffer(Xs.FRAMEBUFFER, this._dummyFramebuffer), Ps > -1 && (ss.is2DArray || ss.is3D) ? Xs.framebufferTextureLayer(Xs.FRAMEBUFFER, Xs.COLOR_ATTACHMENT0, ss._hardwareTexture?.underlyingResource, as, Ps) : Ps > -1 ? Xs.framebufferTexture2D(Xs.FRAMEBUFFER, Xs.COLOR_ … [truncated]
+       xs.bindFramebuffer(xs.FRAMEBUFFER, this._dummyFramebuffer), ks > -1 && (ss.is2DArray || ss.is3D) ? xs.framebufferTextureLayer(xs.FRAMEBUFFER, xs.COLOR_ATTACHMENT0, ss._hardwareTexture?.underlyingResource, os, ks) : ks > -1 ? xs.framebufferTexture2D(xs.FRAMEBUFFER, xs.COLOR_ … [truncated]
```

#### 188. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1545-L1546` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1545-L1546) · [Before (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1545-L1546)

```diff
-       return gs ? Ys || (Ys = (0, zs.l)(ss.type, 4 * Ms * qs)) : ds === Xs.UNSIGNED_BYTE ? (Ys || (Ys = new Uint8Array(4 * Ms * qs)), ds = Xs.UNSIGNED_BYTE) : (Ys || (Ys = new Float32Array(4 * Ms * qs)), ds = Xs.FLOAT), bs && this.flushFramebuffer(), Xs.readPixels(vs, Fs, Ms, qs, … [truncated]
-     }, as.ThinEngine.prototype._readTexturePixels = function(ss, Ms, qs) {
+       return Os ? Es || (Es = (0, ps.m)(ss.type, 4 * Cs * ts)) : Ds === xs.UNSIGNED_BYTE ? (Es || (Es = new Uint8Array(4 * Cs * ts)), Ds = xs.UNSIGNED_BYTE) : (Es || (Es = new Float32Array(4 * Cs * ts)), Ds = xs.FLOAT), Ps && this.flushFramebuffer(), xs.readPixels(zs, hs, Cs, ts, … [truncated]
+     }, os.ThinEngine.prototype._readTexturePixels = function(ss, Cs, ts) {
```

#### 189. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1548` → after: `L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1548) · [Before (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1548)

```diff
-         as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
```

#### 190. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1554-L1555` → after: `L1554-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1554-L1555) · [Before (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1554-L1555)

```diff
-       return Promise.resolve(this._readTexturePixelsSync(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs))
-     }), (0, qs(43502).e)();
+       return Promise.resolve(this._readTexturePixelsSync(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs))
+     }), (0, ts(43550).e)();
```

#### 191. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1557` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1557) · [Before (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1557)

```diff
-     ds || (ds = !0, as.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, Ms) {
+     Ds || (Ds = !0, os.ThinEngine.prototype._createDepthStencilCubeTexture = function(ss, Cs) {
```

#### 192. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1559) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1559)

```diff
-       if (qs.isCube = !0, 1 === this.tO) return gs.e.Error("Depth cube texture is not supported by WebGL 1."), qs;
+       if (ts.isCube = !0, 1 === this.LH) return Os.e.Error("Depth cube texture is not supported by WebGL 1."), ts;
```

#### 193. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1566-L1570` → after: `L1566-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1566-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1566-L1570) · [Before (L1566-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1566-L1570)

```diff
-         as = this._gl;
-       this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, qs, !0), this._setupDepthStencilTexture(qs, ss, Ps.bilinearFiltering, Ps.comparisonFunction);
-       for (let Ys = 0; Ys < 6; Ys++) Ps.generateStencil ? as.texImage2D(as.TEXTURE_CUBE_MAP_POSITIVE_X + Ys, 0, as.DEPTH24_STENCIL8, ss, ss, 0, as.DEPTH_STENCIL, as.UNSIGNED_INT_24_8, null) : as.texImage2D(as.TEXTURE_CUBE_MAP_POSITIVE_X + Ys, 0, as.DEPTH_COMPONENT24, ss, ss, 0, a … [truncated]
-       return this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(qs), qs
-     }, as.ThinEngine.prototype._setCubeMapTextureParams = function(ss, Ms, qs) {
+         os = this._gl;
+       this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, ts, !0), this._setupDepthStencilTexture(ts, ss, ks.bilinearFiltering, ks.comparisonFunction);
+       for (let Es = 0; Es < 6; Es++) ks.generateStencil ? os.texImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + Es, 0, os.DEPTH24_STENCIL8, ss, ss, 0, os.DEPTH_STENCIL, os.UNSIGNED_INT_24_8, null) : os.texImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + Es, 0, os.DEPTH_COMPONENT24, ss, ss, 0, o … [truncated]
+       return this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, null), this._internalTexturesCache.push(ts), ts
+     }, os.ThinEngine.prototype._setCubeMapTextureParams = function(ss, Cs, ts) {
```

#### 194. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1573-L1574` → after: `L1573-L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1573-L1574) · [Before (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1573-L1574)

```diff
-     }, as.ThinEngine.prototype.createCubeTexture = function(ss, Ms, qs, Ps) {
-       let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+     }, os.ThinEngine.prototype.createCubeTexture = function(ss, Cs, ts, ks) {
+       let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
```

#### 195. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1585` → after: `L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1585) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1585)

```diff
-       return this.createCubeTextureBase(ss, Ms, qs, !!Ps, as, Ys, bs, Fs, zs, Xs, ds, os, (ss => this._bindTextureDirectly(is.TEXTURE_CUBE_MAP, ss, !0)), ((ss, Ms) => {
+       return this.createCubeTextureBase(ss, Cs, ts, !!ks, os, Es, Ps, hs, ps, xs, Ds, qs, (ss => this._bindTextureDirectly(Ts.TEXTURE_CUBE_MAP, ss, !0)), ((ss, Cs) => {
```

#### 196. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1592` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1592) · [Before (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1592)

```diff
-         ss._useSRGBBuffer && 1 === this.tO && (Xs = zs);
+         ss._useSRGBBuffer && 1 === this.LH && (xs = ps);
```

#### 197. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1598` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1598) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1598)

```diff
-         Ps || is.generateMipmap(is.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ss, !Ps), ss.width = qs, ss.height = Ys, ss.isReady = !0, bs && (ss.format = bs), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear(), as && as()
+         ks || Ts.generateMipmap(Ts.TEXTURE_CUBE_MAP), this._setCubeMapTextureParams(ss, !ks), ss.width = ts, ss.height = Es, ss.isReady = !0, Ps && (ss.format = Ps), ss.onLoadedObservable.notifyObservers(ss), ss.onLoadedObservable.clear(), os && os()
```

#### 198. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1600` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1600) · [Before (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1600)

```diff
-     }, as.ThinEngine.prototype.generateMipMapsForCubemap = function(ss) {
+     }, os.ThinEngine.prototype.generateMipMapsForCubemap = function(ss) {
```

#### 199. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1607)

```diff
-     qs(43505);
+     ts(43558);
```

#### 200. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1609) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1609)

```diff
-     os || (os = !0, as.ThinEngine.prototype.setDepthStencilTexture = function(ss, Ms, qs, Ps) {
+     qs || (qs = !0, os.ThinEngine.prototype.setDepthStencilTexture = function(ss, Cs, ts, ks) {
```

#### 201. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1613` → after: `L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1613) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1613)

```diff
-     Bs || (Bs = !0, as.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, Ms) {
+     fs || (fs = !0, os.ThinEngine.prototype.createRenderTargetCubeTexture = function(ss, Cs) {
```

#### 202. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1625` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1625) · [Before (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1625)

```diff
-       const as = this._gl,
+       const os = this._gl,
```

#### 203. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1627)

```diff
-       this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, Ys, !0);
+       this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, Es, !0);
```

#### 204. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1629-L1632` → after: `L1629-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1629-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1629-L1632) · [Before (L1629-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1629-L1632)

```diff
-       1 !== Ps.type || this._caps.textureFloat || (Ps.type = 0, gs.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), as.texParameteri(as.TEXTURE_CUBE_MAP, as.TEXTURE_MAG_FILTER, vs.mag), as.texParameteri(as.TEXTURE_CUBE_MAP … [truncated]
-       for (let bs = 0; bs < 6; bs++) as.texImage2D(as.TEXTURE_CUBE_MAP_POSITIVE_X + bs, 0, this._getRGBABufferInternalSizedFormat(Ps.type, Ps.format), ss, ss, 0, this._getInternalFormat(Ps.format), this._getWebGLTextureType(Ps.type), null);
-       const Fs = as.createFramebuffer();
-       return this._bindUnboundFramebuffer(Fs), qs._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ps.generateStencilBuffer, Ps.generateDepthBuffer, ss, ss), Ps.generateMipMaps && as.generateMipmap(as.TEXTURE_CUBE_MAP), this._bindTextureDirectly(as.TEXTURE_CUBE_MAP, n … [truncated]
+       1 !== ks.type || this._caps.textureFloat || (ks.type = 0, Os.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), os.texParameteri(os.TEXTURE_CUBE_MAP, os.TEXTURE_MAG_FILTER, zs.mag), os.texParameteri(os.TEXTURE_CUBE_MAP … [truncated]
+       for (let Ps = 0; Ps < 6; Ps++) os.texImage2D(os.TEXTURE_CUBE_MAP_POSITIVE_X + Ps, 0, this._getRGBABufferInternalSizedFormat(ks.type, ks.format), ss, ss, 0, this._getInternalFormat(ks.format), this._getWebGLTextureType(ks.type), null);
+       const hs = os.createFramebuffer();
+       return this._bindUnboundFramebuffer(hs), ts._depthStencilBuffer = this._setupFramebufferDepthAttachments(ks.generateStencilBuffer, ks.generateDepthBuffer, ss, ss), ks.generateMipMaps && os.generateMipmap(os.TEXTURE_CUBE_MAP), this._bindTextureDirectly(os.TEXTURE_CUBE_MAP, n … [truncated]
```

#### 205. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1634-L1635)

```diff
-     var Os = qs(43523),
-       is = qs(43527);
+     var Hs = ts(43572),
+       Ts = ts(43579);
```

#### 206. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1637)

```diff
-     Ds || (Ds = !0, as.ThinEngine.prototype.createPrefilteredCubeTexture = function(ss, Ms, Ps, as) {
+     Ms || (Ms = !0, os.ThinEngine.prototype.createPrefilteredCubeTexture = function(ss, Cs, ks, os) {
```

#### 207. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1647) · [Before (L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1647)

```diff
-         if (Xs ? ss.info.sphericalPolynomial && (vs._sphericalPolynomial = ss.info.sphericalPolynomial) : vs._sphericalPolynomial = vs._sphericalPolynomial ?? new Os.g, vs._source = 9, this.getCaps().textureLOD) return void(Ys && Ys(vs));
+         if (xs ? ss.info.sphericalPolynomial && (zs._sphericalPolynomial = ss.info.sphericalPolynomial) : zs._sphericalPolynomial = zs._sphericalPolynomial ?? new Hs.e, zs._source = 9, this.getCaps().textureLOD) return void(Es && Es(zs));
```

#### 208. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1653` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1653) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1653)

```diff
-         } = await qs.e(658).then((() => qs(56671))), os = [];
+         } = await ts.e(658).then((() => ts(56649))), qs = [];
```

#### 209. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1656-L1657` → after: `L1656-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1656-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1656-L1657) · [Before (L1656-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1656-L1657)

```diff
-             Xs = as,
-             Bs = Math.log2(zs) * Ps + as,
+             xs = os,
+             fs = Math.log2(ps) * ks + os,
```

#### 210. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1667` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1667) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1667)

```diff
-           const Gs = new is.d(Ms);
+           const Xs = new Ts.c(Cs);
```

#### 211. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1671` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1671) · [Before (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1671)

```diff
-       }), vs, Fs, zs, Xs, Ps, as, null, void 0, !1, ds)
+       }), zs, hs, ps, xs, ks, os, null, void 0, !1, Ds)
```

#### 212. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1673` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1673) · [Before (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1673)

```diff
-     var ts = qs(43443);
+     var ws = ts(43511);
```

#### 213. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1675` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1675) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1675)

```diff
-     Gs || (Gs = !0, as.ThinEngine.prototype.createUniformBuffer = function(ss, Ms) {
+     Xs || (Xs = !0, os.ThinEngine.prototype.createUniformBuffer = function(ss, Cs) {
```

#### 214. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1678` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1678) · [Before (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1678)

```diff
-       const Ps = new ts.d(qs);
+       const ks = new ws.b(ts);
```

#### 215. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1680) · [Before (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1680)

```diff
-     }, as.ThinEngine.prototype.createDynamicUniformBuffer = function(ss, Ms) {
+     }, os.ThinEngine.prototype.createDynamicUniformBuffer = function(ss, Cs) {
```

#### 216. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1683` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1683) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1683)

```diff
-       const Ps = new ts.d(qs);
+       const ks = new ws.b(ts);
```

#### 217. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1685) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1685)

```diff
-     }, as.ThinEngine.prototype.updateUniformBuffer = function(ss, Ms, qs, Ps) {
+     }, os.ThinEngine.prototype.updateUniformBuffer = function(ss, Cs, ts, ks) {
```

#### 218. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1687` → after: `L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1687) · [Before (L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1687)

```diff
-     }, as.ThinEngine.prototype.bindUniformBuffer = function(ss) {
+     }, os.ThinEngine.prototype.bindUniformBuffer = function(ss) {
```

#### 219. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1689` → after: `L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1689) · [Before (L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1689)

```diff
-     }, as.ThinEngine.prototype.bindUniformBufferBase = function(ss, Ms, qs) {
+     }, os.ThinEngine.prototype.bindUniformBufferBase = function(ss, Cs, ts) {
```

#### 220. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1691` → after: `L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1691) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1691)

```diff
-     }, as.ThinEngine.prototype.bindUniformBlock = function(ss, Ms, qs) {
+     }, os.ThinEngine.prototype.bindUniformBlock = function(ss, Cs, ts) {
```

#### 221. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1693-L1694` → after: `L1693-L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1693-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1693-L1694) · [Before (L1693-L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1693-L1694)

```diff
-         as = this._gl.getUniformBlockIndex(Ps, Ms);
-       4294967295 !== as && this._gl.uniformBlockBinding(Ps, as, qs)
+         os = this._gl.getUniformBlockIndex(ks, Cs);
+       4294967295 !== os && this._gl.uniformBlockBinding(ks, os, ts)
```

#### 222. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1696-L1697` → after: `L1696-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1696-L1697) · [Before (L1696-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1696-L1697)

```diff
-     var Zs = qs(43395),
-       Us = qs(43425);
+     var As = ts(43456),
+       Ss = ts(43484);
```

#### 223. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1700)

```diff
-       if (!(0, Zs.j)()) return;
+       if (!(0, As.h)()) return;
```

#### 224. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1704` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1704) · [Before (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1704)

```diff
-       if (!(0, Zs.j)()) return;
+       if (!(0, As.h)()) return;
```

#### 225. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1728` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1728) · [Before (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1728)

```diff
-     })), (0, qs(43478).c)();
+     })), (0, ts(43541).b)();
```

#### 226. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1811) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1811)

```diff
-     qs(43569);
+     ts(43619);
```

#### 227. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1820` → after: `L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1820) · [Before (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1820)

```diff
-     qs(43571), qs(43613);
+     ts(43626), ts(43666);
```

#### 228. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1822-L1825` → after: `L1822-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1822-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1822-L1825) · [Before (L1822-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1822-L1825)

```diff
-     Ss || (Ss = !0, as.ThinEngine.prototype.enableScissor = function(ss, Ms, qs, Ps) {
-       const as = this._gl;
-       as.enable(as.SCISSOR_TEST), as.scissor(ss, Ms, qs, Ps)
-     }, as.ThinEngine.prototype.disableScissor = function() {
+     Vs || (Vs = !0, os.ThinEngine.prototype.enableScissor = function(ss, Cs, ts, ks) {
+       const os = this._gl;
+       os.enable(os.SCISSOR_TEST), os.scissor(ss, Cs, ts, ks)
+     }, os.ThinEngine.prototype.disableScissor = function() {
```

#### 229. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1830` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1830) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1830)

```diff
-   43354: (ss, Ms, qs) => {
+   43408: (ss, Cs, ts) => {
```

#### 230. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1832` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1832) · [Before (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1832)

```diff
-       e: () => Us
+       d: () => Ss
```

#### 231. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1834-L1837` → after: `L1834-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1834-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1834-L1837) · [Before (L1834-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1834-L1837)

```diff
-     var Ps = qs(43358),
-       as = qs(40091),
-       Ys = qs(43364),
-       bs = qs(43434);
+     var ks = ts(43417),
+       os = ts(40194),
+       Es = ts(43433),
+       Ps = ts(43492);
```

#### 232. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1913-L1917` → after: `L1913-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1913-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1913-L1917) · [Before (L1913-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1913-L1917)

```diff
-     var Fs = qs(43443),
-       zs = qs(41789),
-       Xs = qs(43461),
-       ds = qs(43425),
-       os = qs(43395);
+     var hs = ts(43511),
+       ps = ts(41872),
+       xs = ts(43529),
+       Ds = ts(43484),
+       qs = ts(43456);
```

#### 233. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1927` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1927) · [Before (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1927)

```diff
-         let as, Ys;
+         let os, Es;
```

#### 234. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1930)

```diff
-           Ys = qs.getBoundingClientRect().top - Ms.getBoundingClientRect().top, qs.style.verticalAlign = "baseline", as = qs.getBoundingClientRect().top - Ms.getBoundingClientRect().top
+           Es = ts.getBoundingClientRect().top - Cs.getBoundingClientRect().top, ts.style.verticalAlign = "baseline", os = ts.getBoundingClientRect().top - Cs.getBoundingClientRect().top
```

#### 235. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1935` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1935) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1935)

```diff
-           ascent: as,
+           ascent: os,
```

#### 236. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1937` → after: `L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1937) · [Before (L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1937)

```diff
-           descent: Ys - as
+           descent: Es - os
```

#### 237. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1939) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1939)

```diff
-         return Os(bs) ? bs : null
+         return Hs(Ps) ? Ps : null
```

#### 238. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1950) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1950)

```diff
-             as = Number(Ps.actualBoundingBoxAscent ?? Ps.fontBoundingBoxAscent),
+             os = Number(ks.actualBoundingBoxAscent ?? ks.fontBoundingBoxAscent),
```

#### 239. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1953-L1954` → after: `L1953-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1953-L1954) · [Before (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1953-L1954)

```diff
-               ascent: as,
-               height: as + Ys,
+               ascent: os,
+               height: os + Es,
```

#### 240. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1957) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1957)

```diff
-           return Os(bs) ? bs : null
+           return Hs(Ps) ? Ps : null
```

#### 241. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1992-L1993` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1992) · [Before (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1992-L1993)

```diff
-     var Ds = qs(43473),
-       ts = qs(43419),
+     var Ms = ts(43538),
```

#### 242. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1995` → after: `L1994-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1994-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L1994-L1995) · [Before (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L1995)

```diff
-       Zs = qs(43487);
+       Xs = ts(43541),
+       As = ts(43543);
```

#### 243. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2004` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2004) · [Before (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2004)

```diff
-         return as.d.Instances
+         return os.e.Instances
```

#### 244. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2007` → after: `L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2007) · [Before (L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2007)

```diff
-         return as.d.LastCreatedEngine
+         return os.e.LastCreatedEngine
```

#### 245. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2010) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2010)

```diff
-         return as.d.LastCreatedScene
+         return os.e.LastCreatedScene
```

#### 246. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2026` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2026) · [Before (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2026)

```diff
-         (0, Gs.c)(), (0, Zs.e)(), super(ss, Ms, qs, Ps), this._performanceMonitor = new gs, this._drawCalls = new Ds.d, ss && (this._features.supportRenderPasses = !0)
+         (0, Xs.b)(), (0, As.b)(), super(ss, Cs, ts, ks), this._performanceMonitor = new Os, this._drawCalls = new Ms.b, ss && (this._features.supportRenderPasses = !0)
```

#### 247. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2059-L2061` → after: `L2059-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2059-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2059-L2061) · [Before (L2059-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2059-L2061)

```diff
-           const as = ss.createCanvas(qs, Ps).getContext("2d");
-           if (!as) throw new Error("Unable to get 2d context for resizeImageBitmap");
-           return as.drawImage(Ms, 0, 0), as.getImageData(0, 0, qs, Ps).data
+           const os = ss.createCanvas(ts, ks).getContext("2d");
+           if (!os) throw new Error("Unable to get 2d context for resizeImageBitmap");
+           return os.drawImage(Cs, 0, 0), os.getImageData(0, 0, ts, ks).data
```

#### 248. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2066)

```diff
-           return await new Promise(((Ps, as) => {
+           return await new Promise(((ks, os) => {
```

#### 249. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2075` → after: `L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2075) · [Before (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2075)

```diff
-               as(`Error loading image ${Ys.src}`)
+               os(`Error loading image ${Es.src}`)
```

#### 250. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2102-L2103` → after: `L2102-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2102-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2102-L2103) · [Before (L2102-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2102-L2103)

```diff
-         const as = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(ss, Ms, qs, Ps), as
+         const os = this._cachedViewport;
+         return this._cachedViewport = null, this._viewport(ss, Cs, ts, ks), os
```

#### 251. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2105-L2106` → after: `L2105-L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2105-L2106) · [Before (L2105-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2105-L2106)

```diff
-       scissorClear(ss, Ms, qs, Ps, as) {
-         this.enableScissor(ss, Ms, qs, Ps), this.clear(as, !0, !0, !0), this.disableScissor()
+       scissorClear(ss, Cs, ts, ks, os) {
+         this.enableScissor(ss, Cs, ts, ks), this.clear(os, !0, !0, !0), this.disableScissor()
```

#### 252. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2134` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2134) · [Before (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2134)

```diff
-         this._measureFps(), super.yE()
+         this._measureFps(), super.qB()
```

#### 253. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2140` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2140) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2140)

```diff
-       createShaderProgram(ss, Ms, qs, Ps, as) {
+       createShaderProgram(ss, Cs, ts, ks, os) {
```

#### 254. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2142-L2143` → after: `L2142-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2142-L2143) · [Before (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2142-L2143)

```diff
-         as = as || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const bs = super.createShaderProgram(ss, Ms, qs, Ps, as, Ys);
+         os = os || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
+         const Ps = super.createShaderProgram(ss, Cs, ts, ks, os, Es);
```

#### 255. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2147` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2147) · [Before (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2147)

```diff
-         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
```

#### 256. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2150` → after: `L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2150) · [Before (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2150)

```diff
-         if (Ps.attachShader(Ys, Ms), Ps.attachShader(Ys, qs), this.tO > 1 && as) {
+         if (ks.attachShader(Es, Cs), ks.attachShader(Es, ts), this.LH > 1 && os) {
```

#### 257. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2152` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2152) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2152)

```diff
-           this.bindTransformFeedback(Ms), this.setTranformFeedbackVaryings(Ys, as), ss.transformFeedback = Ms
+           this.bindTransformFeedback(Cs), this.setTranformFeedbackVaryings(Es, os), ss.transformFeedback = Cs
```

#### 258. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2154) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2154)

```diff
-         return Ps.linkProgram(Ys), this.tO > 1 && as && this.bindTransformFeedback(null), ss.context = Ps, ss.vertexShader = Ms, ss.fragmentShader = qs, ss.isParallelCompiled || this._finalizePipelineContext(ss), Ys
+         return ks.linkProgram(Es), this.LH > 1 && os && this.bindTransformFeedback(null), ss.context = ks, ss.vertexShader = Cs, ss.fragmentShader = ts, ss.isParallelCompiled || this._finalizePipelineContext(ss), Es
```

#### 259. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2167` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2167) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2167)

```diff
-       _rescaleTexture(ss, Ms, qs, Ps, as) {
+       _rescaleTexture(ss, Cs, ts, ks, os) {
```

#### 260. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2186` → after: `L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2186) · [Before (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2186)

```diff
-               bs || (bs = this.scenes[this.scenes.length - 1]), bs.postProcessManager.directRender([this._rescalePostProcess], Ys, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Ms, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, Ps, 0, 0, Ms.width, Ms.height, 0), this. … [truncated]
+               Ps || (Ps = this.scenes[this.scenes.length - 1]), Ps.postProcessManager.directRender([this._rescalePostProcess], Es, !0), this._bindTextureDirectly(this._gl.TEXTURE_2D, Cs, !0), this._gl.copyTexImage2D(this._gl.TEXTURE_2D, 0, ks, 0, 0, Cs.width, Cs.height, 0), this. … [truncated]
```

#### 261. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2197) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2197)

```diff
-           as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
```

#### 262. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2201)

```diff
-         return gs._hardwareTexture = bs, gs.baseWidth = as, gs.baseHeight = Ys, gs.width = as, gs.height = Ys, gs.isReady = !0, gs.useMipMaps = Ms, this.updateTextureSamplingMode(qs, gs), gs
+         return Os._hardwareTexture = Ps, Os.baseWidth = os, Os.baseHeight = Es, Os.width = os, Os.height = Es, Os.isReady = !0, Os.useMipMaps = Cs, this.updateTextureSamplingMode(ts, Os), Os
```

#### 263. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2215` → after: `L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2215) · [Before (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2215)

```diff
-           const as = Ps,
+           const os = ks,
```

#### 264. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2218` → after: `L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2218) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2218)

```diff
-           as._framebuffer && qs.deleteFramebuffer(as._framebuffer), !bs && as._depthStencilBuffer && (qs.deleteRenderbuffer(as._depthStencilBuffer), as._depthStencilBuffer = null);
+           os._framebuffer && ts.deleteFramebuffer(os._framebuffer), !Ps && os._depthStencilBuffer && (ts.deleteRenderbuffer(os._depthStencilBuffer), os._depthStencilBuffer = null);
```

#### 265. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2221` → after: `L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2221) · [Before (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2221)

```diff
-           this._bindUnboundFramebuffer(vs), qs.framebufferTexture2D(qs.FRAMEBUFFER, qs.COLOR_ATTACHMENT0, qs.TEXTURE_2D, Ms, 0), bs || (as._depthStencilBuffer = this._setupFramebufferDepthAttachments(Ps._generateStencilBuffer, Ps._generateDepthBuffer, Ps.width, Ps.height)), this. … [truncated]
+           this._bindUnboundFramebuffer(zs), ts.framebufferTexture2D(ts.FRAMEBUFFER, ts.COLOR_ATTACHMENT0, ts.TEXTURE_2D, Cs, 0), Ps || (os._depthStencilBuffer = this._setupFramebufferDepthAttachments(ks._generateStencilBuffer, ks._generateDepthBuffer, ks.width, ks.height)), this. … [truncated]
```

#### 266. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2227` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2227) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2227)

```diff
-         const as = this._gl,
+         const os = this._gl,
```

#### 267. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2231` → after: `L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2231) · [Before (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2231)

```diff
-           vs = ss.isCube ? as.TEXTURE_CUBE_MAP : as.TEXTURE_2D;
+           zs = ss.isCube ? os.TEXTURE_CUBE_MAP : os.TEXTURE_2D;
```

#### 268. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2233-L2234` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2233-L2234) · [Before (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2233-L2234)

```diff
-         let Fs = as.TEXTURE_2D;
-         ss.isCube && (Fs = as.TEXTURE_CUBE_MAP_POSITIVE_X + qs), as.texImage2D(Fs, Ps, gs, bs, Ys, Ms), this._bindTextureDirectly(vs, null, !0)
+         let hs = os.TEXTURE_2D;
+         ss.isCube && (hs = os.TEXTURE_CUBE_MAP_POSITIVE_X + ts), os.texImage2D(hs, ks, Os, Ps, Es, Cs), this._bindTextureDirectly(zs, null, !0)
```

#### 269. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2237` → after: `L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2237) · [Before (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2237)

```diff
-         if (1 === this.tO) return void zs.e.Error("WebGL 1 does not support texture comparison.");
+         if (1 === this.LH) return void ps.e.Error("WebGL 1 does not support texture comparison.");
```

#### 270. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2244` → after: `L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2244) · [Before (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2244)

```diff
-         const qs = new Fs.d(Ms);
+         const ts = new hs.b(Cs);
```

#### 271. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2254-L2255` → after: `L2254-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2254-L2255) · [Before (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2254-L2255)

```diff
-         return await new Promise(((as, Ys) => {
-           (0, ts.g)((() => {
+         return await new Promise(((os, Es) => {
+           (0, ws.e)((() => {
```

#### 272. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2259` → after: `L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2259) · [Before (L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2259)

```diff
-           }), as, Ys, qs)
+           }), os, Es, ts)
```

#### 273. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2262` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2262) · [Before (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2262)

```diff
-       _readPixelsAsync(ss, Ms, qs, Ps, as, Ys, bs) {
+       _readPixelsAsync(ss, Cs, ts, ks, os, Es, Ps) {
```

#### 274. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2266` → after: `L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2266) · [Before (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2266)

```diff
-         gs.bindBuffer(gs.PIXEL_PACK_BUFFER, vs), gs.bufferData(gs.PIXEL_PACK_BUFFER, bs.byteLength, gs.STREAM_READ), gs.readPixels(ss, Ms, qs, Ps, as, Ys, 0), gs.bindBuffer(gs.PIXEL_PACK_BUFFER, null);
+         Os.bindBuffer(Os.PIXEL_PACK_BUFFER, zs), Os.bufferData(Os.PIXEL_PACK_BUFFER, Ps.byteLength, Os.STREAM_READ), Os.readPixels(ss, Cs, ts, ks, os, Es, 0), Os.bindBuffer(Os.PIXEL_PACK_BUFFER, null);
```

#### 275. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2273` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2273) · [Before (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2273)

```diff
-             1 === as.d.Instances.length && ds.d.audioEngine && (ds.d.audioEngine.dispose(), ds.d.audioEngine = null);
+             1 === os.e.Instances.length && Ds.d.audioEngine && (Ds.d.audioEngine.dispose(), Ds.d.audioEngine = null);
```

#### 276. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2281` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2281) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2281)

```diff
-   43514: (ss, Ms, qs) => {
+   43566: (ss, Cs, ts) => {
```

#### 277. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2283` → after: `L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2283) · [Before (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2283)

```diff
-       b: () => as
+       c: () => os
```

#### 278. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2285-L2286` → after: `L2285-L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2285-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2285-L2286) · [Before (L2285-L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2285-L2286)

```diff
-     var Ps = qs(43466);
-     class as {
+     var ks = ts(43531);
+     class os {
```

#### 279. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2291` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2291) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2291)

```diff
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, s … [truncated]
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ss, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, s … [truncated]
```

#### 280. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2340) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2340)

```diff
-         return Ms.isCube ? 6 * qs + Ps : Ms.is3D ? 0 : qs
+         return Cs.isCube ? 6 * ts + ks : Cs.is3D ? 0 : ts
```

#### 281. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2358-L2359` → after: `L2358-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2358-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2358-L2359) · [Before (L2358-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2358-L2359)

```diff
-       constructor(ss, Ms, qs, Ps, as) {
-         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
+       constructor(ss, Cs, ts, ks, os) {
+         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
```

#### 282. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2383)

```diff
-           as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
```

#### 283. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2391` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2391) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2391)

```diff
-           depthTextureFormat: as,
+           depthTextureFormat: os,
```

#### 284. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2411` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2411) · [Before (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2411)

```diff
-               as = -1;
+               os = -1;
```

#### 285. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2413` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2413) · [Before (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2413)

```diff
-             14 !== Ys && 12 !== Ys || (qs = !0, as = Ms[Ms.length - 1].format, Ps--);
+             14 !== Es && 12 !== Es || (ts = !0, os = Cs[Cs.length - 1].format, ks--);
```

#### 286. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2433` → after: `L2433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2433) · [Before (L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2433)

```diff
-                 depthTextureFormat: as,
+                 depthTextureFormat: os,
```

#### 287. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2436` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2436) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2436)

```diff
-                 Kzs: Ps,
+                 txs: ks,
```

#### 288. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2497)

```diff
-   43963: (ss, Ms, qs) => {
+   43984: (ss, Cs, ts) => {
```

#### 289. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2529` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2529) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2529)

```diff
-   43619: (ss, Ms, qs) => {
+   43671: (ss, Cs, ts) => {
```

#### 290. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2531` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2531) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2531)

```diff
-       e: () => bs
+       c: () => Ps
```

#### 291. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2533-L2534` → after: `L2533-L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2533-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2533-L2534) · [Before (L2533-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2533-L2534)

```diff
-     var Ps = qs(41789);
-     const as = new Map;
+     var ks = ts(41872);
+     const os = new Map;
```

#### 292. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2538-L2539` → after: `L2538-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2538-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2538-L2539) · [Before (L2538-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2538-L2539)

```diff
-         return as.delete(ss)
-       })(ss) && Ps.e.Warn(`Extension with the name '${ss}' already exists`), as.set(ss, Ms)
+         return os.delete(ss)
+       })(ss) && ks.e.Warn(`Extension with the name '${ss}' already exists`), os.set(ss, Cs)
```

#### 293. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2543-L2544` → after: `L2543-L2544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2543-L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2543-L2544) · [Before (L2543-L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2543-L2544)

```diff
-       "image/ktx" !== Ms && "image/ktx2" !== Ms || (ss = ".ktx"), as.has(ss) || (ss.endsWith(".ies") && Ys(".ies", (async () => await qs.e(661).then((() => qs(56682))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Ys(".dds", (async () => await qs.e(659).then((( … [truncated]
-       const Ps = as.get(ss);
+       "image/ktx" !== Cs && "image/ktx2" !== Cs || (ss = ".ktx"), os.has(ss) || (ss.endsWith(".ies") && Es(".ies", (async () => await ts.e(661).then((() => ts(56657))).then((ss => new ss._IESTextureLoader)))), ss.endsWith(".dds") && Es(".dds", (async () => await ts.e(659).then((( … [truncated]
+       const ks = os.get(ss);
```

#### 294. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2548` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2548) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2548)

```diff
-   43979: (ss, Ms, qs) => {
+   44e3: (ss, Cs, ts) => {
```

#### 295. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2550-L2551` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2550-L2551) · [Before (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2550-L2551)

```diff
-       b: () => bs,
-       e: () => Fs
+       e: () => Ps,
+       g: () => hs
```

#### 296. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2553-L2557` → after: `L2553-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2553-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2553-L2557) · [Before (L2553-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2553-L2557)

```diff
-     var Ps = qs(43825),
-       as = qs(43561),
-       Ys = qs(40115);
-     class bs extends Ps.b {
-       get zPs() {
+     var ks = ts(43845),
+       os = ts(43616),
+       Es = ts(40220);
+     class Ps extends ks.e {
+       get Vks() {
```

#### 297. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2560` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2560) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2560)

```diff
-       set zPs(ss) {
+       set Vks(ss) {
```

#### 298. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2564` → after: `L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2564) · [Before (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2564)

```diff
-         return this.zPs
+         return this.Vks
```

#### 299. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2567` → after: `L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2567) · [Before (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2567)

```diff
-         super(ss, Ms, !0), this._waitingSubMaterialsUniqueIds = [], this.kN().addMultiMaterial(this), this.zPs = [], this._storeEffectOnSubMeshes = !0
+         super(ss, Cs, !0), this._waitingSubMaterialsUniqueIds = [], this.JY().addMultiMaterial(this), this.Vks = [], this._storeEffectOnSubMeshes = !0
```

#### 300. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2573-L2574` → after: `L2573-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2573-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2573-L2574) · [Before (L2573-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2573-L2574)

```diff
-           for (var Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
-           const bs = qs.apply(ss, as);
+           for (var ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
+           const Ps = ts.apply(ss, os);
```

#### 301. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2579-L2580` → after: `L2579-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2579-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2579-L2580) · [Before (L2579-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2579-L2580)

```diff
-           const as = Ps.call(ss, Ms, qs ?? ss.length);
-           return this._markAllSubMeshesAsTexturesDirty(), as
+           const os = ks.call(ss, Cs, ts ?? ss.length);
+           return this._markAllSubMeshesAsTexturesDirty(), os
```

#### 302. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2584` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2584) · [Before (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2584)

```diff
-         return ss < 0 || ss >= this.zPs.length ? this.kN().defaultMaterial : this.zPs[ss]
+         return ss < 0 || ss >= this.Vks.length ? this.JY().defaultMaterial : this.Vks[ss]
```

#### 303. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2587` → after: `L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2587) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2587)

```diff
-         return super.getActiveTextures().concat(...this.zPs.map((ss => ss ? ss.getActiveTextures() : [])))
+         return super.getActiveTextures().concat(...this.Vks.map((ss => ss ? ss.getActiveTextures() : [])))
```

#### 304. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2591-L2592` → after: `L2591-L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2591-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2591-L2592) · [Before (L2591-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2591-L2592)

```diff
-         for (let Ms = 0; Ms < this.zPs.length; Ms++)
-           if (this.zPs[Ms]?.hasTexture(ss)) return !0;
+         for (let Cs = 0; Cs < this.Vks.length; Cs++)
+           if (this.Vks[Cs]?.hasTexture(ss)) return !0;
```

#### 305. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2599-L2603` → after: `L2599-L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2599-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2599-L2603) · [Before (L2599-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2599-L2603)

```diff
-         for (let Ps = 0; Ps < this.zPs.length; Ps++) {
-           const as = this.zPs[Ps];
-           if (as) {
-             if (as._storeEffectOnSubMeshes) {
-               if (!as.isReadyForSubMesh(ss, Ms, qs)) return !1;
+         for (let ks = 0; ks < this.Vks.length; ks++) {
+           const os = this.Vks[ks];
+           if (os) {
+             if (os._storeEffectOnSubMeshes) {
+               if (!os.isReadyForSubMesh(ss, Cs, ts)) return !1;
```

#### 306. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2606` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2606) · [Before (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2606)

```diff
-             if (!as.isReady(ss)) return !1
+             if (!os.isReady(ss)) return !1
```

#### 307. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2612-L2616` → after: `L2612-L2616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2612-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2612-L2616) · [Before (L2612-L2616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2612-L2616)

```diff
-         const qs = new bs(ss, this.kN());
-         for (let Ps = 0; Ps < this.zPs.length; Ps++) {
-           let as;
-           const Ys = this.zPs[Ps];
-           as = Ms && Ys ? Ys.clone(ss + "-" + Ys.name) : this.zPs[Ps], qs.zPs.push(as)
+         const ts = new Ps(ss, this.JY());
+         for (let ks = 0; ks < this.Vks.length; ks++) {
+           let os;
+           const Es = this.Vks[ks];
+           os = Cs && Es ? Es.clone(ss + "-" + Es.name) : this.Vks[ks], ts.Vks.push(os)
```

#### 308. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2622-L2624` → after: `L2622-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2622-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2622-L2624) · [Before (L2622-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2622-L2624)

```diff
-         ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, as.d && (ss.tags = as.d.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
-         for (let Ms = 0; Ms < this.zPs.length; Ms++) {
-           const qs = this.zPs[Ms];
+         ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, os.b && (ss.tags = os.b.GetTags(this)), ss.materialsUniqueIds = [], ss.materials = [];
+         for (let Cs = 0; Cs < this.Vks.length; Cs++) {
+           const ts = this.Vks[Cs];
```

#### 309. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2630` → after: `L2630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2630) · [Before (L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2630)

```diff
-         const Ps = this.kN();
+         const ks = this.JY();
```

#### 310. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2633-L2634` → after: `L2633-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2633-L2634) · [Before (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2633-L2634)

```diff
-           for (let Ys = 0; Ys < this.zPs.length; Ys++) {
-             const qs = this.zPs[Ys];
+           for (let Es = 0; Es < this.Vks.length; Es++) {
+             const ts = this.Vks[Es];
```

#### 311. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2637-L2638` → after: `L2637-L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2637-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2637-L2638) · [Before (L2637-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2637-L2638)

```diff
-         const as = Ps.multiMaterials.indexOf(this);
-         as >= 0 && Ps.multiMaterials.splice(as, 1), super.dispose(ss, Ms)
+         const os = ks.multiMaterials.indexOf(this);
+         os >= 0 && ks.multiMaterials.splice(os, 1), super.dispose(ss, Cs)
```

#### 312. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2645` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2645) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2645)

```diff
-       if (qs.id = ss.id, qs._loadedUniqueId = ss.uniqueId, as.d && as.d.AddTagsTo(qs, ss.tags), ss.materialsUniqueIds) qs._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
+       if (ts.id = ss.id, ts._loadedUniqueId = ss.uniqueId, os.b && os.b.AddTagsTo(ts, ss.tags), ss.materialsUniqueIds) ts._waitingSubMaterialsUniqueIds = ss.materialsUniqueIds;
```

#### 313. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2647)

```diff
-         for (const Ps of ss.materials) qs.zPs.push(Ms.getLastMaterialById(Ps));
+         for (const ks of ss.materials) ts.Vks.push(Cs.getLastMaterialById(ks));
```

#### 314. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2652)

```diff
-       gs || (gs = !0, bs.ParseMultiMaterial = vs, (0, Ys.e)("BABYLON.MultiMaterial", bs))
+       Os || (Os = !0, Ps.ParseMultiMaterial = zs, (0, Es.g)("BABYLON.MultiMaterial", Ps))
```

#### 315. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2655` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2655) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2655)

```diff
-   43757: (ss, Ms, qs) => {
+   43789: (ss, Cs, ts) => {
```

#### 316. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2657` → after: `L2657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2657) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2657)

```diff
-       d: () => bs
+       b: () => Ps
```

#### 317. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2659` → after: `L2659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2659) · [Before (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2659)

```diff
-     var Ps, as, Ys = qs(40067);
+     var ks, os, Es = ts(40170);
```

#### 318. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2664` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2664) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2664)

```diff
-     bs.X = new Ys.l(1, 0, 0), bs.Y = new Ys.l(0, 1, 0), bs.Z = new Ys.l(0, 0, 1),
+     Ps.X = new Es.r(1, 0, 0), Ps.Y = new Es.r(0, 1, 0), Ps.Z = new Es.r(0, 0, 1),
```

#### 319. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2667` → after: `L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2667) · [Before (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2667)

```diff
-       }(as || (as = {}))
+       }(os || (os = {}))
```

#### 320. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2669` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2669) · [Before (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2669)

```diff
-   43523: (ss, Ms, qs) => {
+   43572: (ss, Cs, ts) => {
```

#### 321. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2672` → after: `L2672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2672) · [Before (L2672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2672)

```diff
-       g: () => Fs
+       e: () => hs
```

#### 322. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2674-L2675` → after: `L2674-L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2674-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2674-L2675) · [Before (L2674-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2674-L2675)

```diff
-     var Ps = qs(40067);
-     const as = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / ( … [truncated]
+     var ks = ts(40170);
+     const os = [Math.sqrt(1 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(3 / (4 * Math.PI)), -Math.sqrt(3 / (4 * Math.PI)), Math.sqrt(15 / (4 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(5 / (16 * Math.PI)), -Math.sqrt(15 / (4 * Math.PI)), Math.sqrt(15 / ( … [truncated]
```

#### 323. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2677` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2677) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2677)

```diff
-       bs = (ss, Ms) => as[ss] * Ys[ss](Ms),
+       Ps = (ss, Cs) => os[ss] * Es[ss](Cs),
```

#### 324. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2681` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2681) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2681)

```diff
-         this.preScaled = !1, this.l00 = Ps.l.Zero(), this.l1_1 = Ps.l.Zero(), this.l10 = Ps.l.Zero(), this.l11 = Ps.l.Zero(), this.l2_2 = Ps.l.Zero(), this.l2_1 = Ps.l.Zero(), this.l20 = Ps.l.Zero(), this.l21 = Ps.l.Zero(), this.l22 = Ps.l.Zero()
+         this.preScaled = !1, this.l00 = ks.r.Zero(), this.l1_1 = ks.r.Zero(), this.l10 = ks.r.Zero(), this.l11 = ks.r.Zero(), this.l2_2 = ks.r.Zero(), this.l2_1 = ks.r.Zero(), this.l20 = ks.r.Zero(), this.l21 = ks.r.Zero(), this.l22 = ks.r.Zero()
```

#### 325. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2684-L2687` → after: `L2684-L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2684-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2684-L2687) · [Before (L2684-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2684-L2687)

```diff
-         Ps.i.uB[0].set(Ms.r, Ms.g, Ms.b);
-         const as = Ps.i.uB[0],
-           Ys = Ps.i.uB[1];
-         as.scaleToRef(qs, Ys), Ys.scaleToRef(bs(0, ss), Ps.i.uB[2]), this.l00.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(1, ss), Ps.i.uB[2]), this.l1_1.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(2, ss), Ps.i.uB[2]), this.l10.addInPlace(Ps.i.uB[2]), Ys.scaleToRef(bs(3, ss), Ps.i.uB[2] … [truncated]
+         ks.j.pH[0].set(Cs.r, Cs.g, Cs.b);
+         const os = ks.j.pH[0],
+           Es = ks.j.pH[1];
+         os.scaleToRef(ts, Es), Es.scaleToRef(Ps(0, ss), ks.j.pH[2]), this.l00.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(1, ss), ks.j.pH[2]), this.l1_1.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(2, ss), ks.j.pH[2]), this.l10.addInPlace(ks.j.pH[2]), Es.scaleToRef(Ps(3, ss), ks.j.pH[2] … [truncated]
```

#### 326. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2699` → after: `L2699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2699) · [Before (L2699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2699)

```diff
-         this.preScaled = !0, this.l00.scaleInPlace(as[0]), this.l1_1.scaleInPlace(as[1]), this.l10.scaleInPlace(as[2]), this.l11.scaleInPlace(as[3]), this.l2_2.scaleInPlace(as[4]), this.l2_1.scaleInPlace(as[5]), this.l20.scaleInPlace(as[6]), this.l21.scaleInPlace(as[7]), this.l22 … [truncated]
+         this.preScaled = !0, this.l00.scaleInPlace(os[0]), this.l1_1.scaleInPlace(os[1]), this.l10.scaleInPlace(os[2]), this.l11.scaleInPlace(os[3]), this.l2_2.scaleInPlace(os[4]), this.l2_1.scaleInPlace(os[5]), this.l20.scaleInPlace(os[6]), this.l21.scaleInPlace(os[7]), this.l22 … [truncated]
```

#### 327. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2702` → after: `L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2702) · [Before (L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2702)

```diff
-         return Ps.l.FromArrayToRef(ss[0], 0, this.l00), Ps.l.FromArrayToRef(ss[1], 0, this.l1_1), Ps.l.FromArrayToRef(ss[2], 0, this.l10), Ps.l.FromArrayToRef(ss[3], 0, this.l11), Ps.l.FromArrayToRef(ss[4], 0, this.l2_2), Ps.l.FromArrayToRef(ss[5], 0, this.l2_1), Ps.l.FromArrayTo … [truncated]
+         return ks.r.FromArrayToRef(ss[0], 0, this.l00), ks.r.FromArrayToRef(ss[1], 0, this.l1_1), ks.r.FromArrayToRef(ss[2], 0, this.l10), ks.r.FromArrayToRef(ss[3], 0, this.l11), ks.r.FromArrayToRef(ss[4], 0, this.l2_2), ks.r.FromArrayToRef(ss[5], 0, this.l2_1), ks.r.FromArrayTo … [truncated]
```

#### 328. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2705` → after: `L2705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2705) · [Before (L2705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2705)

```diff
-         return Ps.l.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), Ps.l.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), Ps.l.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), Ps.l.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), Ps.l.FromFloatsToRef(ss[12], ss[13], ss[14], this. … [truncated]
+         return ks.r.FromFloatsToRef(ss[0], ss[1], ss[2], this.l00), ks.r.FromFloatsToRef(ss[3], ss[4], ss[5], this.l1_1), ks.r.FromFloatsToRef(ss[6], ss[7], ss[8], this.l10), ks.r.FromFloatsToRef(ss[9], ss[10], ss[11], this.l11), ks.r.FromFloatsToRef(ss[12], ss[13], ss[14], this. … [truncated]
```

#### 329. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2717) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2717)

```diff
-         this.x = Ps.l.Zero(), this.y = Ps.l.Zero(), this.z = Ps.l.Zero(), this.xx = Ps.l.Zero(), this.yy = Ps.l.Zero(), this.zz = Ps.l.Zero(), this.xy = Ps.l.Zero(), this.yz = Ps.l.Zero(), this.zx = Ps.l.Zero()
+         this.x = ks.r.Zero(), this.y = ks.r.Zero(), this.z = ks.r.Zero(), this.xx = ks.r.Zero(), this.yy = ks.r.Zero(), this.zz = ks.r.Zero(), this.xy = ks.r.Zero(), this.yz = ks.r.Zero(), this.zx = ks.r.Zero()
```

#### 330. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2723-L2724` → after: `L2723-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2723-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2723-L2724) · [Before (L2723-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2723-L2724)

```diff
-         Ps.i.uB[0].BPs(ss.r, ss.g, ss.b);
-         const Ms = Ps.i.uB[0];
+         ks.j.pH[0].Bks(ss.r, ss.g, ss.b);
+         const Cs = ks.j.pH[0];
```

#### 331. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2731` → after: `L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2731) · [Before (L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2731)

```diff
-         return this._harmonics = ss, this.x.uL(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.uL(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.uL(ss.l10), this.z.scaleInPlace(1.02333), this.xx.uL(ss.l00), Ps.i.uB[0].uL(ss.l20).scaleInPlace(.24770 … [truncated]
+         return this._harmonics = ss, this.x.UW(ss.l11), this.x.scaleInPlace(1.02333).scaleInPlace(-1), this.y.UW(ss.l1_1), this.y.scaleInPlace(1.02333).scaleInPlace(-1), this.z.UW(ss.l10), this.z.scaleInPlace(1.02333), this.xx.UW(ss.l00), ks.j.pH[0].UW(ss.l20).scaleInPlace(.24770 … [truncated]
```

#### 332. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2738` → after: `L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2738) · [Before (L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2738)

```diff
-         return Ps.l.FromArrayToRef(ss[0], 0, Ms.x), Ps.l.FromArrayToRef(ss[1], 0, Ms.y), Ps.l.FromArrayToRef(ss[2], 0, Ms.z), Ps.l.FromArrayToRef(ss[3], 0, Ms.xx), Ps.l.FromArrayToRef(ss[4], 0, Ms.yy), Ps.l.FromArrayToRef(ss[5], 0, Ms.zz), Ps.l.FromArrayToRef(ss[6], 0, Ms.yz), Ps … [truncated]
+         return ks.r.FromArrayToRef(ss[0], 0, Cs.x), ks.r.FromArrayToRef(ss[1], 0, Cs.y), ks.r.FromArrayToRef(ss[2], 0, Cs.z), ks.r.FromArrayToRef(ss[3], 0, Cs.xx), ks.r.FromArrayToRef(ss[4], 0, Cs.yy), ks.r.FromArrayToRef(ss[5], 0, Cs.zz), ks.r.FromArrayToRef(ss[6], 0, Cs.yz), ks … [truncated]
```

#### 333. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2742` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2742) · [Before (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2742)

```diff
-   43972: (ss, Ms, qs) => {
+   43995: (ss, Cs, ts) => {
```

#### 334. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2745` → after: `L2745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2745) · [Before (L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2745)

```diff
-       g: () => xs
+       e: () => Ks
```

#### 335. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2747-L2755` → after: `L2747-L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2747-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2747-L2755) · [Before (L2747-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2747-L2755)

```diff
-     var Ps = qs(43529),
-       as = qs(40093),
-       Ys = qs(40067),
-       bs = qs(43680),
-       gs = qs(43956),
-       vs = qs(43974),
-       Fs = qs(43677),
-       zs = qs(43846),
-       Xs = qs(43671);
+     var ks = ts(43585),
+       os = ts(40199),
+       Es = ts(40170),
+       Ps = ts(43716),
+       Os = ts(43967),
+       zs = ts(43997),
+       hs = ts(43714),
+       ps = ts(43860),
+       xs = ts(43710);
```

#### 336. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2758` → after: `L2758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2758) · [Before (L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2758)

```diff
-         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Ys.l(0, 0, 0), this._diffPositionForCollisions = new Ys.l(0, 0, 0), this._collisionResponse = !0
+         this._checkCollisions = !1, this._collisionMask = -1, this._collisionGroup = -1, this._surroundingMeshes = null, this._collider = null, this._oldPositionForCollisions = new Es.r(0, 0, 0), this._diffPositionForCollisions = new Es.r(0, 0, 0), this._collisionResponse = !0
```

#### 337. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2761-L2770` → after: `L2761-L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2761-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2761-L2770) · [Before (L2761-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2761-L2770)

```diff
-     var os, Bs, Os, is = qs(43408),
-       Ds = qs(43611),
-       ts = qs(43857),
-       Gs = qs(40196),
-       Zs = qs(40076),
-       Us = qs(43757),
-       Qs = qs(41789),
-       Ws = qs(43533),
-       Es = qs(43425),
-       cs = qs(40115);
+     var qs, fs, Hs, Ts = ts(43468),
+       Ms = ts(43664),
+       ws = ts(43872),
+       Xs = ts(40282),
+       As = ts(40179),
+       Ss = ts(43789),
+       us = ts(41872),
+       ns = ts(43588),
+       vs = ts(43484),
+       ls = ts(40220);
```

#### 338. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2777) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2777)

```diff
-       ss instanceof Float32Array ? Ys.c.FromArrayToRef(ss, Ms, qs) : qs.BPs((0, Ds.d)(ss[Ms]), (0, Ds.d)(ss[Ms + 1]), (0, Ds.d)(ss[Ms + 2]), (0, Ds.d)(ss[Ms + 3]), (0, Ds.d)(ss[Ms + 4]), (0, Ds.d)(ss[Ms + 5]), (0, Ds.d)(ss[Ms + 6]), (0, Ds.d)(ss[Ms + 7]), (0, Ds.d)(ss[Ms + 8]), ( … [truncated]
+       ss instanceof Float32Array ? Es.b.FromArrayToRef(ss, Cs, ts) : ts.Bks((0, Ms.d)(ss[Cs]), (0, Ms.d)(ss[Cs + 1]), (0, Ms.d)(ss[Cs + 2]), (0, Ms.d)(ss[Cs + 3]), (0, Ms.d)(ss[Cs + 4]), (0, Ms.d)(ss[Cs + 5]), (0, Ms.d)(ss[Cs + 6]), (0, Ms.d)(ss[Cs + 7]), (0, Ms.d)(ss[Cs + 8]), ( … [truncated]
```

#### 339. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2780` → after: `L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2780) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2780)

```diff
-     function Hs(ss, Ms, qs, Ps, as, gs, vs, Fs, zs) {
+     function as(ss, Cs, ts, ks, os, Os, zs, hs, ps) {
```

#### 340. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2789-L2790` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2789-L2790) · [Before (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2789-L2790)

```diff
-             as = Ps < 1 ? 0 : 1,
-             Ys = qs - as;
+             os = ks < 1 ? 0 : 1,
+             Es = ts - os;
```

#### 341. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2792` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2792) · [Before (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2792)

```diff
-           return bs = Ss(bs + ss.z, Ys), Math.floor(bs) + ss.x + as
+           return Ps = Vs(Ps + ss.z, Es), Math.floor(Ps) + ss.x + os
```

#### 342. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2795-L2797` → after: `L2795-L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2795-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2795-L2797) · [Before (L2795-L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2795-L2797)

```diff
-       const is = Ys.i.uB[0],
-         Ds = Ys.i.Matrix[0],
-         ts = Ys.i.Matrix[1],
+       const Ts = Es.j.pH[0],
+         Ms = Es.j.Matrix[0],
+         ws = Es.j.Matrix[1],
```

#### 343. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2799` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2799) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2799)

```diff
-         Zs = Ms === bs.g.NormalKind ? Ys.l.TransformNormalFromFloatsToRef : Ys.l.TransformCoordinatesFromFloatsToRef;
+         As = Cs === Ps.m.NormalKind ? Es.r.TransformNormalFromFloatsToRef : Es.r.TransformCoordinatesFromFloatsToRef;
```

#### 344. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2802` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2802) · [Before (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2802)

```diff
-         for (Ds.reset(), Ms = 0; Ms < 4 && Ms < zs; Ms++) qs = gs[bs + Ms], qs > 0 && (ps(os, Gs + 16 * Math.floor(as[bs + Ms]), ts), ts.scaleAndAddToRef(qs, Ds));
+         for (Ms.reset(), Cs = 0; Cs < 4 && Cs < ps; Cs++) ts = Os[Ps + Cs], ts > 0 && (Gs(qs, Xs + 16 * Math.floor(os[Ps + Cs]), ws), ws.scaleAndAddToRef(ts, Ms));
```

#### 345. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2811` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2811) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2811)

```diff
-         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Ys.l.Zero(), this.subDiv = {
+         this.facetNb = 0, this.partitioningSubdivisions = 10, this.partitioningBBoxRatio = 1.01, this.facetDataEnabled = !1, this.facetParameters = {}, this.bbSize = Es.r.Zero(), this.subDiv = {
```

#### 346. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2826` → after: `L2826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2826) · [Before (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2826)

```diff
-         let Ms, ds = vs.c,
+         let Cs, Ds = zs.f,
```

#### 347. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2830` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2830) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2830)

```diff
-             return vs.c.BILLBOARDMODE_NONE
+             return zs.f.BILLBOARDMODE_NONE
```

#### 348. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2833` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2833) · [Before (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2833)

```diff
-             return vs.c.BILLBOARDMODE_X
+             return zs.f.BILLBOARDMODE_X
```

#### 349. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2836` → after: `L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2836) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2836)

```diff
-             return vs.c.BILLBOARDMODE_Y
+             return zs.f.BILLBOARDMODE_Y
```

#### 350. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2839` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2839) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2839)

```diff
-             return vs.c.BILLBOARDMODE_Z
+             return zs.f.BILLBOARDMODE_Z
```

#### 351. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2842` → after: `L2842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2842) · [Before (L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2842)

```diff
-             return vs.c.BILLBOARDMODE_ALL
+             return zs.f.BILLBOARDMODE_ALL
```

#### 352. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2845` → after: `L2845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2845) · [Before (L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2845)

```diff
-             return vs.c.BILLBOARDMODE_USE_POSITION
+             return zs.f.BILLBOARDMODE_USE_POSITION
```

#### 353. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L2947` → after: `L2947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L2947) · [Before (L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L2947)

```diff
-             this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDa … [truncated]
+             this._internalAbstractMeshDataInfo._material !== ss && (this._internalAbstractMeshDataInfo._material && this._internalAbstractMeshDataInfo._material.meshMap && (this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId] = void 0), this._internalAbstractMeshDa … [truncated]
```

#### 354. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3042` → after: `L3042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3042) · [Before (L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3042)

```diff
-             switch (super(Ms, Ps, !1), qs = this, this._internalAbstractMeshDataInfo = new ns, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY … [truncated]
+             switch (super(Cs, ks, !1), ts = this, this._internalAbstractMeshDataInfo = new Bs, this._waitingMaterialId = null, this._waitingMorphTargetManagerId = null, this._waitingSkeletonId = null, this._waitingSkeletonUniqueId = null, this.cullingStrategy = ss.CULLINGSTRATEGY … [truncated]
```

#### 355. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3045-L3046` → after: `L3045-L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3045-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3045-L3046) · [Before (L3045-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3045-L3046)

```diff
-                 oV: null
-               }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new as.d, this._onCollisionPositionChange = function(ss, Ms) {
+                 hN: null
+               }, this._bonesTransformMatrices = null, this._transformMatrixTexture = null, this.onRebuildObservable = new os.e, this._onCollisionPositionChange = function(ss, Cs) {
```

#### 356. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3049` → after: `L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3049) · [Before (L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3049)

```diff
-               }, Ps = this.kN(), this.layerMask = Ps.defaultRenderableLayerMask, Ps.Vbs(this), this._resyncLightSources(), this._uniformBuffer = new Xs.c(this.kN().hB(), void 0, void 0, Ms, !this.kN().hB().isWebGPU), this._buildUniformLayout(), Ps.performancePriority) {
+               }, ks = this.JY(), this.layerMask = ks.defaultRenderableLayerMask, ks.zOs(this), this._resyncLightSources(), this._uniformBuffer = new xs.e(this.JY().zH(), void 0, void 0, Cs, !this.JY().zH().isWebGPU), this._buildUniformLayout(), ks.performancePriority) {
```

#### 357. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3051` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3051) · [Before (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3051)

```diff
-                 this.wB = !0;
+                 this.DH = !0;
```

#### 358. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3053` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3053) · [Before (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3053)

```diff
-                 this.NB = !0, this.MJ = !1
+                 this.hH = !0, this.TT = !1
```

#### 359. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3061` → after: `L3061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3061) · [Before (L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3061)

```diff
-             Ms.jqs("world", ss), Ms.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Ms.update()
+             Cs.Hks("world", ss), Cs.updateFloat("visibility", this._internalAbstractMeshDataInfo._visibility), Cs.update()
```

#### 360. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3074` → after: `L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3074) · [Before (L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3074)

```diff
-             Ms += ", # of submeshes: " + (this.iH ? this.iH.length : 0);
+             Cs += ", # of submeshes: " + (this.sK ? this.sK.length : 0);
```

#### 361. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3076) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3076)

```diff
-             return qs && (Ms += ", skeleton: " + qs.name), ss && (Ms += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Ms += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.oV ? "YES" : "NO")), Ms
+             return ts && (Cs += ", skeleton: " + ts.name), ss && (Cs += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], Cs += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.hN ? "YES" : "NO")), Cs
```

#### 362. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3079` → after: `L3079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3079) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3079)

```diff
-             return this._masterMesh && this.billboardMode !== vs.c.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
+             return this._masterMesh && this.billboardMode !== zs.f.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
```

#### 363. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3091-L3092` → after: `L3091-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3091-L3092) · [Before (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3091-L3092)

```diff
-             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.iH) {
-               for (const ss of this.iH) ss._rebuild();
+             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.sK) {
+               for (const ss of this.sK) ss._rebuild();
```

#### 364. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3098` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3098) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3098)

```diff
-             for (const ss of this.kN().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
+             for (const ss of this.JY().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
```

#### 365. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L3115` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/312.js#L3115) · [Before (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/312.js#L3115)

```diff
-             for (const ss of this.iH) ss.setEffect(null)
+             for (const ss of this.sK) ss.setEffect(null)
```
