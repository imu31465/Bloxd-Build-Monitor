# Changed — Bundle Modifications Report (Part 139 / 145)

- **Updated at**: `2026-12-17T02:47 JST`
- **Part**: `139 / 145` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 138](part-138.md) · [Part 140 →](part-140.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorker.js` (kqlyxh.90a31328 → awn0ps.888c7eee · continued)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorker.js` (1082 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032)

#### 725. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7908-L7910` → after: `L7908-L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7908-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7908-L7910) · [Before (L7908-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7908-L7910)

```diff
-           EI = iI(4054),
-           gI = iI(56667);
-         const wI = new gI.e("point cells", 500, 6e4);
+           jw = Uw(4040),
+           pw = Uw(55904);
+         const ow = new pw.c("point cells", 500, 6e4);
```

#### 726. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7927` → after: `L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7927) · [Before (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7927)

```diff
-             if (this.gridSize < iI) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${iI} (chunkSize=${II}, halfBox=${JI}). Points near chunk edges would be missed.`)
+             if (this.gridSize < Uw) throw new Error(`PointsGenerator "${this.name}" has gridSize=${this.gridSize} but needs >= ${Uw} (chunkSize=${ww}, halfBox=${Pw}). Points near chunk edges would be missed.`)
```

#### 727. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7934` → after: `L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7934) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7934)

```diff
-             return !!pI.has((0, gI.g)(II, JI))
+             return !!Fw.has((0, pw.f)(ww, Pw))
```

#### 728. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7943) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7943)

```diff
-               const iI = (0, pI.F)(wI, II, JI);
+               const Uw = (0, Fw.I)(ow, ww, Pw);
```

#### 729. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7972` → after: `L7972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7972) · [Before (L7972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7972)

```diff
-               const II = (0, pI.F)(MI, JI, iI);
+               const ww = (0, Fw.I)(Lw, Pw, Uw);
```

#### 730. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7984` → after: `L7984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R7984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7984) · [Before (L7984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L7984)

```diff
-               const xI = (0, pI.F)(uI, JI, iI) - EI;
+               const tw = (0, Fw.I)(Kw, Pw, Uw) - jw;
```

#### 731. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8017` → after: `L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8017) · [Before (L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8017)

```diff
-               const mI = new EI.j(`${II}${JI}${this.seed}jitter`);
+               const uw = new jw.j(`${ww}${Pw}${this.seed}jitter`);
```

#### 732. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8028` → after: `L8028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8028) · [Before (L8028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8028)

```diff
-               const gI = new EI.j(`${II}${JI}${this.seed}pts`),
+               const pw = new jw.j(`${ww}${Pw}${this.seed}pts`),
```

#### 733. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8056` → after: `L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8056) · [Before (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8056)

```diff
-               for (const II of rI) wI.add((0, gI.g)(II[0], II[1]))
+               for (const ww of Dw) ow.add((0, pw.f)(ww[0], ww[1]))
```

#### 734. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8060` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8060) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8060)

```diff
-               points: this.useKthClosestPoint ? rI : null
+               points: this.useKthClosestPoint ? Dw : null
```

#### 735. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8065` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8065) · [Before (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8065)

```diff
-       56687: (II, JI, iI) => {
+       55929: (ww, Pw, Uw) => {
```

#### 736. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8069-L8078` → after: `L8069-L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8069-L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8069-L8078) · [Before (L8069-L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8069-L8078)

```diff
-         var pI = iI(56565),
-           rI = iI(56614),
-           mI = iI(56577),
-           EI = iI(56571),
-           gI = iI(43403),
-           wI = iI(56680),
-           MI = iI(751),
-           uI = iI(784),
-           xI = iI(56597),
-           kI = iI(4054);
+         var Fw = Uw(55827),
+           Dw = Uw(55868),
+           uw = Uw(55838),
+           jw = Uw(55835),
+           pw = Uw(42870),
+           ow = Uw(55925),
+           Lw = Uw(760),
+           Kw = Uw(797),
+           tw = Uw(55851),
+           ew = Uw(4040);
```

#### 737. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8089` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8089) · [Before (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8089)

```diff
-             return null !== (JI = PI[this.suffixMapping[II]]) && void 0 !== JI ? JI : []
+             return null !== (Pw = hw[this.suffixMapping[ww]]) && void 0 !== Pw ? Pw : []
```

#### 738. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8108` → after: `L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8108) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8108)

```diff
-               JI[iI] = (null !== (gI = JI[iI]) && void 0 !== gI ? gI : 0) + 1, JI[iI] >= LI && rI.splice(rI.indexOf(iI), 1)
+               Pw[Uw] = (null !== (pw = Pw[Uw]) && void 0 !== pw ? pw : 0) + 1, Pw[Uw] >= Zw && Dw.splice(Dw.indexOf(Uw), 1)
```

#### 739. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8175` → after: `L8175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8175) · [Before (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8175)

```diff
-             return `r${II}|m${Number(JI)}`
+             return `r${ww}|m${Number(Pw)}`
```

#### 740. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8209` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8209) · [Before (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8209)

```diff
-             const [, eI, PI] = null !== (rI = hI.exec(xI)) && void 0 !== rI ? rI : [];
+             const [, Qw, hw] = null !== (Dw = sw.exec(tw)) && void 0 !== Dw ? Dw : [];
```

#### 741. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8212` → after: `L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8212) · [Before (L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8212)

```diff
-               kI = null !== (DI = null === (LI = mI[`${uI}|meta|${[qI.split("").filter(((II,JI)=>eI.split("").some((II=>{const iI=qI.indexOf(II);return((pI?3-iI:iI)+EI)%4===JI})))).join(""),PI].filter(Boolean).join("|")}`]) || void 0 === LI ? void 0 : LI.id) && void 0 !== DI ? DI … [truncated]
+               ew = null !== (Ew = null === (Zw = uw[`${Kw}|meta|${[nw.split("").filter(((ww,Pw)=>Qw.split("").some((ww=>{const Uw=nw.indexOf(ww);return((Fw?3-Uw:Uw)+jw)%4===Pw})))).join(""),hw].filter(Boolean).join("|")}`]) || void 0 === Zw ? void 0 : Zw.id) && void 0 !== Ew ? Ew … [truncated]
```

#### 742. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8217-L8218` → after: `L8217-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8217-L8218) · [Before (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8217-L8218)

```diff
-               let JI = xI.replace(`rot${MI}`, `rot${II}`);
-               pI && wI.stairsCorner && (JI = JI.replace(/(Left|Right)$/, (II => "Left" === II ? "Right" : "Left"))), pI && "Chest" === uI && (JI = JI.replace(/\|(left|right)$/, ((II, JI) => "left" === JI ? "|right" : "|left"))), pI && "door" === (null === (XI = mI[uI]) || void 0  … [truncated]
+               let Pw = tw.replace(`rot${Lw}`, `rot${ww}`);
+               Fw && ow.stairsCorner && (Pw = Pw.replace(/(Left|Right)$/, (ww => "Left" === ww ? "Right" : "Left"))), Fw && "Chest" === Kw && (Pw = Pw.replace(/\|(left|right)$/, ((ww, Pw) => "left" === Pw ? "|right" : "|left"))), Fw && "door" === (null === (gw = uw[Kw]) || void 0  … [truncated]
```

#### 743. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8222` → after: `L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8222) · [Before (L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8222)

```diff
-                 JI = `${rI[1]}|${II.join("")}`
+                 Pw = `${Dw[1]}|${ww.join("")}`
```

#### 744. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8224-L8225` → after: `L8224-L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8224-L8225) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8224-L8225)

```diff
-               const EI = `${uI}|${JI}`;
-               if (kI = null !== (ZI = null === (KI = mI[EI]) || void 0 === KI ? void 0 : KI.id) && void 0 !== ZI ? ZI : null, null === kI) {
+               const jw = `${Kw}|${Pw}`;
+               if (ew = null !== (aw = null === (Aw = uw[jw]) || void 0 === Aw ? void 0 : Aw.id) && void 0 !== aw ? aw : null, null === ew) {
```

#### 745. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8233` → after: `L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8233) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8233)

```diff
-         var yI = iI(45914),
+         var lw = Uw(45330),
```

#### 746. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8249` → after: `L8249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8249) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8249)

```diff
-         var CI = iI(56585);
+         var qw = Uw(55840);
```

#### 747. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8309` → after: `L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8309) · [Before (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8309)

```diff
-             const JI = `${jI.sample(II)} ${this.mobType}`;
+             const Pw = `${iw.sample(ww)} ${this.mobType}`;
```

#### 748. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8330` → after: `L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8330) · [Before (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8330)

```diff
-                   pI = null !== (iI = JI.itemAttributesDistribution) && void 0 !== iI ? iI : null;
+                   Fw = null !== (Uw = Pw.itemAttributesDistribution) && void 0 !== Uw ? Uw : null;
```

#### 749. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8346` → after: `L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8346) · [Before (L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8346)

```diff
-             this.itemCategoryDistributions = JI, this.shouldEnchantDistribution = new kI.e(II.enchantmentProbability), this.enchantmentTier = II.enchantmentTier
+             this.itemCategoryDistributions = Pw, this.shouldEnchantDistribution = new ew.b(ww.enchantmentProbability), this.enchantmentTier = ww.enchantmentTier
```

#### 750. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8349` → after: `L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8349) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8349)

```diff
-             const iI = Array(uI.h).fill(null);
+             const Uw = Array(Kw.i).fill(null);
```

#### 751. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8357-L8359` → after: `L8357-L8359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8357-L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8357-L8359) · [Before (L8357-L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8357-L8359)

```diff
-                   eI = null !== (rI = null === (mI = xI.amountDistribution) || void 0 === mI ? void 0 : mI.sample(II)) && void 0 !== rI ? rI : null,
-                   PI = null !== (EI = null === (gI = xI.attributesDistribution) || void 0 === gI ? void 0 : gI.sample(II)) && void 0 !== EI ? EI : {},
-                   DI = null !== (wI = this.getEnchantmentAttributesForItem(II, JI, kI)) && void 0 !== wI ? wI : {};
+                   Qw = null !== (Dw = null === (uw = tw.amountDistribution) || void 0 === uw ? void 0 : uw.sample(ww)) && void 0 !== Dw ? Dw : null,
+                   hw = null !== (jw = null === (pw = tw.attributesDistribution) || void 0 === pw ? void 0 : pw.sample(ww)) && void 0 !== jw ? jw : {},
+                   Ew = null !== (ow = this.getEnchantmentAttributesForItem(ww, Pw, ew)) && void 0 !== ow ? ow : {};
```

#### 752. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8366` → after: `L8366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8366) · [Before (L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8366)

```diff
-                       ...null !== (MI = PI.customAttributes) && void 0 !== MI ? MI : {},
+                       ...null !== (Lw = hw.customAttributes) && void 0 !== Lw ? Lw : {},
```

#### 753. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8373` → after: `L8373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8373) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8373)

```diff
-             return (0, kI.r)(iI, II), iI
+             return (0, ew.o)(Uw, ww), Uw
```

#### 754. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8660` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8660) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8660)

```diff
-             name: `${II} Pickaxe`,
+             name: `${ww} Pickaxe`,
```

#### 755. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8664` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8664) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8664)

```diff
-             name: `${II} Axe`,
+             name: `${ww} Axe`,
```

#### 756. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8668` → after: `L8668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8668) · [Before (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8668)

```diff
-             name: `${II} Spade`,
+             name: `${ww} Spade`,
```

#### 757. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8672` → after: `L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8672) · [Before (L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8672)

```diff
-             name: `${II} Hoe`,
+             name: `${ww} Hoe`,
```

#### 758. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8679)

```diff
-           if (JI < 0 || JI > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${JI}`);
+           if (Pw < 0 || Pw > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${Pw}`);
```

#### 759. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8703` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8703) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8703)

```diff
-             name: `${II} Sword`,
+             name: `${ww} Sword`,
```

#### 760. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8707` → after: `L8707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8707) · [Before (L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8707)

```diff
-             name: `${II} Bow`,
+             name: `${ww} Bow`,
```

#### 761. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8711` → after: `L8711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8711) · [Before (L8711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8711)

```diff
-             name: `${II} Crossbow`,
+             name: `${ww} Crossbow`,
```

#### 762. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8724` → after: `L8724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8724) · [Before (L8724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8724)

```diff
-           if (II === tI.STONE) throw new Error(`${II} armour is not supported`);
+           if (ww === vw.STONE) throw new Error(`${ww} armour is not supported`);
```

#### 763. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8726` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8726) · [Before (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8726)

```diff
-               name: `${II} Helmet`,
+               name: `${ww} Helmet`,
```

#### 764. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8730` → after: `L8730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8730) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8730)

```diff
-               name: `${II} Chestplate`,
+               name: `${ww} Chestplate`,
```

#### 765. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8734` → after: `L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8734) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8734)

```diff
-               name: `${II} Gauntlets`,
+               name: `${ww} Gauntlets`,
```

#### 766. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8738` → after: `L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8738) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8738)

```diff
-               name: `${II} Leggings`,
+               name: `${ww} Leggings`,
```

#### 767. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8742` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8742) · [Before (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8742)

```diff
-               name: `${II} Boots`,
+               name: `${ww} Boots`,
```

#### 768. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8750` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8750) · [Before (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8750)

```diff
-           [uI.e.COMMON]: new fI({
+           [Kw.f.COMMON]: new xw({
```

#### 769. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8779` → after: `L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8779) · [Before (L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8779)

```diff
-           [uI.e.UNCOMMON]: new fI({
+           [Kw.f.UNCOMMON]: new xw({
```

#### 770. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8808` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8808) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8808)

```diff
-           [uI.e.RARE]: new fI({
+           [Kw.f.RARE]: new xw({
```

#### 771. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8837` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8837) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8837)

```diff
-           [uI.e.EPIC]: new fI({
+           [Kw.f.EPIC]: new xw({
```

#### 772. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8874` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8874) · [Before (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L8874)

```diff
-           [uI.e.LEGENDARY]: new fI({
+           [Kw.f.LEGENDARY]: new xw({
```

#### 773. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9000` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9000) · [Before (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9000)

```diff
-               JI = new kI.j(`${II}|lootChestIds`),
+               Pw = new ew.j(`${ww}|lootChestIds`),
```

#### 774. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9004` → after: `L9004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9004) · [Before (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9004)

```diff
-               pI = this.lootChestInventoryDistribution.sample(new kI.j(`${II}|lootChest`), iI);
+               Fw = this.lootChestInventoryDistribution.sample(new ew.j(`${ww}|lootChest`), Uw);
```

#### 775. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9008` → after: `L9008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9008) · [Before (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9008)

```diff
-                   chestStr: (0, uI.C)(pI),
+                   chestStr: (0, Kw.y)(Fw),
```

#### 776. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9018` → after: `L9018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9018) · [Before (L9018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9018)

```diff
-             this.seed = void 0, this.Fx = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
+             this.seed = void 0, this.ft = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
```

#### 777. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9021` → after: `L9021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9021) · [Before (L9021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9021)

```diff
-               Fx: iI,
+               ft: Uw,
```

#### 778. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9027` → after: `L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9027) · [Before (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9027)

```diff
-             rJ.BLOCK_ID_MAPPINGS || (rJ.BLOCK_ID_MAPPINGS = new KI(pI)), WI || (WI = new eI(EI)), this.seed = JI, this.Fx = iI, this.invisibleSolidBlockId = pI["Invisible Solid"].id, this.emptySpawnerBlockId = pI["Empty Spawner Block"].id, this.chestToLootChestBlockId = new MI.b( … [truncated]
+             uP.BLOCK_ID_MAPPINGS || (uP.BLOCK_ID_MAPPINGS = new Aw(Fw)), Yw || (Yw = new Qw(jw)), this.seed = Pw, this.ft = Uw, this.invisibleSolidBlockId = Fw["Invisible Solid"].id, this.emptySpawnerBlockId = Fw["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Lw.b( … [truncated]
```

#### 779. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9034` → after: `L9034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9034) · [Before (L9034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9034)

```diff
-             for (const rI of mI.t) uI[rI] = pI[`${rI} Spawner Block`].id;
+             for (const Dw of uw.p) Kw[Dw] = Fw[`${Dw} Spawner Block`].id;
```

#### 780. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9049` → after: `L9049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9049) · [Before (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9049)

```diff
-                   wI = new rI.b(`prefab|${II}|${EI}`, gI.minDistanceBetweenPrefabs, !1, !0, JI, pI, iI, null, !0)
+                   ow = new Dw.c(`prefab|${ww}|${jw}`, pw.minDistanceBetweenPrefabs, !1, !0, Pw, Fw, Uw, null, !0)
```

#### 781. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9063` → after: `L9063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9063) · [Before (L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9063)

```diff
-             return new kI.j(`${II}|${JI}|${this.seed}|prefabGenerator`)
+             return new ew.j(`${ww}|${Pw}|${this.seed}|prefabGenerator`)
```

#### 782. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9092` → after: `L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9092) · [Before (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9092)

```diff
-               MI = this.Fx >> 1,
+               Lw = this.ft >> 1,
```

#### 783. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9094` → after: `L9094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9094) · [Before (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9094)

```diff
-               kI = II + this.Fx + this.prefabRadius,
+               ew = ww + this.ft + this.prefabRadius,
```

#### 784. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9096` → after: `L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9096) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9096)

```diff
-               PI = JI + this.Fx + this.prefabRadius;
+               hw = Pw + this.ft + this.prefabRadius;
```

#### 785. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9104` → after: `L9104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9104) · [Before (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9104)

```diff
-                 if (LI === mI.p.SURFACE && HI === mI.l.VERY_HIGH && !gI.regionMayHaveVeryHighSurfacePrefabs(uI, eI, kI, PI)) continue;
+                 if (Zw === uw.l.SURFACE && Ww === uw.k.VERY_HIGH && !pw.regionMayHaveVeryHighSurfacePrefabs(Kw, Qw, ew, hw)) continue;
```

#### 786. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9114` → after: `L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9114) · [Before (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9114)

```diff
-                   if (LI === mI.p.SURFACE && !MI.canPlaceSurfacePrefab(JI, gI)) continue;
+                   if (Zw === uw.l.SURFACE && !Lw.canPlaceSurfacePrefab(Pw, pw)) continue;
```

#### 787. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9133` → after: `L9133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9133) · [Before (L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9133)

```diff
-                       console.error(`Invalid prefab rotation: ${qI}`)
+                       console.error(`Invalid prefab rotation: ${nw}`)
```

#### 788. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9150` → after: `L9150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9150) · [Before (L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9150)

```diff
-                   if (LI === mI.p.SURFACE && null !== MI.maxSurfacePrefabRelief) {
+                   if (Zw === uw.l.SURFACE && null !== Lw.maxSurfacePrefabRelief) {
```

#### 789. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9157` → after: `L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9157) · [Before (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9157)

```diff
-                   const NI = new xI.c;
+                   const mw = new tw.b;
```

#### 790. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9165` → after: `L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9165) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9165)

```diff
-                   const AI = new xI.c;
+                   const fw = new tw.b;
```

#### 791. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9217-L9218` → after: `L9217-L9218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9217-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9217-L9218) · [Before (L9217-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9217-L9218)

```diff
-                 Tr: II,
-                 dr: iI
+                 xD: ww,
+                 GD: Uw
```

#### 792. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9231` → after: `L9231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9231) · [Before (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9231)

```diff
-                   if (iI.getOrGenerate(MI, II, mI.g.WaterHeight) !== EI.o) return {
+                   if (Uw.getOrGenerate(Lw, ww, uw.g.WaterHeight) !== jw.n) return {
```

#### 793. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9236` → after: `L9236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9236) · [Before (L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9236)

```diff
-                   if (wI.d.isInCave(MI, JI, II, pI)) return {
+                   if (ow.c.isInCave(Lw, Pw, ww, Fw)) return {
```

#### 794. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9240` → after: `L9240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9240) · [Before (L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9240)

```diff
-                   if (CI.c.isNearFixedPointPrefab(MI, II, rI)) return {
+                   if (qw.d.isNearFixedPointPrefab(Lw, ww, Dw)) return {
```

#### 795. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9287-L9288` → after: `L9287-L9288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9287-L9288) · [Before (L9287-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9287-L9288)

```diff
-             if (gI === this.emptySpawnerBlockId && (gI = null !== (wI = pI.spawnerBlockLocationToBlockId.get(II, JI, iI)) && void 0 !== wI ? wI : this.defaultSpawnerBlockId), gI < 0) return gI;
-             if (gI = null !== (mI = null === (EI = pI.blockIdMapping) || void 0 === EI ? void 0 : EI[gI]) && void 0 !== mI ? mI : gI, void 0 !== this.chestToLootChestBlockId.reverseGet(gI)) {
+             if (pw === this.emptySpawnerBlockId && (pw = null !== (ow = Fw.spawnerBlockLocationToBlockId.get(ww, Pw, Uw)) && void 0 !== ow ? ow : this.defaultSpawnerBlockId), pw < 0) return pw;
+             if (pw = null !== (uw = null === (jw = Fw.blockIdMapping) || void 0 === jw ? void 0 : jw[pw]) && void 0 !== uw ? uw : pw, void 0 !== this.chestToLootChestBlockId.reverseGet(pw)) {
```

#### 796. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9290` → after: `L9290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9290) · [Before (L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9290)

```diff
-               const mI = null !== (MI = pI.chestLocationToQuality.get(II, JI, iI)) && void 0 !== MI ? MI : rJ.DEFAULT_CHEST_QUALITY,
+               const uw = null !== (Lw = Fw.chestLocationToQuality.get(ww, Pw, Uw)) && void 0 !== Lw ? Lw : uP.DEFAULT_CHEST_QUALITY,
```

#### 797. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9317` → after: `L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9317) · [Before (L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9317)

```diff
-             } = II, mI = cI()(new Int32Array(iI * pI * rI), [iI, pI, rI]), EI = new xI.c;
+             } = ww, uw = dw()(new Int32Array(Uw * Fw * Dw), [Uw, Fw, Dw]), jw = new tw.b;
```

#### 798. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9319` → after: `L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9319) · [Before (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9319)

```diff
-             const wI = new xI.c;
+             const ow = new tw.b;
```

#### 799. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9321-L9325` → after: `L9321-L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9321-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9321-L9325) · [Before (L9321-L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9321-L9325)

```diff
-             for (let MI = 0; MI < iI; MI += uI.A)
-               for (let JI = 0; JI < pI; JI += uI.A)
-                 for (let xI = 0; xI < rI; xI += uI.A) {
-                   const kI = cI()(new Uint16Array(uI.A * uI.A * uI.A), [uI.A, uI.A, uI.A]),
-                     eI = II.schematic.getRLEChunk((0, uI.O)(MI), (0, uI.O)(JI), (0, uI.O)(xI));
+             for (let Lw = 0; Lw < Uw; Lw += Kw.x)
+               for (let Pw = 0; Pw < Fw; Pw += Kw.x)
+                 for (let tw = 0; tw < Dw; tw += Kw.x) {
+                   const ew = dw()(new Uint16Array(Kw.x * Kw.x * Kw.x), [Kw.x, Kw.x, Kw.x]),
+                     Qw = ww.schematic.getRLEChunk((0, Kw.K)(Lw), (0, Kw.K)(Pw), (0, Kw.K)(tw));
```

#### 800. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9327-L9329` → after: `L9327-L9329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9327-L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9327-L9329) · [Before (L9327-L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9327-L9329)

```diff
-                   const PI = Math.min(uI.A, iI - MI),
-                     DI = Math.min(uI.A, pI - JI),
-                     LI = Math.min(uI.A, rI - xI);
+                   const hw = Math.min(Kw.x, Uw - Lw),
+                     Ew = Math.min(Kw.x, Fw - Pw),
+                     Zw = Math.min(Kw.x, Dw - tw);
```

#### 801. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9338` → after: `L9338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9338) · [Before (L9338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9338)

```diff
-                         else if (this.emptySpawnerBlockId === gI) wI.get(uI, eI, PI) || console.error(`Empty spawner block found in prefab ${II.schematic.name} at (${uI}, ${eI}, ${PI}) with no mob type specified. Defaulting to "${rJ.DEFAULT_MOB_TYPE}" mob type.`);
+                         else if (this.emptySpawnerBlockId === pw) ow.get(Kw, Qw, hw) || console.error(`Empty spawner block found in prefab ${ww.schematic.name} at (${Kw}, ${Qw}, ${hw}) with no mob type specified. Defaulting to "${uP.DEFAULT_MOB_TYPE}" mob type.`);
```

#### 802. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9341` → after: `L9341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9341) · [Before (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9341)

```diff
-                           void 0 !== JI && (EI.get(uI, eI, PI) || console.error(`Chest found in prefab ${II.schematic.name} at (${uI}, ${eI}, ${PI}) with no quality specified. Defaulting to "${rJ.DEFAULT_CHEST_QUALITY}" quality.`), gI = JI)
+                           void 0 !== Pw && (jw.get(Kw, Qw, hw) || console.error(`Chest found in prefab ${ww.schematic.name} at (${Kw}, ${Qw}, ${hw}) with no quality specified. Defaulting to "${uP.DEFAULT_CHEST_QUALITY}" quality.`), pw = Pw)
```

#### 803. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9367-L9368` → after: `L9367-L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9367-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9367-L9368) · [Before (L9367-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9367-L9368)

```diff
-             Tr: JI,
-             dr: JI + iI.dimensionY - 1,
+             xD: Pw,
+             GD: Pw + Uw.dimensionY - 1,
```

#### 804. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9378` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9378) · [Before (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9378)

```diff
-           }(II, II.shouldSwapXZ ? iI : JI)
+           }(ww, ww.shouldSwapXZ ? Uw : Pw)
```

#### 805. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9385` → after: `L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9385) · [Before (L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9385)

```diff
-           }(II, II.shouldSwapXZ ? JI : iI)
+           }(ww, ww.shouldSwapXZ ? Pw : Uw)
```

#### 806. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9387` → after: `L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9387) · [Before (L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9387)

```diff
-         rJ.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, rJ.BLOCK_ID_MAPPINGS = void 0, rJ.DEFAULT_MOB_TYPE = "Draugr Zombie", rJ.DEFAULT_CHEST_QUALITY = uI.e.COMMON;
+         uP.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, uP.BLOCK_ID_MAPPINGS = void 0, uP.DEFAULT_MOB_TYPE = "Draugr Zombie", uP.DEFAULT_CHEST_QUALITY = Kw.f.COMMON;
```

#### 807. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9408` → after: `L9408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9408) · [Before (L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9408)

```diff
-             const iI = new pI.g(2 * II + 1, [-II, -II]);
+             const Uw = new Fw.f(2 * ww + 1, [-ww, -ww]);
```

#### 808. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9417` → after: `L9417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9417) · [Before (L9417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9417)

```diff
-             this.Fx = iI, this.seed = pI, this.blockMetadata = mI, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             this.ft = Uw, this.seed = Fw, this.blockMetadata = uw, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
```

#### 809. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9560-L9561` → after: `L9560-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9560-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9560-L9561) · [Before (L9560-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9560-L9561)

```diff
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((II => mI[II].id)), this.maxTreeRadius = II.maxTreeRadius, this.Fx <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.Fx <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
+               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((ww => uw[ww].id)), this.maxTreeRadius = ww.maxTreeRadius, this.ft <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
+             if (this.ft <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
```

#### 810. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9635` → after: `L9635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9635) · [Before (L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9635)

```diff
-               if (II.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${II.radius} for canopy type "${rI}" is larger than tree radius ${this.maxTreeRadius}`)
+               if (ww.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${ww.radius} for canopy type "${Dw}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 811. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9639-L9640` → after: `L9639-L9640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9639-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9639-L9640) · [Before (L9639-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9639-L9640)

```diff
-             for (const rI of II.biomeSelector.um) rI.biome.treeMinDist && (gI = Math.min(gI, rI.biome.treeMinDist), wI = Math.max(wI, rI.biome.treeMinDist));
-             this.treePointGen = new rI.b("tree", 6, !0, !1, pI, 300, iI, {
+             for (const Dw of ww.biomeSelector.uu) Dw.biome.treeMinDist && (pw = Math.min(pw, Dw.biome.treeMinDist), ow = Math.max(ow, Dw.biome.treeMinDist));
+             this.treePointGen = new Dw.c("tree", 6, !0, !1, Fw, 300, Uw, {
```

#### 812. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9648-L9649` → after: `L9648-L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9648-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9648-L9649) · [Before (L9648-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9648-L9649)

```diff
-             for (let eI = II - this.maxTreeRadius; eI < II + this.Fx + this.maxTreeRadius; eI++)
-               for (let II = JI - this.maxTreeRadius; II < JI + this.Fx + this.maxTreeRadius; II++) {
+             for (let Qw = ww - this.maxTreeRadius; Qw < ww + this.ft + this.maxTreeRadius; Qw++)
+               for (let ww = Pw - this.maxTreeRadius; ww < Pw + this.ft + this.maxTreeRadius; ww++) {
```

#### 813. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9653` → after: `L9653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9653) · [Before (L9653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9653)

```diff
-                   if (JI.getTotalTreeChance() <= 0 && console.error("Biome", JI, "has 0 total tree chance"), iI.getOrGenerate(eI, II, mI.g.WaterHeight) !== EI.o) continue;
+                   if (Pw.getTotalTreeChance() <= 0 && console.error("Biome", Pw, "has 0 total tree chance"), Uw.getOrGenerate(Qw, ww, uw.g.WaterHeight) !== jw.n) continue;
```

#### 814. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9655` → after: `L9655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9655) · [Before (L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9655)

```diff
-                   if (wI.d.isInCave(eI, pI, II, rI)) continue;
+                   if (ow.c.isInCave(Qw, Fw, ww, Dw)) continue;
```

#### 815. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9657-L9658` → after: `L9657-L9658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9657-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9657-L9658) · [Before (L9657-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9657-L9658)

```diff
-                   if (CI.c.isNearFixedPointPrefab(eI, II, MI)) continue;
-                   const PI = new kI.j(`${eI}${II}${this.seed}treeHeight`),
+                   if (qw.d.isNearFixedPointPrefab(Qw, ww, Lw)) continue;
+                   const hw = new ew.j(`${Qw}${ww}${this.seed}treeHeight`),
```

#### 816. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9667` → after: `L9667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9667) · [Before (L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9667)

```diff
-                       if (iI.getOrGenerate(0 === XI ? eI + JI : eI, 0 === XI ? II : II + JI, mI.g.GroundHeight) !== pI) {
+                       if (Uw.getOrGenerate(0 === gw ? Qw + Pw : Qw, 0 === gw ? ww : ww + Pw, uw.g.GroundHeight) !== Fw) {
```

#### 817. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9688-L9689` → after: `L9688-L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9688-L9689) · [Before (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9688-L9689)

```diff
-               mI = null !== (iI = rI.minHeight) && void 0 !== iI ? iI : this.minTreeHeight,
-               EI = null !== (pI = rI.maxHeight) && void 0 !== pI ? pI : this.maxTreeHeight;
+               uw = null !== (Uw = Dw.minHeight) && void 0 !== Uw ? Uw : this.minTreeHeight,
+               jw = null !== (Fw = Dw.maxHeight) && void 0 !== Fw ? Fw : this.maxTreeHeight;
```

#### 818. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9704` → after: `L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9704) · [Before (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9704)

```diff
-               const rI = new kI.j(`${mI.treeX}|${mI.treeZ}|${mI.trunkBase}|tree`);
+               const Dw = new ew.j(`${uw.treeX}|${uw.treeZ}|${uw.trunkBase}|tree`);
```

#### 819. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9722` → after: `L9722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9722) · [Before (L9722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9722)

```diff
-                 rI >= JI && rI < JI + this.Fx && mI >= iI && mI < iI + this.Fx && gI >= pI && gI < pI + this.Fx && II.set(rI - JI, mI - iI, gI - pI, EI)
+                 Dw >= Pw && Dw < Pw + this.ft && uw >= Uw && uw < Uw + this.ft && pw >= Fw && pw < Fw + this.ft && ww.set(Dw - Pw, uw - Uw, pw - Fw, jw)
```

#### 820. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9726` → after: `L9726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9726) · [Before (L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9726)

```diff
-               for (let II = -1; II < xI - 1; II++) kI(0 === rI.vineDir ? gI + II : gI, MI, 0 === rI.vineDir ? wI : wI + II);
+               for (let ww = -1; ww < tw - 1; ww++) ew(0 === Dw.vineDir ? pw + ww : pw, Lw, 0 === Dw.vineDir ? ow : ow + ww);
```

#### 821. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9751` → after: `L9751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9751) · [Before (L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9751)

```diff
-               DI = Math.min(eI, iI + this.Fx - 1);
+               Ew = Math.min(Qw, Uw + this.ft - 1);
```

#### 822. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9754` → after: `L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9754) · [Before (L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9754)

```diff
-               XI = Math.min(EI + xI.radius, JI + this.Fx - 1);
+               gw = Math.min(jw + tw.radius, Pw + this.ft - 1);
```

#### 823. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9757` → after: `L9757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9757) · [Before (L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9757)

```diff
-               qI = Math.min(gI + xI.radius, pI + this.Fx - 1);
+               nw = Math.min(pw + tw.radius, Fw + this.ft - 1);
```

#### 824. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9832` → after: `L9832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9832) · [Before (L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9832)

```diff
-               if (DI !== eJ.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${DI}`);
+               if (Ew !== hP.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Ew}`);
```

#### 825. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9839-L9841` → after: `L9839-L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9839-L9841) · [Before (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9839-L9841)

```diff
-             const EI = JI + this.Fx,
-               gI = iI + this.Fx,
-               wI = pI + this.Fx,
+             const jw = Pw + this.ft,
+               pw = Uw + this.ft,
+               ow = Fw + this.ft,
```

#### 826. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9867` → after: `L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9867) · [Before (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9867)

```diff
-             const JI = this.Fx >> 1,
+             const Pw = this.ft >> 1,
```

#### 827. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9889` → after: `L9889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9889) · [Before (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9889)

```diff
-         var LJ = iI(56667);
+         var gP = Uw(55904);
```

#### 828. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9893` → after: `L9893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9893) · [Before (L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9893)

```diff
-             this.biomeSelector = II, this.noWaterHeightmapGenerator = JI, this.hydrology = iI, this.lakeRadiusNoiseModifier = mI, this.seed = EI, this.needOutsideWaterDist = wI, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = ww, this.noWaterHeightmapGenerator = Pw, this.hydrology = Uw, this.lakeRadiusNoiseModifier = uw, this.seed = jw, this.needOutsideWaterDist = ow, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 829. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9903` → after: `L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9903) · [Before (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9903)

```diff
-               if ((0, pI.H)(xI, II, JI) > mI) continue;
+               if ((0, Fw.L)(tw, ww, Pw) > uw) continue;
```

#### 830. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9907` → after: `L9907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9907) · [Before (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9907)

```diff
-               const rI = (0, pI.F)(iI.origin, II, JI),
+               const Dw = (0, Fw.I)(Uw.origin, ww, Pw),
```

#### 831. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9924` → after: `L9924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9924) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9924)

```diff
-             if (!(0, uI.G)(JI)) return JI.lake;
+             if (!(0, Kw.C)(Pw)) return Pw.lake;
```

#### 832. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9937` → after: `L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9937) · [Before (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9937)

```diff
-             } = this, mI = new kI.j(`${II[0]}|${II[1]}${this.seed}oasisLake`), EI = this.hydrology.getHydrologyWaterGenInfo(II[0], II[1]), gI = Math.floor(EI.distFromWater - EI.waterRadius - rI);
+             } = this, uw = new ew.j(`${ww[0]}|${ww[1]}${this.seed}oasisLake`), jw = this.hydrology.getHydrologyWaterGenInfo(ww[0], ww[1]), pw = Math.floor(jw.distFromWater - jw.waterRadius - Dw);
```

#### 833. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9957` → after: `L9957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9957) · [Before (L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9957)

```diff
-             this.biomeSelector = II, this.noWaterHeightmapGenerator = JI, this.needOutsideWaterBodyDist = EI, this.Yr = wI, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = ww, this.noWaterHeightmapGenerator = Pw, this.needOutsideWaterBodyDist = jw, this.CD = ow, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 834. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9969` → after: `L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9969) · [Before (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9969)

```diff
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, hJ || (hJ = new LJ.e("water cells", gI ? 800 : 60, 6e4)), this.waterBodyInfos = hJ.partition();
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, aP || (aP = new gP.c("water cells", pw ? 800 : 60, 6e4)), this.waterBodyInfos = aP.partition();
```

#### 835. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9971` → after: `L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9971) · [Before (L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9971)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - MI, this.seed = iI, this.lakeRadiusNoiseModifier = new pI.i([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - Lw, this.seed = Uw, this.lakeRadiusNoiseModifier = new Fw.j([{
```

#### 836. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9977` → after: `L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9977) · [Before (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9977)

```diff
-             }], `${iI}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, pI.A)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new HJ(II, JI, this, this.lakeRadiusNoiseModifier, iI, rI, EI, gI)
+             }], `${Uw}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, Fw.D)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new nP(ww, Pw, this, this.lakeRadiusNoiseModifier, Uw, Dw, jw, pw)
```

#### 837. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9981` → after: `L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9981) · [Before (L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9981)

```diff
-             if (!this.Yr) return yJ(this.needOutsideWaterBodyDist);
+             if (!this.CD) return dP(this.needOutsideWaterBodyDist);
```

#### 838. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9985` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9985) · [Before (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L9985)

```diff
-             return null === rI || KJ(pI) <= KJ(rI) ? pI : rI
+             return null === Dw || lP(Fw) <= lP(Dw) ? Fw : Dw
```

#### 839. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10011` → after: `L10011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10011) · [Before (L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10011)

```diff
-                 Ru: II,
+                 rK: ww,
```

#### 840. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10014` → after: `L10014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10014) · [Before (L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10014)

```diff
-               } = (0, pI.y)(iI, rI.origin, rI.downhill.origin);
+               } = (0, Fw.z)(Uw, Dw.origin, Dw.downhill.origin);
```

#### 841. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10026` → after: `L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10026) · [Before (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10026)

```diff
-                 Ru: II,
+                 rK: ww,
```

#### 842. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10029` → after: `L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10029) · [Before (L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10029)

```diff
-               } = (0, pI.y)(iI, kI.origin, rI.origin), PI = Math.floor(II);
+               } = (0, Fw.z)(Uw, ew.origin, Dw.origin), hw = Math.floor(ww);
```

#### 843. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10050` → after: `L10050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10050) · [Before (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10050)

```diff
-                 EI *= mI.lakeRadius / this.lakeSettings.maxRadius, kI = mI.lakeRadius - EI, iI = (0, pI.F)(rI.origin, II, JI) - kI
+                 jw *= uw.lakeRadius / this.lakeSettings.maxRadius, ew = uw.lakeRadius - jw, Uw = (0, Fw.I)(Dw.origin, ww, Pw) - ew
```

#### 844. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10064` → after: `L10064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10064) · [Before (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10064)

```diff
-                 const iI = (0, pI.F)(rI.origin, II, JI),
+                 const Uw = (0, Fw.I)(Dw.origin, ww, Pw),
```

#### 845. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10091` → after: `L10091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10091) · [Before (L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10091)

```diff
-             if (!(0, uI.G)(iI)) return this.lastReadInfo.cellX = II, this.lastReadInfo.cellZ = JI, this.lastReadInfo.info = iI, iI;
+             if (!(0, Kw.C)(Uw)) return this.lastReadInfo.cellX = ww, this.lastReadInfo.cellZ = Pw, this.lastReadInfo.info = Uw, Uw;
```

#### 846. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10155` → after: `L10155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10155) · [Before (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10155)

```diff
-             return -1 !== rI ? pI : null
+             return -1 !== Dw ? Fw : null
```

#### 847. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10160` → after: `L10160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10160) · [Before (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10160)

```diff
-               rI = new kI.j(`${II}${JI}${this.seed}riverCell`);
+               Dw = new ew.j(`${ww}${Pw}${this.seed}riverCell`);
```

#### 848. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10200-L10203` → after: `L10200-L10203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10200-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10200-L10203) · [Before (L10200-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10200-L10203)

```diff
-           qm: 40,
-           Tr: -85,
-           dr: -85,
-           hm: .5
+           Qu: 40,
+           xD: -85,
+           GD: -85,
+           hu: .5
```

#### 849. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10207-L10210` → after: `L10207-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10207-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10207-L10210) · [Before (L10207-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10207-L10210)

```diff
-           qm: 13,
-           Tr: -100,
-           dr: -85,
-           hm: .28
+           Qu: 13,
+           xD: -100,
+           GD: -85,
+           hu: .28
```

#### 850. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10214-L10217` → after: `L10214-L10217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10214-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10214-L10217) · [Before (L10214-L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10214-L10217)

```diff
-           qm: 10,
-           Tr: -100,
-           dr: -75,
-           hm: .4
+           Qu: 10,
+           xD: -100,
+           GD: -75,
+           hu: .4
```

#### 851. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10221-L10224` → after: `L10221-L10224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10221-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10221-L10224) · [Before (L10221-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10221-L10224)

```diff
-           qm: 5,
-           Tr: -80,
-           dr: 15,
-           hm: .5
+           Qu: 5,
+           xD: -80,
+           GD: 15,
+           hu: .5
```

#### 852. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10228-L10231` → after: `L10228-L10231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10228-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10228-L10231) · [Before (L10228-L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10228-L10231)

```diff
-           qm: 4,
-           Tr: -60,
-           dr: 40,
-           hm: .5
+           Qu: 4,
+           xD: -60,
+           GD: 40,
+           hu: .5
```

#### 853. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10235-L10236` → after: `L10235-L10236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10235-L10236) · [Before (L10235-L10236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10235-L10236)

```diff
-             this.seed = JI, this.Fx = iI, this.Xm = void 0, this.Xm = pI.map((pI => {
-               const mI = new rI.b("ore", pI.qm, !1, !0, `${JI}${pI.blockName}`, 20, iI, null, !0);
+             this.seed = Pw, this.ft = Uw, this.tu = void 0, this.tu = Fw.map((Fw => {
+               const uw = new Dw.c("ore", Fw.Qu, !1, !0, `${Pw}${Fw.blockName}`, 20, Uw, null, !0);
```

#### 854. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10238` → after: `L10238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10238) · [Before (L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10238)

```diff
-                 XE: (0, uI.F)(pI.blockName, II),
+                 Kj: (0, Kw.A)(Fw.blockName, ww),
```

#### 855. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10240-L10243` → after: `L10240-L10243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10240-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10240-L10243) · [Before (L10240-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10240-L10243)

```diff
-                 qm: pI.qm,
-                 Tr: pI.Tr,
-                 dr: pI.dr,
-                 hm: pI.hm,
+                 Qu: Fw.Qu,
+                 xD: Fw.xD,
+                 GD: Fw.GD,
+                 hu: Fw.hu,
```

#### 856. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10250-L10253` → after: `L10250-L10253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10250-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10250-L10253) · [Before (L10250-L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10250-L10253)

```diff
-               rI = new kI.j(`${II}${JI}${this.seed}oreExists`);
-             for (const mI of this.Xm) {
-               const EI = mI.pointGenerator.getPointsAroundPoint(II + this.Fx / 2, JI + this.Fx / 2),
-                 gI = II + this.Fx + mI.radius,
+               Dw = new ew.j(`${ww}${Pw}${this.seed}oreExists`);
+             for (const uw of this.tu) {
+               const jw = uw.pointGenerator.getPointsAroundPoint(ww + this.ft / 2, Pw + this.ft / 2),
+                 pw = ww + this.ft + uw.radius,
```

#### 857. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10255` → after: `L10255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10255) · [Before (L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10255)

```diff
-                 MI = JI + this.Fx + mI.radius,
+                 Lw = Pw + this.ft + uw.radius,
```

#### 858. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10259-L10260` → after: `L10259-L10260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10259-L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10259-L10260) · [Before (L10259-L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10259-L10260)

```diff
-                 const EI = new kI.j(`${xI[0]}${xI[1]}${this.seed}ore`),
-                   eI = Math.floor(EI.next() * (mI.dr + 1 - mI.Tr)) + mI.Tr,
+                 const jw = new ew.j(`${tw[0]}${tw[1]}${this.seed}ore`),
+                   Qw = Math.floor(jw.next() * (uw.GD + 1 - uw.xD)) + uw.xD,
```

#### 859. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10262` → after: `L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10262) · [Before (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10262)

```diff
-                   DI = Math.min(II + this.Fx - 1, xI[0] + mI.radius),
+                   Ew = Math.min(ww + this.ft - 1, tw[0] + uw.radius),
```

#### 860. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10264` → after: `L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10264) · [Before (L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10264)

```diff
-                   XI = Math.min(JI + this.Fx - 1, xI[1] + mI.radius);
+                   gw = Math.min(Pw + this.ft - 1, tw[1] + uw.radius);
```

#### 861. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10267` → after: `L10267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10267) · [Before (L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10267)

```diff
-                     (0, pI.C)(xI, II, JI) > mI.radius || (rI.next() >= mI.hm || iI.push(II, eI, JI, mI.XE))
+                     (0, Fw.F)(tw, ww, Pw) > uw.radius || (Dw.next() >= uw.hu || Uw.push(ww, Qw, Pw, uw.Kj))
```

#### 862. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10274` → after: `L10274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10274) · [Before (L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10274)

```diff
-             const wI = iI + this.Fx,
+             const ow = Uw + this.ft,
```

#### 863. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10288` → after: `L10288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10288) · [Before (L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10288)

```diff
-         var CJ = iI(56672);
+         var MP = Uw(55910);
```

#### 864. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10298-L10299` → after: `L10298-L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10298-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10298-L10299) · [Before (L10298-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10298-L10299)

```diff
-             Jm: iI,
-             gm: pI,
+             XD: Uw,
+             Uu: Fw,
```

#### 865. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10309) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10309)

```diff
-           return iI.zr && pI.push({
+           return Uw.JD && Fw.push({
```

#### 866. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10311-L10312` → after: `L10311-L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10311-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10311-L10312) · [Before (L10311-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10311-L10312)

```diff
-             XE: II[JI].id
-           }), iI.Br && pI.push({
+             Kj: ww[Pw].id
+           }), Uw.VD && Fw.push({
```

#### 867. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10314` → after: `L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10314) · [Before (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10314)

```diff
-             XE: II[`${JI}|meta|rot2|side`].id
+             Kj: ww[`${Pw}|meta|rot2|side`].id
```

#### 868. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10317` → after: `L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10317) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10317)

```diff
-             XE: II[`${JI}|meta|rot4|side`].id
+             Kj: ww[`${Pw}|meta|rot4|side`].id
```

#### 869. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10320` → after: `L10320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10320) · [Before (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10320)

```diff
-             XE: II[`${JI}|meta|rot1|side`].id
+             Kj: ww[`${Pw}|meta|rot1|side`].id
```

#### 870. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10323-L10324` → after: `L10323-L10324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10323-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10323-L10324) · [Before (L10323-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10323-L10324)

```diff
-             XE: II[`${JI}|meta|rot3|side`].id
-           }), iI.Im && pI.push({
+             Kj: ww[`${Pw}|meta|rot3|side`].id
+           }), Uw.rD && Fw.push({
```

#### 871. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10326` → after: `L10326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10326) · [Before (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10326)

```diff
-             XE: II[`${JI}|meta|rot1|top`].id
+             Kj: ww[`${Pw}|meta|rot1|top`].id
```

#### 872. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10335-L10337` → after: `L10335-L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10335-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10335-L10337) · [Before (L10335-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10335-L10337)

```diff
-                 zr: !0,
-                 Br: !0,
-                 Im: !0
+                 JD: !0,
+                 VD: !0,
+                 rD: !0
```

#### 873. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10340-L10343` → after: `L10340-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10340-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10340-L10343) · [Before (L10340-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10340-L10343)

```diff
-               im: .8,
-               pm: 0,
-               Jm: .12,
-               gm: .25,
+               ND: .8,
+               bD: 0,
+               XD: .12,
+               Uu: .25,
```

#### 874. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10349-L10351` → after: `L10349-L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10349-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10349-L10351) · [Before (L10349-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10349-L10351)

```diff
-                 zr: !0,
-                 Br: !0,
-                 Im: !1
+                 JD: !0,
+                 VD: !0,
+                 rD: !1
```

#### 875. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10354-L10356` → after: `L10354-L10356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10354-L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10354-L10356) · [Before (L10354-L10356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10354-L10356)

```diff
-               im: .7,
-               pm: 2,
-               Jm: .58
+               ND: .7,
+               bD: 2,
+               XD: .58
```

#### 876. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10359` → after: `L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10359) · [Before (L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10359)

```diff
-             const iI = JI.rm;
+             const Uw = Pw.wu;
```

#### 877. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10363-L10365` → after: `L10363-L10365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10363-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10363-L10365) · [Before (L10363-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10363-L10365)

```diff
-                 zr: JI.zr,
-                 Br: JI.Br,
-                 Im: JI.Im
+                 JD: Pw.JD,
+                 VD: Pw.VD,
+                 rD: Pw.rD
```

#### 878. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10368-L10373` → after: `L10368-L10373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10368-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10368-L10373) · [Before (L10368-L10373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10368-L10373)

```diff
-               im: JI.im,
-               pm: JI.pm,
-               Jm: JI.Jm,
-               gm: null === iI || void 0 === iI ? void 0 : iI.gm,
-               shallowClusterY: null === iI || void 0 === iI ? void 0 : iI.wm,
-               deepClusterY: null === iI || void 0 === iI ? void 0 : iI.Mm
+               ND: Pw.ND,
+               bD: Pw.bD,
+               XD: Pw.XD,
+               Uu: null === Uw || void 0 === Uw ? void 0 : Uw.Uu,
+               shallowClusterY: null === Uw || void 0 === Uw ? void 0 : Uw.Fu,
+               deepClusterY: null === Uw || void 0 === Uw ? void 0 : Uw.Du
```

#### 879. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10399` → after: `L10399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10399) · [Before (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10399)

```diff
-               II - mI.floorY + 1 < rI || EI.push(II === mI.ceilingY ? mI : {
+               ww - uw.floorY + 1 < Dw || jw.push(ww === uw.ceilingY ? uw : {
```

#### 880. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10409` → after: `L10409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10409) · [Before (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10409)

```diff
-             this.heightmapVals = II, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new pI.o(new fJ(JI)), this.decoratableCavesCache = new pI.o(new sJ(JI, II, iI, rI))
+             this.heightmapVals = ww, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new Fw.q(new GP(Pw)), this.decoratableCavesCache = new Fw.q(new vP(Pw, ww, Uw, Dw))
```

#### 881. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10434` → after: `L10434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10434) · [Before (L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10434)

```diff
-             SJ(II + wI.offset[0], JI + wI.offset[1], iI + wI.offset[2], mI) && (wI.offset === FJ ? EI = wI : gI.push(wI))
+             yP(ww + ow.offset[0], Pw + ow.offset[1], Uw + ow.offset[2], uw) && (ow.offset === mP ? jw = ow : pw.push(ow))
```

#### 882. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10436` → after: `L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10436) · [Before (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10436)

```diff
-           return null !== EI ? EI : 0 === gI.length ? null : gI[Math.floor(rI * gI.length)]
+           return null !== jw ? jw : 0 === pw.length ? null : pw[Math.floor(Dw * pw.length)]
```

#### 883. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10441` → after: `L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10441) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10441)

```diff
-             this.Fx = JI, this.seed = iI, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.ft = Pw, this.seed = Uw, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 884. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10447` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10447) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10447)

```diff
-               if (!Number.isInteger(rI.clusterBoxSize) || rI.clusterBoxSize < 2 || rI.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${rI.seedPrefix}" has invalid clusterBoxSize (${rI.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(Dw.clusterBoxSize) || Dw.clusterBoxSize < 2 || Dw.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${Dw.seedPrefix}" has invalid clusterBoxSize (${Dw.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 885. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10449` → after: `L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10449) · [Before (L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10449)

```diff
-               II > EI && (EI = II), gI += Math.max(rI.Jm, null !== (wI = rI.gm) && void 0 !== wI ? wI : rI.Jm)
+               ww > jw && (jw = ww), pw += Math.max(Dw.XD, null !== (ow = Dw.Uu) && void 0 !== ow ? ow : Dw.XD)
```

#### 886. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10451-L10452` → after: `L10451-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10451-L10452) · [Before (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10451-L10452)

```diff
-             if (gI > 1) throw new Error(`Cave decoration cluster chances sum to ${gI} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new rI.b("caveDeco", 10, !1, !0, iI, 4, JI, null, !0), this.pointsGen.assertReachableFromChunkCentre(JI, EI), this.configs = mI, this.maxHalfBox = EI
+             if (pw > 1) throw new Error(`Cave decoration cluster chances sum to ${pw} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             this.pointsGen = new Dw.c("caveDeco", 10, !1, !0, Uw, 4, Pw, null, !0), this.pointsGen.assertReachableFromChunkCentre(Pw, jw), this.configs = uw, this.maxHalfBox = jw
```

#### 887. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10456` → after: `L10456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10456) · [Before (L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10456)

```diff
-               mI = this.Fx,
+               uw = this.ft,
```

#### 888. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10473` → after: `L10473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10473) · [Before (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10473)

```diff
-             for (const gI of mI) gI.y >= iI && gI.y < EI && II.set(gI.x - JI, gI.y - iI, gI.z - pI, gI.XE)
+             for (const pw of uw) pw.y >= Uw && pw.y < jw && ww.set(pw.x - Pw, pw.y - Uw, pw.z - Fw, pw.Kj)
```

#### 889. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10478` → after: `L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478) · [Before (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10478)

```diff
-             const MI = new kI.j(`${this.seed}|${II}|${JI}|cluster`),
+             const Lw = new ew.j(`${this.seed}|${ww}|${Pw}|cluster`),
```

#### 890. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10492` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10492) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10492)

```diff
-             if (this.scatterClusterCells(II, DI, JI, XI, EI, MI, HI), !(HI.length < XI.pm))
+             if (this.scatterClusterCells(ww, Ew, Pw, gw, jw, Lw, Ww), !(Ww.length < gw.bD))
```

#### 891. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10498` → after: `L10498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10498) · [Before (L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10498)

```diff
-               im: wI,
+               ND: ow,
```

#### 892. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10518` → after: `L10518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10518) · [Before (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10518)

```diff
-                     XE: HI.XE
+                     Kj: Ww.Kj
```

#### 893. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10532` → after: `L10532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10532) · [Before (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10532)

```diff
-             this.prefabGenerator = pI, this.seed = void 0, this.Fx = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
+             this.prefabGenerator = Fw, this.seed = void 0, this.ft = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
```

#### 894. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10535` → after: `L10535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10535) · [Before (L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10535)

```diff
-             if (iI + this.Fx <= EI.r.bedrockLevel) return {
+             if (Uw + this.ft <= jw.q.bedrockLevel) return {
```

#### 895. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10538` → after: `L10538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10538) · [Before (L10538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10538)

```diff
-             const qI = new xI.c,
+             const nw = new tw.b,
```

#### 896. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10542-L10544` → after: `L10542-L10544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10542-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10542-L10544) · [Before (L10542-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10542-L10544)

```diff
-             if (ZI >= iI && hI < iI + this.Fx)
-               for (let pI = JI; pI < JI + this.Fx; pI++)
-                 for (let wI = rI; wI < rI + this.Fx; wI++) {
+             if (aw >= Uw && sw < Uw + this.ft)
+               for (let Fw = Pw; Fw < Pw + this.ft; Fw++)
+                 for (let ow = Dw; ow < Dw + this.ft; ow++) {
```

#### 897. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10548` → after: `L10548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10548) · [Before (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10548)

```diff
-                   if (xI >= iI && xI < iI + this.Fx) {
+                   if (tw >= Uw && tw < Uw + this.ft) {
```

#### 898. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10553-L10555` → after: `L10553-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10553-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10553-L10555) · [Before (L10553-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10553-L10555)

```diff
-             if (ZI + 1 >= iI && hI - 4 < iI + this.Fx)
-               for (let pI = JI; pI < JI + this.Fx; pI++)
-                 for (let EI = rI; EI < rI + this.Fx; EI++) {
+             if (aw + 1 >= Uw && sw - 4 < Uw + this.ft)
+               for (let Fw = Pw; Fw < Pw + this.ft; Fw++)
+                 for (let jw = Dw; jw < Dw + this.ft; jw++) {
```

#### 899. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10559` → after: `L10559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10559) · [Before (L10559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10559)

```diff
-                     xI = Math.min(uI, iI + this.Fx);
+                     tw = Math.min(Kw, Uw + this.ft);
```

#### 900. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10567-L10568` → after: `L10567-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568) · [Before (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568)

```diff
-               for (let iI = Math.max(rI - 4, 0); iI < Math.min(rI, this.Fx); iI++) II.set(JI, iI, mI, this.dirtId);
-               rI >= 0 && rI < this.Fx && II.set(JI, rI, mI, this.grassBlockId)
+               for (let Uw = Math.max(Dw - 4, 0); Uw < Math.min(Dw, this.ft); Uw++) ww.set(Pw, Uw, uw, this.dirtId);
+               Dw >= 0 && Dw < this.ft && ww.set(Pw, Dw, uw, this.grassBlockId)
```

#### 901. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10572-L10573` → after: `L10572-L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10572-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10572-L10573) · [Before (L10572-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10572-L10573)

```diff
-               for (let EI = JI; EI < JI + this.Fx; EI++)
-                 for (let wI = rI; wI < rI + this.Fx; wI++) {
+               for (let jw = Pw; jw < Pw + this.ft; jw++)
+                 for (let ow = Dw; ow < Dw + this.ft; ow++) {
```

#### 902. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10576` → after: `L10576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10576) · [Before (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10576)

```diff
-                     xI = Math.min(uI - 4, iI + this.Fx),
+                     tw = Math.min(Kw - 4, Uw + this.ft),
```

#### 903. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10581` → after: `L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581) · [Before (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10581)

```diff
-                     II.set(EI - JI, pI - iI, wI - rI, 0 !== mI ? mI : MI)
+                     ww.set(jw - Pw, Fw - Uw, ow - Dw, 0 !== uw ? uw : Lw)
```

#### 904. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10585-L10587` → after: `L10585-L10587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10585-L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10585-L10587) · [Before (L10585-L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10585-L10587)

```diff
-             if (ZI - 4 >= iI && this.oreGenerator.addOresToChunk(II, JI, iI, rI, 4, gI, PI), ZI >= iI && (wI.d.addCavesToChunk(II, JI, iI, rI, gI, eI), dJ.addCaveDecorationsToChunk(II, JI, iI, rI, this.Fx, XI)), EI.r.bedrockLevel >= iI && EI.r.bedrockLevel < iI + this.Fx)
-               for (let pI = JI; pI < JI + this.Fx; pI++)
-                 for (let mI = rI; mI < rI + this.Fx; mI++) II.set(pI - JI, EI.r.bedrockLevel - iI, mI - rI, this.bedrockId);
+             if (aw - 4 >= Uw && this.oreGenerator.addOresToChunk(ww, Pw, Uw, Dw, 4, pw, hw), aw >= Uw && (ow.c.addCavesToChunk(ww, Pw, Uw, Dw, pw, Qw), OP.addCaveDecorationsToChunk(ww, Pw, Uw, Dw, this.ft, gw)), jw.q.bedrockLevel >= Uw && jw.q.bedrockLevel < Uw + this.ft)
+               for (let Fw = Pw; Fw < Pw + this.ft; Fw++)
+                 for (let uw = Dw; uw < Dw + this.ft; uw++) ww.set(Fw - Pw, jw.q.bedrockLevel - Uw, uw - Dw, this.bedrockId);
```

#### 905. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10591-L10593` → after: `L10591-L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10591-L10593) · [Before (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10591-L10593)

```diff
-                 EI = Math.min(JI + this.Fx - 1, mI.maxX),
-                 gI = Math.min(iI + this.Fx - 1, mI.dr),
-                 wI = Math.min(rI + this.Fx - 1, mI.maxZ);
+                 jw = Math.min(Pw + this.ft - 1, uw.maxX),
+                 pw = Math.min(Uw + this.ft - 1, uw.GD),
+                 ow = Math.min(Dw + this.ft - 1, uw.maxZ);
```

#### 906. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10595` → after: `L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595) · [Before (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10595)

```diff
-                 for (let EI = Math.max(iI, mI.Tr); EI <= gI; EI++)
+                 for (let jw = Math.max(Uw, uw.xD); jw <= pw; jw++)
```

#### 907. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10608-L10609` → after: `L10608-L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10608-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10608-L10609) · [Before (L10608-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10608-L10609)

```diff
-               for (let iI = Math.max(mI, 0); iI < Math.min(EI, this.Fx); iI++) II.set(JI, iI, rI, this.spanWaterId);
-               if (EI >= 0 && EI < this.Fx) {
+               for (let Uw = Math.max(uw, 0); Uw < Math.min(jw, this.ft); Uw++) ww.set(Pw, Uw, Dw, this.spanWaterId);
+               if (jw >= 0 && jw < this.ft) {
```

#### 908. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10615-L10617` → after: `L10615-L10617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10615-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10615-L10617) · [Before (L10615-L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10615-L10617)

```diff
-             if (this.addSurfaceBlocks(II, iI, HI.lilyPads), KI && ZI >= iI && hI < iI + this.Fx)
-               for (let wI = JI; wI < JI + this.Fx; wI++)
-                 for (let MI = rI; MI < rI + this.Fx; MI++) {
+             if (this.addSurfaceBlocks(ww, Uw, Ww.lilyPads), Aw && aw >= Uw && sw < Uw + this.ft)
+               for (let ow = Pw; ow < Pw + this.ft; ow++)
+                 for (let Lw = Dw; Lw < Dw + this.ft; Lw++) {
```

#### 909. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10620` → after: `L10620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10620) · [Before (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10620)

```diff
-                   if (uI !== EI.o && xI >= iI && xI < iI + this.Fx)
+                   if (Kw !== jw.n && tw >= Uw && tw < Uw + this.ft)
```

#### 910. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10624` → after: `L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10624) · [Before (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10624)

```diff
-                       if ((0, pI.H)(mI, wI, MI) < 100) nI === mI[0] && FI === mI[1] || (nI = mI[0], FI = mI[1], NI = new kI.j(`${this.seed}${nI}${FI}`).next() < .3 ? this.chalkId : this.clayId), II.set(wI - JI, xI - iI, MI - rI, NI), xI - 1 >= iI && II.set(wI - JI, xI - 1 - iI, M … [truncated]
+                       if ((0, Fw.L)(uw, ow, Lw) < 100) Hw === uw[0] && Mw === uw[1] || (Hw = uw[0], Mw = uw[1], mw = new ew.j(`${this.seed}${Hw}${Mw}`).next() < .3 ? this.chalkId : this.clayId), ww.set(ow - Pw, tw - Uw, Lw - Dw, mw), tw - 1 >= Uw && ww.set(ow - Pw, tw - 1 - Uw, L … [truncated]
```

#### 911. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10633-L10636` → after: `L10633-L10636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10633-L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10633-L10636) · [Before (L10633-L10636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10633-L10636)

```diff
-               for (let mI = JI; mI < JI + this.Fx; mI++)
-                 for (let EI = iI; EI < iI + this.Fx; EI++)
-                   for (let gI = rI; gI < rI + this.Fx; gI++) {
-                     const wI = CI.c.getBlockFromFixedPointPrefab(mI, EI, gI, pI);
+               for (let uw = Pw; uw < Pw + this.ft; uw++)
+                 for (let jw = Uw; jw < Uw + this.ft; jw++)
+                   for (let pw = Dw; pw < Dw + this.ft; pw++) {
+                     const ow = qw.d.getBlockFromFixedPointPrefab(uw, jw, pw, Fw);
```

#### 912. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10657` → after: `L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10657) · [Before (L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10657)

```diff
-               rI >= 0 && rI < this.Fx && II.set(iI[pI], rI, iI[pI + 2], iI[pI + 3])
+               Dw >= 0 && Dw < this.ft && ww.set(Uw[Fw], Dw, Uw[Fw + 2], Uw[Fw + 3])
```

#### 913. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10671` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10671) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10671)

```diff
-             this.Fx = II, this.biomeSelector = JI, this.seed = iI, this.random = new kI.j(""), this.lilyPadId = void 0, this.lilyPadId = pI["Lily Pad"].id
+             this.ft = ww, this.biomeSelector = Pw, this.seed = Uw, this.random = new ew.j(""), this.lilyPadId = void 0, this.lilyPadId = Fw["Lily Pad"].id
```

#### 914. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10681-L10682` → after: `L10681-L10682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10681-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10681-L10682) · [Before (L10681-L10682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10681-L10682)

```diff
-             for (let LI = II; LI < II + this.Fx; LI++)
-               for (let XI = JI; XI < JI + this.Fx; XI++) {
+             for (let Zw = ww; Zw < ww + this.ft; Zw++)
+               for (let gw = Pw; gw < Pw + this.ft; gw++) {
```

#### 915. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10689-L10690` → after: `L10689-L10690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10689-L10690) · [Before (L10689-L10690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10689-L10690)

```diff
-                 if (hI !== EI.o) {
-                   DI = !0, qI < hI && MI.push(ZI, KI, qI + 1, hI, HI.topwaterBlockType), HI.hasScatteredLakes && 1 === iI.getOrGenerate(LI, XI, mI.g.IsLake) && (this.random.reseed(`${LI}|${XI}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(LI, XI, iI) && xI … [truncated]
+                 if (sw !== jw.n) {
+                   Ew = !0, nw < sw && Lw.push(aw, Aw, nw + 1, sw, Ww.topwaterBlockType), Ww.hasScatteredLakes && 1 === Uw.getOrGenerate(Zw, gw, uw.g.IsLake) && (this.random.reseed(`${Zw}|${gw}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(Zw, gw, Uw) && tw … [truncated]
```

#### 916. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10694-L10695` → after: `L10694-L10695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10694-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10694-L10695) · [Before (L10694-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10694-L10695)

```diff
-                 if (HI.hasScatteredLakes && this.isBesideLake(LI, XI, iI) && (this.random.reseed(`${LI}|${XI}|${this.seed}oasisShore`), this.random.next() < .85 && (uI.push(ZI, qI, KI), yI = this.biomeSelector.baseBiome.floraGenerator)), !wI.d.isInCave(LI, qI, XI, pI) && !CI.c.is … [truncated]
-                   for (let iI = qI + 1; iI <= qI + HI.maxFloraHeight; iI += this.Fx) kI.startY = iI, yI.addBiomeFloraToColumn(kI, II, JI, LI, iI, XI, qI)
+                 if (Ww.hasScatteredLakes && this.isBesideLake(Zw, gw, Uw) && (this.random.reseed(`${Zw}|${gw}|${this.seed}oasisShore`), this.random.next() < .85 && (Kw.push(aw, nw, Aw), lw = this.biomeSelector.baseBiome.floraGenerator)), !ow.c.isInCave(Zw, nw, gw, Fw) && !qw.d.is … [truncated]
+                   for (let Uw = nw + 1; Uw <= nw + Ww.maxFloraHeight; Uw += this.ft) ew.startY = Uw, lw.addBiomeFloraToColumn(ew, ww, Pw, Zw, Uw, gw, nw)
```

#### 917. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10708` → after: `L10708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10708) · [Before (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10708)

```diff
-             return iI.getOrGenerate(II + 1, JI, mI.g.WaterHeight) !== EI.o && iI.getOrGenerate(II - 1, JI, mI.g.WaterHeight) !== EI.o && iI.getOrGenerate(II, JI + 1, mI.g.WaterHeight) !== EI.o && iI.getOrGenerate(II, JI - 1, mI.g.WaterHeight) !== EI.o
+             return Uw.getOrGenerate(ww + 1, Pw, uw.g.WaterHeight) !== jw.n && Uw.getOrGenerate(ww - 1, Pw, uw.g.WaterHeight) !== jw.n && Uw.getOrGenerate(ww, Pw + 1, uw.g.WaterHeight) !== jw.n && Uw.getOrGenerate(ww, Pw - 1, uw.g.WaterHeight) !== jw.n
```

#### 918. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10714` → after: `L10714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10714) · [Before (L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10714)

```diff
-             return iI.getOrGenerate(II, JI, mI.g.WaterHeight) !== EI.o && 1 === iI.getOrGenerate(II, JI, mI.g.IsLake)
+             return Uw.getOrGenerate(ww, Pw, uw.g.WaterHeight) !== jw.n && 1 === Uw.getOrGenerate(ww, Pw, uw.g.IsLake)
```

#### 919. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10717` → after: `L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717) · [Before (L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10717)

```diff
-         var QJ = iI(56556);
+         var rP = Uw(55824);
```

#### 920. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10722` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10722) · [Before (L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10722)

```diff
-             if (this.Fx = II, this.hashChunkContents = xI, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.ft = ww, this.hashChunkContents = tw, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 921. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10724` → after: `L10724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10724) · [Before (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10724)

```diff
-               UJ = new LJ.e("chunk columns", II, 4e4)
+               IP = new gP.c("chunk columns", ww, 4e4)
```

#### 922. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10726-L10727` → after: `L10726-L10727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10726-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10727) · [Before (L10726-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10726-L10727)

```diff
-             this.chunkColumnInfos = UJ.partition(), this.caveGenerator = new wI.d(rI, II, JI, null !== (eI = null === MI || void 0 === MI ? void 0 : MI.Rr.Ur) && void 0 !== eI ? eI : "Lava");
-             const hI = new nJ(JI, rI, II, null !== (PI = null === MI || void 0 === MI ? void 0 : MI.Xm) && void 0 !== PI ? PI : [...cJ, ...null !== (DI = null === uI || void 0 === uI ? void 0 : uI.Cm) && void 0 !== DI ? DI : []]),
+             this.chunkColumnInfos = IP.partition(), this.caveGenerator = new ow.c(Dw, ww, Pw, null !== (Qw = null === Lw || void 0 === Lw ? void 0 : Lw.yD.OD) && void 0 !== Qw ? Qw : "Lava");
+             const sw = new qP(Pw, Dw, ww, null !== (hw = null === Lw || void 0 === Lw ? void 0 : Lw.tu) && void 0 !== hw ? hw : [...HP, ...null !== (Ew = null === Kw || void 0 === Kw ? void 0 : Kw.nu) && void 0 !== Ew ? Ew : []]),
```

#### 923. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10729` → after: `L10729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10729) · [Before (L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10729)

```diff
-                 Fx: II,
+                 ft: ww,
```

#### 924. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10737-L10740` → after: `L10737-L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10737-L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737-L10740) · [Before (L10737-L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10737-L10740)

```diff
-               KI = null !== (LI = null === MI || void 0 === MI ? void 0 : MI.um) && void 0 !== LI ? LI : null,
-               yI = null !== (XI = null === uI || void 0 === uI ? void 0 : uI.buildBiomes) && void 0 !== XI ? XI : null,
-               cI = null !== KI ? (0, CJ.i)(KI, ZI) : null !== yI ? this.buildTerrainBiomes(yI, ZI) : (0, CJ.j)(ZI);
-             this.biomeSelector = new CJ.e(this, hI, rI, II, JI, cI), this.treeGenerator = new PJ(this, this.biomeSelector, II, rI, JI), this.fixedPointPrefabTracker = new CI.c(gI, II), this.prefabGenerator = new rJ({
+               Aw = null !== (Zw = null === Lw || void 0 === Lw ? void 0 : Lw.uu) && void 0 !== Zw ? Zw : null,
+               lw = null !== (gw = null === Kw || void 0 === Kw ? void 0 : Kw.buildBiomes) && void 0 !== gw ? gw : null,
+               dw = null !== Aw ? (0, MP.f)(Aw, aw) : null !== lw ? this.buildTerrainBiomes(lw, aw) : (0, MP.i)(aw);
+             this.biomeSelector = new MP.d(this, sw, Dw, ww, Pw, dw), this.treeGenerator = new EP(this, this.biomeSelector, ww, Dw, Pw), this.fixedPointPrefabTracker = new qw.d(pw, ww), this.prefabGenerator = new uP({
```

#### 925. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10742` → after: `L10742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10742) · [Before (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10742)

```diff
-               Fx: II,
+               ft: ww,
```

#### 926. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10746` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10746) · [Before (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10746)

```diff
-                 [mI.p.SURFACE]: {
+                 [uw.l.SURFACE]: {
```

#### 927. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10748` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10748) · [Before (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10748)

```diff
-                     [mI.l.MEDIUM]: {
+                     [uw.k.MEDIUM]: {
```

#### 928. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10751` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10751) · [Before (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10751)

```diff
-                     [mI.l.HIGH]: {
+                     [uw.k.HIGH]: {
```

#### 929. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10754` → after: `L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10754) · [Before (L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10754)

```diff
-                     [mI.l.VERY_HIGH]: {
+                     [uw.k.VERY_HIGH]: {
```

#### 930. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10759` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10759) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10759)

```diff
-                 [mI.p.UNDERGROUND]: {
+                 [uw.l.UNDERGROUND]: {
```

#### 931. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10761` → after: `L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10761) · [Before (L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10761)

```diff
-                     [mI.l.MEDIUM]: {
+                     [uw.k.MEDIUM]: {
```

#### 932. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10764-L10765` → after: `L10764-L10765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10764-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10764-L10765) · [Before (L10764-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10764-L10765)

```diff
-                     [mI.l.HIGH]: null,
-                     [mI.l.VERY_HIGH]: null
+                     [uw.k.HIGH]: null,
+                     [uw.k.VERY_HIGH]: null
```

#### 933. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10770` → after: `L10770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10770) · [Before (L10770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10770)

```diff
-             }), this.noWaterHeightmapGenerator = new QJ.f((0, QJ.g)(rI)), this.heightmapPerturb = new pI.i([{
+             }), this.noWaterHeightmapGenerator = new rP.f((0, rP.h)(Dw)), this.heightmapPerturb = new Fw.j([{
```

#### 934. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10779` → after: `L10779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10779)

```diff
-             }], `${rI}HeightmapPerturb`);
+             }], `${Dw}HeightmapPerturb`);
```

#### 935. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10785` → after: `L10785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785) · [Before (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10785)

```diff
-             this.waterBodyGenerator = new ZJ(this.biomeSelector, this.noWaterHeightmapGenerator, rI, II, nI, this.needOutsideWaterDist, EI, null === (HI = null === MI || void 0 === MI ? void 0 : MI.Yr) || void 0 === HI || HI), this.caveDecorationGenerator = new dJ(JI, II, rI, nul … [truncated]
+             this.waterBodyGenerator = new AP(this.biomeSelector, this.noWaterHeightmapGenerator, Dw, ww, Hw, this.needOutsideWaterDist, jw, null === (Ww = null === Lw || void 0 === Lw ? void 0 : Lw.CD) || void 0 === Ww || Ww), this.caveDecorationGenerator = new OP(Pw, ww, Dw, nul … [truncated]
```

#### 936. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10804` → after: `L10804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10804) · [Before (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10804)

```diff
-             const iI = this.Fx,
+             const Uw = this.ft,
```

#### 937. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10822` → after: `L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10822) · [Before (L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10822)

```diff
-               if ((null !== (rI = pI.get(mI.key)) && void 0 !== rI ? rI : mI) !== mI) throw new Error(`A world-gen terrain built two biomes keyed "${mI.key}"`);
+               if ((null !== (Dw = Fw.get(uw.key)) && void 0 !== Dw ? Dw : uw) !== uw) throw new Error(`A world-gen terrain built two biomes keyed "${uw.key}"`);
```

#### 938. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10832-L10833` → after: `L10832-L10833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10832-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10832-L10833) · [Before (L10832-L10833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10832-L10833)

```diff
-               const II = `${Math.floor(wI.x/this.Fx)}|${Math.floor(wI.z/this.Fx)}`,
-                 JI = null !== (EI = mI.get(II)) && void 0 !== EI ? EI : [];
+               const ww = `${Math.floor(ow.x/this.ft)}|${Math.floor(ow.z/this.ft)}`,
+                 Pw = null !== (jw = uw.get(ww)) && void 0 !== jw ? jw : [];
```

#### 939. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10838-L10839` → after: `L10838-L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10838-L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10838-L10839) · [Before (L10838-L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10838-L10839)

```diff
-               const II = Math.floor(wI[0].x / this.Fx) * this.Fx,
-                 JI = Math.floor(wI[0].z / this.Fx) * this.Fx,
+               const ww = Math.floor(ow[0].x / this.ft) * this.ft,
+                 Pw = Math.floor(ow[0].z / this.ft) * this.ft,
```

#### 940. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10860` → after: `L10860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10860) · [Before (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10860)

```diff
-                   jr: MI.prefab.name
+                   YD: Lw.prefab.name
```

#### 941. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10893` → after: `L10893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10893) · [Before (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10893)

```diff
-               uI = pI.getOrGenerate(II + Math.floor(this.Fx / 2), JI + Math.floor(this.Fx / 2))[0].biome.oreGenerator.getOreBlocksForChunk(II, JI),
+               Kw = Fw.getOrGenerate(ww + Math.floor(this.ft / 2), Pw + Math.floor(this.ft / 2))[0].biome.oreGenerator.getOreBlocksForChunk(ww, Pw),
```

#### 942. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10911` → after: `L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10911) · [Before (L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10911)

```diff
-             return pI.v.create(this.Fx, [II, JI], this.biomeSelector)
+             return Fw.x.create(this.ft, [ww, Pw], this.biomeSelector)
```

#### 943. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10914-L10915` → after: `L10914-L10915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10914-L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10914-L10915) · [Before (L10914-L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10914-L10915)

```diff
-             const EI = new QJ.c(iI, rI, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
-             return pI.r.create(this.Fx, [II, JI], mI.g.NumFields, EI)
+             const jw = new rP.b(Uw, Dw, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
+             return Fw.t.create(this.ft, [ww, Pw], uw.g.NumFields, jw)
```

#### 944. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10919` → after: `L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10919) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10919)

```diff
-       56565: (II, JI, iI) => {
+       55827: (ww, Pw, Uw) => {
```

#### 945. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10922-L10927` → after: `L10922-L10926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10922-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10922-L10926) · [Before (L10922-L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10922-L10927)

```diff
-           g: () => nI,
-           i: () => yI,
-           l: () => cI,
-           o: () => VI,
-           r: () => oI,
-           v: () => AI,
+           f: () => Hw,
+           j: () => lw,
+           m: () => dw,
+           q: () => Bw,
+           t: () => kw,
```

#### 946. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10930-L10931` → after: `L10929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10929) · [Before (L10930-L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10930-L10931)

```diff
-           A: () => KI,
-           C: () => DI,
+           z: () => nw,
```

#### 947. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10934` → after: `L10932-L10934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10932-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10932-L10934) · [Before (L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10934)

```diff
-           H: () => XI
+           G: () => aw,
+           I: () => Ww,
+           L: () => gw
```

#### 948. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10936` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10936) · [Before (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10936)

```diff
-         var pI = iI(45914),
+         var Fw = Uw(45330),
```

#### 949. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10949` → after: `L10949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R10949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10949) · [Before (L10949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L10949)

```diff
-             const JI = "function" == typeof II ? II : function(II) {
+             const Pw = "function" == typeof ww ? ww : function(ww) {
```

#### 950. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11158` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11158) · [Before (L11158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11158)

```diff
-         var PI = iI(56571);
+         var hw = Uw(55835);
```

#### 951. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11187` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11187) · [Before (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11187)

```diff
-             Ru: HI(II, mI, EI),
+             rK: Ww(ww, uw, jw),
```

#### 952. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11218` → after: `L11218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11218) · [Before (L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11218)

```diff
-             for (let iI = 0; iI < II.length; iI++) this._simplexes.push(new eI(`${JI}${iI}`))
+             for (let Uw = 0; Uw < ww.length; Uw++) this._simplexes.push(new Qw(`${Pw}${Uw}`))
```

#### 953. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11243` → after: `L11243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11243) · [Before (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11243)

```diff
-             for (let rI = 0; rI < II.length; rI++) this._simplexes.push(new eI(`${iI}${rI}`));
+             for (let Dw = 0; Dw < ww.length; Dw++) this._simplexes.push(new Qw(`${Uw}${Dw}`));
```

#### 954. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11399` → after: `L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11399) · [Before (L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11399)

```diff
-             if (void 0 === pI) throw new Error(`Number not found for x=${II}, z=${JI}, thirdIndex=${iI}`);
+             if (void 0 === Fw) throw new Error(`Number not found for x=${ww}, z=${Pw}, thirdIndex=${Uw}`);
```

#### 955. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11448` → after: `L11448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11448) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11448)

```diff
-             if (void 0 === rI) throw new Error(`Number not found for x=${II}, z=${JI}, thirdIndex=${iI}, fourthIndex=${pI}`);
+             if (void 0 === Dw) throw new Error(`Number not found for x=${ww}, z=${Pw}, thirdIndex=${Uw}, fourthIndex=${Fw}`);
```

#### 956. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11478` → after: `L11478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478) · [Before (L11478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11478)

```diff
-       56571: (II, JI, iI) => {
+       55835: (ww, Pw, Uw) => {
```

#### 957. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11481` → after: `L11481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11481) · [Before (L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11481)

```diff
-           f: () => EI,
+           h: () => jw,
```

#### 958. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11483` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11483) · [Before (L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11483)

```diff
-           k: () => mI,
+           l: () => uw,
```

#### 959. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11485-L11486` → after: `L11485-L11486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11485-L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11485-L11486) · [Before (L11485-L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11485-L11486)

```diff
-           o: () => rI,
-           r: () => pI
+           n: () => Dw,
+           q: () => Fw
```

#### 960. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11499` → after: `L11499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11499) · [Before (L11499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11499)

```diff
-       56577: (II, JI, iI) => {
+       55838: (ww, Pw, Uw) => {
```

#### 961. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11505-L11506` → after: `L11506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11506) · [Before (L11505-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11505-L11506)

```diff
-           p: () => EI,
-           t: () => mI
+           p: () => uw
```

#### 962. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11525` → after: `L11525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11525) · [Before (L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11525)

```diff
-       4054: (II, JI, iI) => {
+       4040: (ww, Pw, Uw) => {
```

#### 963. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11527` → after: `L11527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11527) · [Before (L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11527)

```diff
-           e: () => wI,
+           b: () => ow,
```

#### 964. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11531-L11532` → after: `L11531-L11532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11531-L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11531-L11532) · [Before (L11531-L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11531-L11532)

```diff
-           n: () => EI,
-           r: () => rI
+           m: () => jw,
+           o: () => Dw
```

#### 965. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11558` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11558) · [Before (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11558)

```diff
-             if (this.distribution = void 0, II.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(II)}`);
+             if (this.distribution = void 0, ww.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(ww)}`);
```

#### 966. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11563` → after: `L11563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11563) · [Before (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11563)

```diff
-               if (JI.has(pI)) throw new Error(`Values must be unique: ${JSON.stringify(II)}`);
+               if (Pw.has(Fw)) throw new Error(`Values must be unique: ${JSON.stringify(ww)}`);
```

#### 967. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11566` → after: `L11566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11566) · [Before (L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11566)

```diff
-               if (mI <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(II)}`);
+               if (uw <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(ww)}`);
```

#### 968. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11591` → after: `L11591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11591) · [Before (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11591)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, II > JI) throw new Error(`Min must be less than or equal to Max, but Min=${II} and Max=${JI}`);
+             if (this.offset = void 0, this.multiplier = void 0, ww > Pw) throw new Error(`Min must be less than or equal to Max, but Min=${ww} and Max=${Pw}`);
```

#### 969. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11601` → after: `L11601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11601) · [Before (L11601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11601)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new EI(II, JI, iI), !Number.isInteger(II) || !Number.isInteger(JI)) throw new Error(`Min and Max must be integers, but Min=${II} and Max=${JI}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new jw(ww, Pw, Uw), !Number.isInteger(ww) || !Number.isInteger(Pw)) throw new Error(`Min and Max must be integers, but Min=${ww} and Max=${Pw}`)
```

#### 970. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11617` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11617) · [Before (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11617)

```diff
-       784: (II, JI, iI) => {
+       797: (ww, Pw, Uw) => {
```

#### 971. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11621-L11626` → after: `L11621-L11624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11621-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11621-L11624) · [Before (L11621-L11626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11621-L11626)

```diff
-           F: () => PI,
-           G: () => wI,
-           O: () => xI,
-           d: () => gI,
-           e: () => EI,
-           h: () => rI,
+           K: () => tw,
+           b: () => pw,
+           f: () => jw,
+           i: () => Dw,
```

#### 972. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11628` → after: `L11626-L11628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11626-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11626-L11628) · [Before (L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11628)

```diff
-           w: () => kI
+           w: () => ew,
+           x: () => Lw,
+           y: () => Qw
```

#### 973. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11630` → after: `L11630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11630) · [Before (L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11630)

```diff
-         var pI = iI(789);
+         var Fw = Uw(802);
```

#### 974. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11660` → after: `L11660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11660) · [Before (L11660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11660)

```diff
-         pI.c, Number(atob("NQ==")), Number(atob("MTM="));
+         Fw.d, Number(atob("NQ==")), Number(atob("MTM="));
```

#### 975. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-       789: (II, JI, iI) => {
+       802: (ww, Pw, Uw) => {
```

#### 976. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11670` → after: `L11670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11670) · [Before (L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11670)

```diff
-           c: () => pI
+           d: () => Fw
```

#### 977. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11674` → after: `L11674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674) · [Before (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11674)

```diff
-       435: II => {
+       443: ww => {
```

#### 978. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11679` → after: `L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11679) · [Before (L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11679)

```diff
-         JI.keys = () => [], JI.resolve = JI, JI.id = 435, II.exports = JI
+         Pw.keys = () => [], Pw.resolve = Pw, Pw.id = 443, ww.exports = Pw
```

#### 979. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11702-L11709` → after: `L11702-L11709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11702-L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11709) · [Before (L11702-L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11702-L11709)

```diff
-   }, iI.f = {}, iI.e = II => Promise.all(Object.keys(iI.f).reduce(((JI, pI) => (iI.f[pI](II, JI), JI)), [])), iI.u = II => "static/js/kqlyxh." + (99 === II ? "worldgenTables" : II) + "." + {
-     99: "f2c04bbe",
-     103: "b1154825",
-     104: "5c8ae563",
-     105: "5281e780",
-     106: "5f0fcc2d",
-     107: "bfab8f6e",
-     108: "f46b287f"
+   }, Uw.f = {}, Uw.e = ww => Promise.all(Object.keys(Uw.f).reduce(((Pw, Fw) => (Uw.f[Fw](ww, Pw), Pw)), [])), Uw.u = ww => "static/js/awn0ps." + (99 === ww ? "worldgenTables" : ww) + "." + {
+     99: "c9a4745b",
+     103: "642da537",
+     104: "3f9b9cbe",
+     105: "a1776d1d",
+     106: "8e454096",
+     107: "c7753ca6",
+     108: "dc376300"
```

#### 980. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11786` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11786) · [Before (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11786)

```diff
-       iI = JI < 0 ? this.length + JI : JI;
+       Uw = Pw < 0 ? this.length + Pw : Pw;
```

#### 981. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11801-L11803` → after: `L11801-L11803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11801-L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11801-L11803) · [Before (L11801-L11803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11801-L11803)

```diff
-     Kk: () => tI,
-     yk: () => SI,
-     op: () => TI,
+     Ee: () => vw,
+     Ze: () => Cw,
+     VP: () => yw,
```

#### 982. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11806-L11816` → after: `L11806-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11806-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11806-L11816) · [Before (L11806-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11806-L11816)

```diff
-     Or: () => dI,
-     ck: () => aI,
-     nk: () => OI,
-     Ck: () => YI,
-     Fk: () => RI,
-     Nk: () => QI,
-     Ak: () => UI,
-     Vk: () => lI,
-     bk: () => vI,
-     Wk: () => zI,
-     Gk: () => BI
+     FD: () => Rw,
+     ge: () => Ow,
+     ne: () => Tw,
+     se: () => Jw,
+     ae: () => Vw,
+     Ae: () => rw,
+     le: () => Iw,
+     de: () => Xw,
+     He: () => Nw,
+     qe: () => bw,
+     Me: () => wP
```

#### 983. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11823` → after: `L11823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11823) · [Before (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11823)

```diff
-   var MI = iI(45914),
+   var Lw = Uw(45330),
```

#### 984. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11859` → after: `L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11859) · [Before (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11859)

```diff
-     return null === DI ? "not failed" : `${DI}: ${(II=LI)instanceof Error?`${II.name}: ${II.message}`:String(II)}`;
+     return null === Ew ? "not failed" : `${Ew}: ${(ww=Zw)instanceof Error?`${ww.name}: ${ww.message}`:String(ww)}`;
```

#### 985. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11864` → after: `L11864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11864) · [Before (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11864)

```diff
-     if (!CI()) throw new Error(`Bloxd wasm is not ready (${FI()}): check isBloxdWasmReady() first`);
+     if (!qw()) throw new Error(`Bloxd wasm is not ready (${Mw()}): check isBloxdWasmReady() first`);
```

#### 986. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11902` → after: `L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11902) · [Before (L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11902)

```diff
-       bk: rI
+       He: Dw
```

#### 987. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11923` → after: `L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11923) · [Before (L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11923)

```diff
-     PI = "failed", DI = JI, LI = II, XI = !1, console.error(`Bloxd wasm failed (${JI}):`, II);
+     hw = "failed", Ew = Pw, Zw = ww, gw = !1, console.error(`Bloxd wasm failed (${Pw}):`, ww);
```

#### 988. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11942-L11943` → after: `L11942-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11942-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11942-L11943) · [Before (L11942-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11942-L11943)

```diff
-       reserveUpFront: JI => II().Ck(JI),
-       reserveAhead: JI => II().nk(JI),
+       reserveUpFront: Pw => ww().se(Pw),
+       reserveAhead: Pw => ww().ne(Pw),
```

#### 989. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11945` → after: `L11945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11945) · [Before (L11945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11945)

```diff
-         II().Fk(JI)
+         ww().ae(Pw)
```

#### 990. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11947` → after: `L11947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11947) · [Before (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11947)

```diff
-       lowWater: () => fI[II().ck()] ?? "none",
+       lowWater: () => xw[ww().ge()] ?? "none",
```

#### 991. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11970-L11972` → after: `L11970-L11972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11970-L11972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11970-L11972) · [Before (L11970-L11972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11970-L11972)

```diff
-       }(II().Nk()),
-       takeBallast: () => II().Ak(),
-       takePressure: () => II().Vk()
+       }(ww().Ae()),
+       takeBallast: () => ww().le(),
+       takePressure: () => ww().de()
```

#### 992. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11982` → after: `L11982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11982) · [Before (L11982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11982)

```diff
-       HJ.SP8m(II, 0)
+       nP.wmAq(ww, 0)
```

#### 993. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11985` → after: `L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11985) · [Before (L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11985)

```diff
-       const JI = uJ(II, HJ.pNhW, HJ.vQA5),
+       const Pw = tP(ww, nP.xWK9, nP.oGsW),
```

#### 994. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11987` → after: `L11987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11987) · [Before (L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11987)

```diff
-       HJ.M0Nb(this.__wbg_ptr, JI, iI)
+       nP.p99B(this.__wbg_ptr, Pw, Uw)
```

#### 995. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11990` → after: `L11990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11990) · [Before (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11990)

```diff
-       return HJ.WSHi(this.__wbg_ptr) >>> 0
+       return nP.ehtc(this.__wbg_ptr) >>> 0
```

#### 996. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11993` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11993) · [Before (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11993)

```diff
-       const II = HJ.LcDL();
+       const ww = nP.QpBt();
```

#### 997. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11997` → after: `L11997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R11997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11997) · [Before (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L11997)

```diff
-       return HJ.MXB9(this.__wbg_ptr) >>> 0
+       return nP.BqT3(this.__wbg_ptr) >>> 0
```

#### 998. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12000` → after: `L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12000) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12000)

```diff
-       return HJ.exjw(this.__wbg_ptr) >>> 0
+       return nP.oLIc(this.__wbg_ptr) >>> 0
```

#### 999. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003) · [Before (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12003)

```diff
-       return HJ.CGn5(this.__wbg_ptr) >>> 0
+       return nP.pRa5(this.__wbg_ptr) >>> 0
```

#### 1000. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12014` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12014) · [Before (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12014)

```diff
-       HJ.gQPg(II, 0)
+       nP.y2cX(ww, 0)
```

#### 1001. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017` → after: `L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017) · [Before (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12017)

```diff
-       return HJ.DtkZ(this.__wbg_ptr, II) >>> 0
+       return nP.TNCA(this.__wbg_ptr, ww) >>> 0
```

#### 1002. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12020` → after: `L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020) · [Before (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12020)

```diff
-       return HJ.jbFK(this.__wbg_ptr, II) >>> 0
+       return nP.S3GR(this.__wbg_ptr, ww) >>> 0
```

#### 1003. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12023` → after: `L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023) · [Before (L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12023)

```diff
-       const JI = HJ.kmGB(void 0 === (iI = II) || null === iI ? Number.MAX_SAFE_INTEGER : II >>> 0);
+       const Pw = nP.yDMo(void 0 === (Uw = ww) || null === Uw ? Number.MAX_SAFE_INTEGER : ww >>> 0);
```

#### 1004. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12028` → after: `L12028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12028) · [Before (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12028)

```diff
-       return HJ.xoeY(this.__wbg_ptr) >>> 0
+       return nP.triE(this.__wbg_ptr) >>> 0
```

#### 1005. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12031` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12031) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12031)

```diff
-       return HJ.RAXc(this.__wbg_ptr) >>> 0
+       return nP.J1Ds(this.__wbg_ptr) >>> 0
```

#### 1006. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12034` → after: `L12034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12034) · [Before (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12034)

```diff
-       return HJ.EVs4(this.__wbg_ptr, II) >>> 0
+       return nP.DWcF(this.__wbg_ptr, ww) >>> 0
```

#### 1007. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12039` → after: `L12039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12039) · [Before (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12039)

```diff
-     const iI = uJ(II, HJ.pNhW, HJ.vQA5),
+     const Uw = tP(ww, nP.xWK9, nP.oGsW),
```

#### 1008. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12041` → after: `L12041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12041) · [Before (L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12041)

```diff
-       rI = HJ.Kuvr(iI, pI, JI);
+       Dw = nP.CYA6(Uw, Fw, Pw);
```

#### 1009. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12046` → after: `L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12046) · [Before (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12046)

```diff
-     HJ.gfHV()
+     nP.gCAD()
```

#### 1010. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12050` → after: `L12050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12050) · [Before (L12050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12050)

```diff
-     return HJ.d8kB() >>> 0
+     return nP.DtjE() >>> 0
```

#### 1011. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12054` → after: `L12054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12054) · [Before (L12054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12054)

```diff
-     return 0 !== HJ.S3br(II)
+     return 0 !== nP.nuTx(ww)
```

#### 1012. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12058` → after: `L12058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12058) · [Before (L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12058)

```diff
-     return 0 !== HJ.MYH9(II)
+     return 0 !== nP.gXyo(ww)
```

#### 1013. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12062` → after: `L12062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12062) · [Before (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12062)

```diff
-     HJ.eI4U(II)
+     nP.TnAX(ww)
```

#### 1014. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12066` → after: `L12066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12066) · [Before (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12066)

```diff
-     return HJ.nYhX() >>> 0
+     return nP.UELG() >>> 0
```

#### 1015. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12070` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12070) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12070)

```diff
-     return HJ.WDFl() >>> 0
+     return nP.LO9J() >>> 0
```

#### 1016. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12074` → after: `L12074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12074) · [Before (L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12074)

```diff
-     return 0 !== HJ.GPra()
+     return 0 !== nP.JAwR()
```

#### 1017. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12078` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12078) · [Before (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12078)

```diff
-     return HJ.qsRE() >>> 0
+     return nP.eWap() >>> 0
```

#### 1018. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12084` → after: `L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12084) · [Before (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12084)

```diff
-       const iI = HJ.v51S();
+       const Uw = nP.X8x4();
```

#### 1019. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12087` → after: `L12087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087) · [Before (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12087)

```diff
-       HJ.aKee(II, JI, 1)
+       nP.CsCi(ww, Pw, 1)
```

#### 1020. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12092` → after: `L12092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12092) · [Before (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12092)

```diff
-     HJ.NDPu(pJ(II))
+     nP.uVGb(DP(ww))
```

#### 1021. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098` → after: `L12098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12098)

```diff
-       n3gQ: {
+       PcUN: {
```

#### 1022. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12100` → after: `L12100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12100) · [Before (L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12100)

```diff
-         O8eX: function(II, JI) {
+         WTmW: function(ww, Pw) {
```

#### 1023. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12103` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12103) · [Before (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12103)

```diff
-         NURJ: function(II, JI) {
+         v7hA: function(ww, Pw) {
```

#### 1024. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12106` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12106) · [Before (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12106)

```diff
-         Ix6v: function(II) {
+         tRnM: function(ww) {
```

#### 1025. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12109` → after: `L12109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12109) · [Before (L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12109)

```diff
-         nkPM: function(II, JI) {
+         Q0o9: function(ww, Pw) {
```

#### 1026. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12112` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112) · [Before (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12112)

```diff
-         UTpa: function(II) {
+         N3gX: function(ww) {
```

#### 1027. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12122` → after: `L12122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12122) · [Before (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12122)

```diff
-     } : new FinalizationRegistry((II => HJ.SP8m(II, 1))),
+     } : new FinalizationRegistry((ww => nP.wmAq(ww, 1))),
```

#### 1028. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12126` → after: `L12126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12126) · [Before (L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12126)

```diff
-     } : new FinalizationRegistry((II => HJ.gQPg(II, 1)));
+     } : new FinalizationRegistry((ww => nP.y2cX(ww, 1)));
```

#### 1029. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12203` → after: `L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12203) · [Before (L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12203)

```diff
-     return XJ = II, HJ = II.exports, LJ = JI, mJ = null, HJ.JmHG(), HJ
+     return WP = ww, nP = ww.exports, gP = Pw, jP = null, nP.IkHV(), nP
```

#### 1030. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12227` → after: `L12227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12227) · [Before (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12227)

```diff
-         if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
+         if (!ww.ok) throw new Error(`failed to fetch Wasm: ${ww.status} ${ww.statusText} fetching '${ww.url}'`);
```

#### 1031. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12257-L12258` → after: `L12257-L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12257-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12257-L12258) · [Before (L12257-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12257-L12258)

```diff
-       if (!CI()) throw new Error(`Bloxd wasm is not ready (${FI()}): check isBloxdWasmReady() first`);
-       if (ZI !== II) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${JI}`)
+       if (!qw()) throw new Error(`Bloxd wasm is not ready (${Mw()}): check isBloxdWasmReady() first`);
+       if (aw !== ww) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${Pw}`)
```

#### 1032. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12261` → after: `L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12261) · [Before (L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12261)

```diff
-   var cJ = iI(784);
+   var HP = Uw(797);
```

#### 1033. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12266` → after: `L12266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12266) · [Before (L12266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12266)

```diff
-         Fm: !1
+         su: !1
```

#### 1034. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12270` → after: `L12270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12270) · [Before (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12270)

```diff
-         Fm: eI
+         su: Qw
```

#### 1035. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12273` → after: `L12273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12273) · [Before (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12273)

```diff
-       } = iI(56687), DI = function(II, JI, iI) {
+       } = Uw(55929), Ew = function(ww, Pw, Uw) {
```

#### 1036. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12275` → after: `L12275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12275) · [Before (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12275)

```diff
-         for (const gI of II.Cm) bJ(gI, iI);
+         for (const pw of ww.nu) YP(pw, Uw);
```

#### 1037. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12278` → after: `L12278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12278) · [Before (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12278)

```diff
-           Cm: II.Cm,
+           nu: ww.nu,
```

#### 1038. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12284` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12284) · [Before (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12284)

```diff
-           throw new Error(`Custom world-gen terrain "${pI.name}" is not in this generator's catalogue (${II.length>0?II.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${Fw.name}" is not in this generator's catalogue (${ww.length>0?ww.join(", "):"empty"})`)
```

#### 1039. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12289` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12289) · [Before (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12289)

```diff
-               if (null !== II.nm) throw new Error(`Custom world-gen terrain "${II.name}" takes no options`);
+               if (null !== ww.Wu) throw new Error(`Custom world-gen terrain "${ww.name}" takes no options`);
```

#### 1040. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12293-L12294` → after: `L12293-L12294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12293-L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12293-L12294) · [Before (L12293-L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12293-L12294)

```diff
-             if (null !== II.nm) try {
-               iI = JSON.parse(II.nm)
+             if (null !== ww.Wu) try {
+               Uw = JSON.parse(ww.Wu)
```

#### 1041. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12296` → after: `L12296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12296) · [Before (L12296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12296)

```diff
-               throw new Error(`Custom world-gen terrain "${II.name}" has invalid optionsJson: ${String(pI)}`, {
+               throw new Error(`Custom world-gen terrain "${ww.name}" has invalid optionsJson: ${String(Fw)}`, {
```

#### 1042. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12303` → after: `L12303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12303) · [Before (L12303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12303)

```diff
-           Cm: II.Cm,
+           nu: ww.nu,
```

#### 1043. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12306` → after: `L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12306) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12306)

```diff
-       }(null !== (uI = null === gI || void 0 === gI ? void 0 : gI.Zm) && void 0 !== uI ? uI : null, wI, JI);
+       }(null !== (Kw = null === pw || void 0 === pw ? void 0 : pw.Eu) && void 0 !== Kw ? Kw : null, ow, Pw);
```

#### 1044. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12308` → after: `L12308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12308) · [Before (L12308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12308)

```diff
-       const LI = null !== (xI = null === gI || void 0 === gI ? void 0 : gI.layers) && void 0 !== xI ? xI : [];
+       const Zw = null !== (tw = null === pw || void 0 === pw ? void 0 : pw.layers) && void 0 !== tw ? tw : [];
```

#### 1045. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12311` → after: `L12311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12311) · [Before (L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12311)

```diff
-         const iI = [...II].sort(((II, JI) => II.Tr - JI.Tr));
+         const Uw = [...ww].sort(((ww, Pw) => ww.xD - Pw.xD));
```

#### 1046. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12313` → after: `L12313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12313) · [Before (L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12313)

```diff
-           if (iI[pI].Tr < iI[pI - 1].dr) throw new Error(`Custom world-gen layers overlap: [${iI[pI-1].Tr}, ${iI[pI-1].dr}) and [${iI[pI].Tr}, ${iI[pI].dr})`)
+           if (Uw[Fw].xD < Uw[Fw - 1].GD) throw new Error(`Custom world-gen layers overlap: [${Uw[Fw-1].xD}, ${Uw[Fw-1].GD}) and [${Uw[Fw].xD}, ${Uw[Fw].GD})`)
```

#### 1047. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12325` → after: `L12325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12325) · [Before (L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12325)

```diff
-         if (iI >= rI.Tr && iI < rI.dr) return mI.getChunk(II, JI, iI - rI.ar, pI);
+         if (Uw >= Dw.xD && Uw < Dw.GD) return uw.getChunk(ww, Pw, Uw - Dw.vD, Fw);
```

#### 1048. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12343-L12344` → after: `L12343-L12344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12343-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12343-L12344) · [Before (L12343-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12343-L12344)

```diff
-     if (II.Tr >= II.dr) throw new Error(`Custom world-gen layer has minY (${II.Tr}) >= maxY (${II.dr})`);
-     if (II.Tr % cJ.A !== 0 || II.dr % cJ.A !== 0 || II.ar % cJ.A !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${cJ.A}); got minY=${II.Tr}, maxY=${II.dr}, groundY=${II.ar}`);
+     if (ww.xD >= ww.GD) throw new Error(`Custom world-gen layer has minY (${ww.xD}) >= maxY (${ww.GD})`);
+     if (ww.xD % HP.x !== 0 || ww.GD % HP.x !== 0 || ww.vD % HP.x !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${HP.x}); got minY=${ww.xD}, maxY=${ww.GD}, groundY=${ww.vD}`);
```

#### 1049. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12346-L12349` → after: `L12346-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12346-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12346-L12349) · [Before (L12346-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12346-L12349)

```diff
-         if (void 0 === (0, cJ.F)(II.Ur, JI)) throw new Error(`Custom world-gen caves lavaPitBlock "${II.Ur}" not found in blockMetadata`);
-         if (II.lr)
-           for (const iI of II.lr) FJ(iI, JI)
-       }(II.Rr, JI), 0 === II.um.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, HP.A)(ww.OD, Pw)) throw new Error(`Custom world-gen caves lavaPitBlock "${ww.OD}" not found in blockMetadata`);
+         if (ww.cD)
+           for (const Uw of ww.cD) mP(Uw, Pw)
+       }(ww.yD, Pw), 0 === ww.uu.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 1050. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12351` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12351) · [Before (L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12351)

```diff
-     for (const pI of II.um) VJ(pI, JI), iI += pI.frequency;
+     for (const Fw of ww.uu) zP(Fw, Pw), Uw += Fw.frequency;
```

#### 1051. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12353` → after: `L12353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12353) · [Before (L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12353)

```diff
-     for (const pI of II.Xm) bJ(pI, JI)
+     for (const Fw of ww.tu) YP(Fw, Pw)
```

#### 1052. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12359-L12361` → after: `L12359-L12361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12359-L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12359-L12361) · [Before (L12359-L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12359-L12361)

```diff
-       zr: pI,
-       Br: rI,
-       Im: mI
+       JD: Fw,
+       VD: Dw,
+       rD: uw
```

#### 1053. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12363-L12364` → after: `L12363-L12364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12363-L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12363-L12364) · [Before (L12363-L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12363-L12364)

```diff
-     if (void 0 === (0, cJ.F)(iI, JI)) throw new Error(`Custom world-gen cave decoration blockName "${iI}" not found in blockMetadata`);
-     if (!pI && !rI && !mI) throw new Error(`Custom world-gen cave decoration "${iI}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, HP.A)(Uw, Pw)) throw new Error(`Custom world-gen cave decoration blockName "${Uw}" not found in blockMetadata`);
+     if (!Fw && !Dw && !uw) throw new Error(`Custom world-gen cave decoration "${Uw}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 1054. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12367-L12368` → after: `L12367-L12368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12367-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12367-L12368) · [Before (L12367-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12367-L12368)

```diff
-     if (mI && NJ(iI, "meta|rot1|top", JI), AJ(II.Jm, iI, "Jm"), AJ(II.im, iI, "im"), !Number.isInteger(II.pm) || II.pm < 0) throw new Error(`Custom world-gen cave decoration "${iI}" minPlacements must be a non-negative integer, got ${II.pm}`);
-     if (!(0, cJ.G)(II.rm) && (AJ(II.rm.gm, iI, "depthRamp.deepClusterChance"), II.rm.wm <= II.rm.Mm)) throw new Error(`Custom world-gen cave decoration "${iI}" deepY must be strictly smaller than shallowY, but ${II.rm.wm} <= ${II.rm.Mm} `)
+     if (uw && fP(Uw, "meta|rot1|top", Pw), BP(ww.XD, Uw, "XD"), BP(ww.ND, Uw, "ND"), !Number.isInteger(ww.bD) || ww.bD < 0) throw new Error(`Custom world-gen cave decoration "${Uw}" minPlacements must be a non-negative integer, got ${ww.bD}`);
+     if (!(0, HP.C)(ww.wu) && (BP(ww.wu.Uu, Uw, "depthRamp.deepClusterChance"), ww.wu.Fu <= ww.wu.Du)) throw new Error(`Custom world-gen cave decoration "${Uw}" deepY must be strictly smaller than shallowY, but ${ww.wu.Fu} <= ${ww.wu.Du} `)
```

#### 1055. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12372-L12373` → after: `L12372-L12373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12372-L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12372-L12373) · [Before (L12372-L12373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12372-L12373)

```diff
-     const pI = `${II}|${JI}`;
-     if (void 0 === (0, cJ.F)(pI, iI)) throw new Error(`Custom world-gen cave decoration "${II}" is missing directional variant "${pI}" required for wall/ceiling anchoring`)
+     const Fw = `${ww}|${Pw}`;
+     if (void 0 === (0, HP.A)(Fw, Uw)) throw new Error(`Custom world-gen cave decoration "${ww}" is missing directional variant "${Fw}" required for wall/ceiling anchoring`)
```

#### 1056. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12377` → after: `L12377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12377) · [Before (L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12377)

```diff
-     if (II < 0 || II > 1) throw new Error(`Custom world-gen cave decoration "${JI}" ${iI} must be in [0, 1], got ${II}`)
+     if (ww < 0 || ww > 1) throw new Error(`Custom world-gen cave decoration "${Pw}" ${Uw} must be in [0, 1], got ${ww}`)
```

#### 1057. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12381-L12387` → after: `L12381-L12387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12381-L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12381-L12387) · [Before (L12381-L12387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12381-L12387)

```diff
-     if (II.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${II.frequency}`);
-     if (void 0 === (0, cJ.F)(II.km, JI)) throw new Error(`Custom world-gen biome topsoilBlock "${II.km}" not found in blockMetadata`);
-     if (void 0 === (0, cJ.F)(II.Pm, JI)) throw new Error(`Custom world-gen biome lowsoilBlock "${II.Pm}" not found in blockMetadata`);
-     if (0 === II.Dm.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const iI of II.Dm) {
-       if (iI.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${iI.frequency}`);
-       if (void 0 === (0, cJ.F)(iI.blockName, JI)) throw new Error(`Custom world-gen biome stoneType blockName "${iI.blockName}" not found in blockMetadata`)
+     if (ww.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${ww.frequency}`);
+     if (void 0 === (0, HP.A)(ww.pu, Pw)) throw new Error(`Custom world-gen biome topsoilBlock "${ww.pu}" not found in blockMetadata`);
+     if (void 0 === (0, HP.A)(ww.ou, Pw)) throw new Error(`Custom world-gen biome lowsoilBlock "${ww.ou}" not found in blockMetadata`);
+     if (0 === ww.Lu.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const Uw of ww.Lu) {
+       if (Uw.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${Uw.frequency}`);
+       if (void 0 === (0, HP.A)(Uw.blockName, Pw)) throw new Error(`Custom world-gen biome stoneType blockName "${Uw.blockName}" not found in blockMetadata`)
```

#### 1058. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12392-L12396` → after: `L12392-L12396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12392-L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12392-L12396) · [Before (L12392-L12396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12392-L12396)

```diff
-     if (void 0 === (0, cJ.F)(II.blockName, JI)) throw new Error(`Custom world-gen ore blockName "${II.blockName}" not found in blockMetadata`);
-     if (II.radius < 0) throw new Error(`Custom world-gen ore "${II.blockName}" radius must be >= 0, got ${II.radius}`);
-     if (II.qm <= 0) throw new Error(`Custom world-gen ore "${II.blockName}" minDistBetweenDeposits must be > 0, got ${II.qm}`);
-     if (II.Tr > II.dr) throw new Error(`Custom world-gen ore "${II.blockName}" minY (${II.Tr}) must be <= maxY (${II.dr})`);
-     if (II.hm < 0 || II.hm > 1) throw new Error(`Custom world-gen ore "${II.blockName}" spawnChance must be in [0, 1], got ${II.hm}`)
+     if (void 0 === (0, HP.A)(ww.blockName, Pw)) throw new Error(`Custom world-gen ore blockName "${ww.blockName}" not found in blockMetadata`);
+     if (ww.radius < 0) throw new Error(`Custom world-gen ore "${ww.blockName}" radius must be >= 0, got ${ww.radius}`);
+     if (ww.Qu <= 0) throw new Error(`Custom world-gen ore "${ww.blockName}" minDistBetweenDeposits must be > 0, got ${ww.Qu}`);
+     if (ww.xD > ww.GD) throw new Error(`Custom world-gen ore "${ww.blockName}" minY (${ww.xD}) must be <= maxY (${ww.GD})`);
+     if (ww.hu < 0 || ww.hu > 1) throw new Error(`Custom world-gen ore "${ww.blockName}" spawnChance must be in [0, 1], got ${ww.hu}`)
```

#### 1059. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12402-L12405` → after: `L12402-L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12402-L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12402-L12405) · [Before (L12402-L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12402-L12405)

```diff
-       qm: 10,
-       Tr: -98,
-       dr: -78,
-       hm: .4
+       Qu: 10,
+       xD: -98,
+       GD: -78,
+       hu: .4
```

#### 1060. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12410-L12413` → after: `L12410-L12413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12410-L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12410-L12413) · [Before (L12410-L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12410-L12413)

```diff
-       qm: 6,
-       Tr: -40,
-       dr: 20,
-       hm: .6
+       Qu: 6,
+       xD: -40,
+       GD: 20,
+       hu: .6
```

#### 1061. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12417-L12420` → after: `L12417-L12420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12417-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12417-L12420) · [Before (L12417-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12417-L12420)

```diff
-       qm: 10,
-       Tr: -75,
-       dr: -55,
-       hm: .4
+       Qu: 10,
+       xD: -75,
+       GD: -55,
+       hu: .4
```

#### 1062. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12424` → after: `L12424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12424) · [Before (L12424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12424)

```diff
-       nm: null
+       Wu: null
```

#### 1063. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12427` → after: `L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12427) · [Before (L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12427)

```diff
-     [WJ]: () => iI(56547).b
+     [SP]: () => Uw(55818).c
```

#### 1064. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12451` → after: `L12451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12451) · [Before (L12451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12451)

```diff
-       if (!RJ.includes(JI)) throw new Error(`Invalid port offset "${II}". Must be one of: ${RJ.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!VP.includes(Pw)) throw new Error(`Invalid port offset "${ww}". Must be one of: ${VP.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 1065. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12529` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12529) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12529)

```diff
-     const JI = aJ() ? vJ : zJ;
+     const Pw = cP() ? NP : bP;
```

#### 1066. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12946` → after: `L12946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12946) · [Before (L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12946)

```diff
-     if (mi.has(II)) throw new Error(`Duplicate leave code: ${II}`);
+     if (uU.has(ww)) throw new Error(`Duplicate leave code: ${ww}`);
```

#### 1067. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12970` → after: `L12970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12970) · [Before (L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12970)

```diff
-     return II === JI ? mI + pI * pI <= II * II : II > JI ? Math.abs(pI) <= JI && mI + pI * pI <= II * II : mI <= II * II && mI + pI * pI <= JI * JI
+     return ww === Pw ? uw + Fw * Fw <= ww * ww : ww > Pw ? Math.abs(Fw) <= Pw && uw + Fw * Fw <= ww * ww : uw <= ww * ww && uw + Fw * Fw <= Pw * Pw
```

#### 1068. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12988` → after: `L12988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R12988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L12988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12988) · [Before (L12988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L12988)

```diff
-     const II = Promise.all([iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(99)]).then((() => iI(56674))).then((II => {
+     const ww = Promise.all([Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(99)]).then((() => Uw(55916))).then((ww => {
```

#### 1069. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13031` → after: `L13031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13031) · [Before (L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13031)

```diff
-               reason: `its memory stats trapped (${String(JI)})`
+               reason: `its memory stats trapped (${String(Pw)})`
```

#### 1070. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13037` → after: `L13037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13037) · [Before (L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13037)

```diff
-               const iI = wI.tk();
+               const Uw = ow.ze();
```

#### 1071. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13040` → after: `L13040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13040) · [Before (L13040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13040)

```diff
-                 return String.fromCharCode(...new Uint8Array(VI().buffer, II.Sk(), 32))
+                 return String.fromCharCode(...new Uint8Array(Bw().buffer, ww.Ye(), 32))
```

#### 1072. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13053` → after: `L13053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13053) · [Before (L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13053)

```diff
-               EI = LI.Fx, xI = new Uint16Array(EI * EI * EI),
+               jw = Zw.ft, tw = new Uint16Array(jw * jw * jw),
```

#### 1073. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13062` → after: `L13062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13062) · [Before (L13062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13062)

```diff
-                           reason: `the memory ceiling was not set (${String(pI)})`
+                           reason: `the memory ceiling was not set (${String(Fw)})`
```

#### 1074. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13066` → after: `L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13066) · [Before (L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13066)

```diff
-                         wI = new(yJ().Kk)
+                         ow = new(dP().Ee)
```

#### 1075. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13070` → after: `L13070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13070) · [Before (L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13070)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(pI)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(Fw)})`
```

#### 1076. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13080` → after: `L13080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13080) · [Before (L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13080)

```diff
-                           reason: `${xi} (${String(JI)})`
+                           reason: `${tU} (${String(Pw)})`
```

#### 1077. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13085` → after: `L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13085) · [Before (L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13085)

```diff
-                       reason: `wasm did not start (${NI()})`
+                       reason: `wasm did not start (${mw()})`
```

#### 1078. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13089` → after: `L13089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13089) · [Before (L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13089)

```diff
-                     reason: `chunk size ${EI} is not the encoder's 32`
+                     reason: `chunk size ${jw} is not the encoder's 32`
```

#### 1079. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13100-L13101` → after: `L13100-L13101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13100-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13100-L13101) · [Before (L13100-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13100-L13101)

```diff
-                 MI = new nJ(EI, gI.blockMetadata, gI.itemMetadata, II.Wr, !1, II.Gr, II.sr, pI, DI, {
-                   Fm: II.Fm
+                 Lw = new qP(jw, pw.blockMetadata, pw.itemMetadata, ww.BD, !1, ww.zD, ww.SD, Fw, Ew, {
+                   su: ww.su
```

#### 1080. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13127` → after: `L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13127) · [Before (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13127)

```diff
-                     const iI = II.Tk(),
+                     const Uw = ww.Se(),
```

#### 1081. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13129` → after: `L13129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13129) · [Before (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13129)

```diff
-                       rI = JI.byteLength >= pI ? JI : new ArrayBuffer(pI),
+                       Dw = Pw.byteLength >= Fw ? Pw : new ArrayBuffer(Fw),
```

#### 1082. `bundles/bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13132` → after: `L13132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032R13132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-bf8995eed69eb486a16b6cec63236bd5a5a313b282242a70cc88febfc4340032) · [After (L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13132) · [Before (L13132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorker.js#L13132)

```diff
-                     return EI.set(new Uint8Array(mI, II.Sk(), TJ)), EI.set(new Uint8Array(mI, II.dk(), iI), TJ), {
+                     return jw.set(new Uint8Array(uw, ww.Ye(), RP)), jw.set(new Uint8Array(uw, ww.ie(), Uw), RP), {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79)

#### 1. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   57218: (II, JI, iI) => {
+   56470: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L6-L7)

```diff
-       d: () => mI,
-       f: () => rI
+       c: () => uw,
+       e: () => Dw
```

#### 3. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L24)

```diff
-   41625: (II, JI, iI) => {
+   41160: (ww, Pw, Uw) => {
```

#### 4. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L26)

```diff
-       d: () => rI
+       e: () => Dw
```

#### 5. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L64)

```diff
-           if (JI > 0 && iI.searchParams.set("cache-bust", `${Date.now()}-${JI}`), await this.fetchWhole(iI, II)) return this.scriptUrl = iI, !0;
+           if (Pw > 0 && Uw.searchParams.set("cache-bust", `${Date.now()}-${Pw}`), await this.fetchWhole(Uw, ww)) return this.scriptUrl = Uw, !0;
```

#### 6. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L106)

```diff
-   57214: (II, JI, iI) => {
+   56467: (ww, Pw, Uw) => {
```

#### 7. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L114-L115` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L114-L115) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L114-L115)

```diff
-     var pI = iI(57218);
-     const rI = new(iI(41625).d)(new URL(iI.p + iI.u(100), iI.b), {
+     var Fw = Uw(56470);
+     const Dw = new(Uw(41160).e)(new URL(Uw.p + Uw.u(100), Uw.b), {
```

#### 8. `bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-8bbc96d1c753debc289e6e0df5da78b1cd2414f151730abec734e1a3779e7e79) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/worldgenWorkerLoader.js#L139)

```diff
-       return (0, pI.d)(rI.start())
+       return (0, Fw.c)(Dw.start())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/yesNoDebug.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/chunks/js/yesNoDebug.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446)

#### 1. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L4)

```diff
-   7721: (II, JI, iI) => {
+   7648: (ww, Pw, Uw) => {
```

#### 2. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L8-L10)

```diff
-     var pI = iI(19),
-       rI = iI(7724),
-       mI = iI(1746);
+     var Fw = Uw(25),
+       Dw = Uw(7651),
+       uw = Uw(1691);
```

#### 3. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L22)

```diff
-       return 0 === II.count ? "reqs=0" : `reqs=${II.count} top=${II.topBusy?"busy":"ready"}`
+       return 0 === ww.count ? "reqs=0" : `reqs=${ww.count} top=${ww.topBusy?"busy":"ready"}`
```

#### 4. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L29)

```diff
-       return iI ? `${JI}.${iI}` : JI
+       return Uw ? `${Pw}.${Uw}` : Pw
```

#### 5. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L45)

```diff
-         textEntry: (0, rI.e)(II.target) || DI(II.target),
+         textEntry: (0, Dw.c)(ww.target) || Ew(ww.target),
```

#### 6. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L64)

```diff
-               JI < wI && (JI += 1, II.log(JI === wI ? `${iI} (last line this page)` : iI))
+               Pw < ow && (Pw += 1, ww.log(Pw === ow ? `${Uw} (last line this page)` : Uw))
```

#### 7. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L68)

```diff
-               return JI.count !== iI && (kI(`requests ${iI}->${JI.count}`), JI.count > iI && (rI = !1), 0 === JI.count && (pI = II.now()), iI = JI.count), JI
+               return Pw.count !== Uw && (ew(`requests ${Uw}->${Pw.count}`), Pw.count > Uw && (Dw = !1), 0 === Pw.count && (Fw = ww.now()), Uw = Pw.count), Pw
```

#### 8. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L75)

```diff
-               return JI > 0 && II.push(`+${JI} in a text field`), II.length > 0 ? II.join(",") : "none"
+               return Pw > 0 && ww.push(`+${Pw} in a text field`), ww.length > 0 ? ww.join(",") : "none"
```

#### 9. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L97)

```diff
-                 HI = JI.textEntry ? `${JI.code} in a text field` : `${JI.code} key=${JI.key}`,
+                 Ww = Pw.textEntry ? `${Pw.code} in a text field` : `${Pw.code} key=${Pw.key}`,
```

#### 10. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L100)

```diff
-                 kI(`down ${HI}${JI.textEntry?"":` mods=${uI(JI)}`} held=${qI}${JI.repeat?" repeat":""} trusted=${JI.trusted?1:0} target=${JI.target} active=${XI} locked=${wI?1:0} focused=${LI?1:0} ${xI(EI)} window=${pI.reachedWindow?1:0} prevented=${pI.prevented?1:0}`)
+                 ew(`down ${Ww}${Pw.textEntry?"":` mods=${Kw(Pw)}`} held=${nw}${Pw.repeat?" repeat":""} trusted=${Pw.trusted?1:0} target=${Pw.target} active=${gw} locked=${ow?1:0} focused=${Zw?1:0} ${tw(jw)} window=${Fw.reachedWindow?1:0} prevented=${Fw.prevented?1:0}`)
```

#### 11. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L103)

```diff
-                 kI(`after ${JI.code} reqs ${EI.count}->${II.count}${II.count>0?" top="+(II.topBusy?"busy":"ready"):""}`)
+                 ew(`after ${Pw.code} reqs ${jw.count}->${ww.count}${ww.count>0?" top="+(ww.topBusy?"busy":"ready"):""}`)
```

#### 12. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L110-L111)

```diff
-                 rI = iI ? ` after=${Math.round(II.now()-iI.at)}ms repeats=${iI.repeats}` : " (down unheard)";
-               kI(`up ${pI}${rI} mods=${uI(JI)} held=${DI()}`)
+                 Dw = Uw ? ` after=${Math.round(ww.now()-Uw.at)}ms repeats=${Uw.repeats}` : " (down unheard)";
+               ew(`up ${Fw}${Dw} mods=${Kw(Pw)} held=${Ew()}`)
```

#### 13. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L114)

```diff
-               PI() && kI(`publish ${JI} held=${DI()} ${xI(II.requests())}`)
+               hw() && ew(`publish ${Pw} held=${Ew()} ${tw(ww.requests())}`)
```

#### 14. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L117)

```diff
-               kI(`press on request held=${DI()} ${xI(eI())}`)
+               ew(`press on request held=${Ew()} ${tw(Qw())}`)
```

#### 15. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L120-L122` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L120-L122)

```diff
-               mI.size > 0 && PI() && kI(`blur held=${DI()}`), mI.clear()
-             },
-             Tx: () => {
+               uw.size > 0 && hw() && ew(`blur held=${Ew()}`), uw.clear()
+             },
+             yt: () => {
```

#### 16. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L128)

```diff
-             (0, mI.k)("yesno", II)
+             (0, uw.i)("yesno", ww)
```

#### 17. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L177)

```diff
-       for (const mI of ["XKeyPressed", "YKeyPressed"]) pI.p.subscribe(mI, (() => {
+       for (const uw of ["XKeyPressed", "YKeyPressed"]) Fw.l.subscribe(uw, (() => {
```

#### 18. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L181)

```diff
-         iI.Tx()
+         Uw.yt()
```

#### 19. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L185)

```diff
-   7724: (II, JI, iI) => {
+   7651: (ww, Pw, Uw) => {
```

#### 20. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L188-L189` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L188-L189) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L188-L189)

```diff
-       e: () => EI,
-       i: () => MI
+       c: () => jw,
+       f: () => Lw
```

#### 21. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L191-L192)

```diff
-     var pI = iI(4343),
-       rI = iI(4349);
+     var Fw = Uw(4302),
+       Dw = Uw(4308);
```

#### 22. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L203)

```diff
-           rI !== JI && (JI = rI, II(pI.f.UiCapture, pI.t.Keyboard, 0, 0, rI ? pI.t.Keyboard : 0))
+           Dw !== Pw && (Pw = Dw, ww(Fw.k.UiCapture, Fw.z.Keyboard, 0, 0, Dw ? Fw.z.Keyboard : 0))
```

#### 23. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L227)

```diff
-       wI.set(pI, (null !== (iI = wI.get(pI)) && void 0 !== iI ? iI : 0) & ~II | JI & II);
+       ow.set(Fw, (null !== (Uw = ow.get(Fw)) && void 0 !== Uw ? Uw : 0) & ~ww | Pw & ww);
```

#### 24. `bundles/bloxd.io/chunks/js/yesNoDebug.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-95e5453164244f4be0cdf3f9f4a8bcabd7e41b28f5344de31bf991a124008446) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/chunks/js/yesNoDebug.js#L230)

```diff
-       return (0, rI.A)(II, mI & II)
+       return (0, Dw.r)(ww, uw & ww)
```

## `bloxd.io` · `bundles/bloxd.io/main.js` (kqlyxh.90a31328 → awn0ps.888c7eee)

- **File**: `bundles/bloxd.io/main.js` (2290 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1. `bundles/bloxd.io/main.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L1)

```diff
- /*! For license information please see kqlyxh.main.90a31328.js.LICENSE.txt */
+ /*! For license information please see awn0ps.main.888c7eee.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/main.js` (Changed code · before: `L3` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L3) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L3)

```diff
-     var II = [, , , , (II, JI, iI) => {
+     var ww = [, , , (ww, Pw, Uw) => {
```

#### 3. `bundles/bloxd.io/main.js` (Changed code · before: `L11-L14` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L13-L17) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L11-L14)

```diff
-             S: () => kI,
-             U: () => ZI,
-             X: () => WI,
-             cb: () => oI,
+             R: () => Kw,
+             V: () => kw,
+             Y: () => nw,
+             Z: () => sw,
+             ab: () => Lw,
```

#### 4. `bundles/bloxd.io/main.js` (Changed code · before: `L21-L26` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L23-L26) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L21-L26)

```diff
-             ib: () => MI,
-             k: () => gI,
-             mb: () => AI,
-             o: () => wI,
-             ob: () => pI,
-             r: () => HI,
+             i: () => Ew,
+             m: () => pw,
+             p: () => ow,
+             q: () => Ww,
```

#### 5. `bundles/bloxd.io/main.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L29)

```diff
-             z: () => eI
+             x: () => Qw
```

#### 6. `bundles/bloxd.io/main.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L141)

```diff
-         }, , , , , (II, JI, iI) => {
+         }, , , , , , , (ww, Pw, Uw) => {
```

#### 7. `bundles/bloxd.io/main.js` (Changed code · before: `L145-L147` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L145-L147) · [Before (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L145-L147)

```diff
-           var pI = iI(12),
-             rI = iI(1210),
-             mI = iI(1216);
+           var Fw = Uw(18),
+             Dw = Uw(1196),
+             uw = Uw(1199);
```

#### 8. `bundles/bloxd.io/main.js` (Changed code · before: `L172-L173` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L172-L173) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L172-L173)

```diff
-           })), "VConsole" in window && (0, rI.d)(), (0, mI.b)()
-         }, , , (II, JI, iI) => {
+           })), "VConsole" in window && (0, Dw.b)(), (0, uw.e)()
+         }, , , , , , , , (ww, Pw, Uw) => {
```

#### 9. `bundles/bloxd.io/main.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L176)

```diff
-             e: () => GJ,
+             g: () => iP,
```

#### 10. `bundles/bloxd.io/main.js` (Changed code · before: `L178-L179` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L178-L179) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L178-L179)

```diff
-             k: () => bJ,
-             o: () => jJ
+             m: () => YP,
+             p: () => kP
```

#### 11. `bundles/bloxd.io/main.js` (Changed code · before: `L181-L186` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L181-L186) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L181-L186)

```diff
-           var pI = iI(19),
-             rI = iI(453),
-             mI = iI(468),
-             EI = iI(32),
-             gI = iI(63),
-             wI = iI(28),
+           var Fw = Uw(25),
+             Dw = Uw(459),
+             uw = Uw(472),
+             jw = Uw(36),
+             pw = Uw(72),
+             ow = Uw(33),
```

#### 12. `bundles/bloxd.io/main.js` (Changed code · before: `L188-L205` → after: `L188-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L188-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L188-L205) · [Before (L188-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L188-L205)

```diff
-             uI = iI(66),
-             xI = iI(88),
-             kI = iI(114),
-             eI = iI(982),
-             PI = iI(1019),
-             DI = iI(1029),
-             LI = iI(1033),
-             XI = iI(1042),
-             HI = iI(1065),
-             qI = iI(1076),
-             hI = iI(828),
-             ZI = iI(850),
-             KI = iI(1082),
-             yI = iI(1137),
-             cI = iI(1145),
-             nI = iI(860),
- ... (2 more removed lines; see GitHub link above)
+             Kw = Uw(76),
+             tw = Uw(97),
+             ew = Uw(127),
+             Qw = Uw(981),
+             hw = Uw(1026),
+             Ew = Uw(1037),
+             Zw = Uw(1041),
+             gw = Uw(1045),
+             Ww = Uw(1068),
+             nw = Uw(1078),
+             sw = Uw(836),
+             aw = Uw(842),
+             Aw = Uw(1083),
+             lw = Uw(1134),
+             dw = Uw(1142),
+             Hw = Uw(858),
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/main.js` (Changed code · before: `L212-L213` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L212-L213) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L212-L213)

```diff
-                 const II = parseFloat(EI.g.getItem("ab_p_mobile_action_buttons_v1"));
-                 return II >= 0 && II < 1 ? (0, nI.b)({
+                 const ww = parseFloat(jw.h.getItem("ab_p_mobile_action_buttons_v1"));
+                 return ww >= 0 && ww < 1 ? (0, Hw.d)({
```

#### 14. `bundles/bloxd.io/main.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L218)

```diff
-               return null !== JI ? "on" === JI ? "kept_on" : "kept_off" : II && null === EI.g.getItem("touchActionButtons") ? kI.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
+               return null !== Pw ? "on" === Pw ? "kept_on" : "kept_off" : ww && null === jw.h.getItem("touchActionButtons") ? ew.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
```

#### 15. `bundles/bloxd.io/main.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L224)

```diff
-             AI = iI(1195);
+             fw = Uw(1188);
```

#### 16. `bundles/bloxd.io/main.js` (Changed code · before: `L232-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L232-L233) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L232-L233)

```diff
-               cameraFOV: NI.d,
-               cameraFOVPortrait: (0, AI.l)(),
+               cameraFOV: mw.c,
+               cameraFOVPortrait: (0, fw.n)(),
```

#### 17. `bundles/bloxd.io/main.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L243)

```diff
-           var GI, jI, oI, fI, sI, tI, SI, TI, dI, aI, OI, YI, RI, QI, UI, lI, vI, zI, BI, IJ, JJ, iJ, pJ, rJ, mJ, EJ, gJ, wJ, MJ, uJ, xJ, kJ, eJ, PJ, DJ, LJ, XJ, HJ, qJ = iI(1203);
+           var Sw, iw, kw, xw, Gw, vw, Cw, yw, Rw, Ow, Tw, Jw, Vw, rw, Iw, Xw, Nw, bw, wP, PP, UP, FP, DP, uP, jP, pP, oP, LP, KP, tP, eP, QP, hP, EP, ZP, gP, WP, nP, sP = Uw(1193);
```

#### 18. `bundles/bloxd.io/main.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L249)

```diff
-             return null !== II ? II : KI.h && !0 === EI.g.getItem(hI.K) ? "intel_gen9" : (0, KI.c)(EI.g.getItem(hI.G)) ? "gpu_class_webgl" : !0 === EI.g.getItem(hI.S) ? "gpu_wasm_arm" : (0, XI.H)() ? "off_after_loss" : (0, DI.b)() ? "few_wasm_memories" : (0, PI.e)() ? "firefox_14 … [truncated]
+             return null !== ww ? ww : Aw.k && !0 === jw.h.getItem(sw.Q) ? "intel_gen9" : (0, Aw.c)(jw.h.getItem(sw.M)) ? "gpu_class_webgl" : !0 === jw.h.getItem(sw.Z) ? "gpu_wasm_arm" : (0, gw.H)() ? "off_after_loss" : (0, Ew.c)() ? "few_wasm_memories" : (0, hw.c)() ? "firefox_14 … [truncated]
```

#### 19. `bundles/bloxd.io/main.js` (Changed code · before: `L253-L255` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L253-L255) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L253-L255)

```diff
-             const II = (0, ZI.e)(),
-               JI = EI.g.getItem(hI.O);
-             return !0 === JI || "failed" === II && (0, ZI.n)() && !1 !== JI ? (0, ZI.j)(II) : null
+             const ww = (0, aw.f)(),
+               Pw = jw.h.getItem(sw.T);
+             return !0 === Pw || "failed" === ww && (0, aw.p)() && !1 !== Pw ? (0, aw.m)(ww) : null
```

#### 20. `bundles/bloxd.io/main.js` (Changed code · before: `L258-L259` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L258-L259) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L258-L259)

```diff
-           const cJ = KI.k && null === yJ;
-           let nJ = null === EI.g.getItem(rI.Nc);
+           const HP = Aw.o && null === dP;
+           let qP = null === jw.h.getItem(Dw.Bc);
```

#### 21. `bundles/bloxd.io/main.js` (Changed code · before: `L272-L273` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L272-L273) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L272-L273)

```diff
-             soundVolume: (0, gI.c)(),
-             musicVolume: null !== (GI = EI.g.getItem("musicVol")) && void 0 !== GI ? GI : .5,
+             soundVolume: (0, pw.b)(),
+             musicVolume: null !== (Sw = jw.h.getItem("musicVol")) && void 0 !== Sw ? Sw : .5,
```

#### 22. `bundles/bloxd.io/main.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L291-L292) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L291-L292)

```diff
-               const II = EI.g.getItem("showDistantNametags");
-               return "boolean" === typeof II ? II : null
+               const ww = jw.h.getItem("showDistantNametags");
+               return "boolean" === typeof ww ? ww : null
```

#### 23. `bundles/bloxd.io/main.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96...build/bloxd.io/awn0ps.888c7eee#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/awn0ps.888c7eee/bundles/bloxd.io/main.js#L307-L308) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ce8c8f7d8b168e169a72f5c85ec31fe7fddeae96/bundles/bloxd.io/main.js#L307-L308)

```diff
-             showDebugOverlay: null !== (jI = EI.g.getItem("showDebugOverlay")) && void 0 !== jI && jI,
-             enabledDebugFeatures: null !== (oI = EI.g.getItem("enabledDebugFeatures")) && void 0 !== oI ? oI : {},
+             showDebugOverlay: null !== (iw = jw.h.getItem("showDebugOverlay")) && void 0 !== iw && iw,
+             enabledDebugFeatures: null !== (kw = jw.h.getItem("enabledDebugFeatures")) && void 0 !== kw ? kw : {},
```
