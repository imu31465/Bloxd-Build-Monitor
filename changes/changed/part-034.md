# Changed — Bundle Modifications Report (Part 034 / 231)

- **Updated at**: `2026-12-07T06:03 JST`
- **Part**: `34 / 231` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (03psyh.04fd175c → g2svyd.62c6887b · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (4617 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1521. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9748-L9751` → after: `L9646-L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9646-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9646-L9649) · [Before (L9748-L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9748-L9751)

```diff
-         const Ps = (0, Ts.P)(ss),
-           as = (0, Ts.P)(Ms),
-           Ys = (0, Ts.P)(qs),
-           bs = this.storage.get(Ps, as, Ys);
+         const ks = (0, Ls.V)(ss),
+           os = (0, Ls.V)(Cs),
+           Es = (0, Ls.V)(ts),
+           Ps = this.storage.get(ks, os, Es);
```

#### 1522. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9753` → after: `L9651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9651) · [Before (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9753)

```diff
-         delete bs[`${(0,Ts.R)(ss)}|${(0,Ts.R)(Ms)}|${(0,Ts.R)(qs)}`]
+         delete Ps[`${(0,Ls.Y)(ss)}|${(0,Ls.Y)(Cs)}|${(0,Ls.Y)(ts)}`]
```

#### 1523. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9756-L9761` → after: `L9654-L9659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9654-L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9654-L9659) · [Before (L9756-L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9756-L9761)

```diff
-         const as = this.storage.get(ss, Ms, qs);
-         if (!as || as === Md) return;
-         const Ys = Bs.f.bX;
-         for (const bs in as) {
-           const [as, gs, vs] = bs.split("|");
-           Ps(ss * Ys + Number(as), Ms * Ys + Number(gs), qs * Ys + Number(vs))
+         const os = this.storage.get(ss, Cs, ts);
+         if (!os || os === PD) return;
+         const Es = fs.f.Zx;
+         for (const Ps in os) {
+           const [os, Os, zs] = Ps.split("|");
+           ks(ss * Es + Number(os), Cs * Es + Number(Os), ts * Es + Number(zs))
```

#### 1524. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9773` → after: `L9671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9671) · [Before (L9773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9773)

```diff
-         return this.storage.get((0, Ts.P)(ss), (0, Ts.P)(Ms), (0, Ts.P)(qs))[`${(0,Ts.R)(ss)}|${(0,Ts.R)(Ms)}|${(0,Ts.R)(qs)}`]
+         return this.storage.get((0, Ls.V)(ss), (0, Ls.V)(Cs), (0, Ls.V)(ts))[`${(0,Ls.Y)(ss)}|${(0,Ls.Y)(Cs)}|${(0,Ls.Y)(ts)}`]
```

#### 1525. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9777` → after: `L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9675) · [Before (L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9777)

```diff
-         return this.bloxd.isClient || !this.bloxd.isExecutingUserCode() ? Ps : this.shownToUserCode(Ps)
+         return this.bloxd.isClient || !this.bloxd.isExecutingUserCode() ? ks : this.shownToUserCode(ks)
```

#### 1526. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9790-L9793` → after: `L9688-L9691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9688-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9688-L9691) · [Before (L9790-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9790-L9793)

```diff
-       setBlockData(ss, Ms, qs, Ps, as) {
-         const Ys = (0, Ts.P)(ss),
-           bs = (0, Ts.P)(Ms),
-           gs = (0, Ts.P)(qs);
+       setBlockData(ss, Cs, ts, ks, os) {
+         const Es = (0, Ls.V)(ss),
+           Ps = (0, Ls.V)(Cs),
+           Os = (0, Ls.V)(ts);
```

#### 1527. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9796` → after: `L9694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9694) · [Before (L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9796)

```diff
-         const Fs = `${(0,Ts.R)(ss)}|${(0,Ts.R)(Ms)}|${(0,Ts.R)(qs)}`,
+         const hs = `${(0,Ls.Y)(ss)}|${(0,Ls.Y)(Cs)}|${(0,Ls.Y)(ts)}`,
```

#### 1528. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9798` → after: `L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9696) · [Before (L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9798)

```diff
-         this.bloxd.onBlockDataSet(ss, Ms, qs, zs, Ps, Ys, bs, gs, Fs, as), void 0 !== Ps ? (vs === Md && (vs = {}, this.storage.set(Ys, bs, gs, vs)), qd(null === Ps || void 0 === Ps ? void 0 : Ps.persisted), vs[Fs] = Ps) : vs !== Md && delete vs[Fs]
+         this.bloxd.onBlockDataSet(ss, Cs, ts, ps, ks, Es, Ps, Os, hs, os), void 0 !== ks ? (zs === PD && (zs = {}, this.storage.set(Es, Ps, Os, zs)), OD(null === ks || void 0 === ks ? void 0 : ks.persisted), zs[hs] = ks) : zs !== PD && delete zs[hs]
```

#### 1529. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9801-L9803` → after: `L9699-L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9699-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9699-L9701) · [Before (L9801-L9803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9801-L9803)

```diff
-         var as;
-         const Ys = arguments.length >= 4 ? Ps : this.getBlockData(ss, Ms, qs),
-           bs = null === Ys || void 0 === Ys || null === (as = Ys.persisted) || void 0 === as ? void 0 : as.shared;
+         var os;
+         const Es = arguments.length >= 4 ? ks : this.getBlockData(ss, Cs, ts),
+           Ps = null === Es || void 0 === Es || null === (os = Es.persisted) || void 0 === os ? void 0 : os.shared;
```

#### 1530. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9821-L9822` → after: `L9719-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9719-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9719-L9720) · [Before (L9821-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9821-L9822)

```diff
-         var Ms, qs, Ps, as, Ys, bs, gs;
-         null === ss || void 0 === ss || (null === (Ms = ss.persisted) || void 0 === Ms || (null === (qs = Ms.shared) || void 0 === qs || delete qs.uncensoredText)), null === ss || void 0 === ss || (null === (Ps = ss.persisted) || void 0 === Ps || delete Ps.author), null === ss || … [truncated]
+         var Cs, ts, ks, os, Es, Ps, Os;
+         null === ss || void 0 === ss || (null === (Cs = ss.persisted) || void 0 === Cs || (null === (ts = Cs.shared) || void 0 === ts || delete ts.uncensoredText)), null === ss || void 0 === ss || (null === (ks = ss.persisted) || void 0 === ks || delete ks.author), null === ss || … [truncated]
```

#### 1531. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9828-L9831` → after: `L9726-L9729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9726-L9729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9726-L9729) · [Before (L9828-L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9828-L9831)

```diff
-     var bd = qs(40005),
-       gd = qs(42354),
-       vd = qs(42360),
-       Fd = qs(41090),
+     var pD = ts(40113),
+       xD = ts(42423),
+       DD = ts(42432),
+       qD = ts(41132),
```

#### 1532. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9838` → after: `L9736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9736) · [Before (L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9838)

```diff
-         this.bloxd = void 0, this.books = new Map, this.bloxd = ss, this.bloxd.isClient && this.onPlayerJoin(this.bloxd.Wd.iN)
+         this.bloxd = void 0, this.books = new Map, this.bloxd = ss, this.bloxd.isClient && this.onPlayerJoin(this.bloxd.mD.RY)
```

#### 1533. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9845` → after: `L9743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9743) · [Before (L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9845)

```diff
-           base: gd.d,
+           base: xD.e,
```

#### 1534. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9854` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9752) · [Before (L9854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9854)

```diff
-           as = (0, vd.c)(null !== qs && void 0 !== qs ? qs : od);
+           os = (0, DD.b)(null !== ts && void 0 !== ts ? ts : MD);
```

#### 1535. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9856` → after: `L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9754) · [Before (L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9856)

```diff
-         Object.hasOwn(Ps.base, Ms) && Ps.base[Ms] === as ? null === (Ys = Ps.overrides) || void 0 === Ys || Ys.delete(Ms) : (Ps.overrides ??= new Map, Ps.overrides.set(Ms, as))
+         Object.hasOwn(ks.base, Cs) && ks.base[Cs] === os ? null === (Es = ks.overrides) || void 0 === Es || Es.delete(Cs) : (ks.overrides ??= new Map, ks.overrides.set(Cs, os))
```

#### 1536. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9868-L9869` → after: `L9766-L9767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9766-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9766-L9767) · [Before (L9868-L9869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9868-L9869)

```diff
-         const as = null === (qs = Ps.overrides) || void 0 === qs ? void 0 : qs.get(Ms);
-         return void 0 !== as ? as : Object.hasOwn(Ps.base, Ms) ? Ps.base[Ms] : void 0
+         const os = null === (ts = ks.overrides) || void 0 === ts ? void 0 : ts.get(Cs);
+         return void 0 !== os ? os : Object.hasOwn(ks.base, Cs) ? ks.base[Cs] : void 0
```

#### 1537. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9876` → after: `L9774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9774) · [Before (L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9876)

```diff
-           overrides: as
+           overrides: os
```

#### 1538. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9880` → after: `L9778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9778) · [Before (L9880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9880)

```diff
-           Ms(bs, null !== (Ys = null === as || void 0 === as ? void 0 : as.get(bs)) && void 0 !== Ys ? Ys : Ps[bs])
+           Cs(Ps, null !== (Es = null === os || void 0 === os ? void 0 : os.get(Ps)) && void 0 !== Es ? Es : ks[Ps])
```

#### 1539. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9882-L9883` → after: `L9780-L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9780-L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9780-L9781) · [Before (L9882-L9883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9882-L9883)

```diff
-         if (as)
-           for (const [bs, gs] of as) Object.hasOwn(Ps, bs) || Ms(bs, gs)
+         if (os)
+           for (const [Ps, Os] of os) Object.hasOwn(ks, Ps) || Cs(Ps, Os)
```

#### 1540. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9888` → after: `L9786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9786) · [Before (L9888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9888)

```diff
-         return void 0 !== Ps && (Ps.base !== gd.d || (null !== (Ms = null === (qs = Ps.overrides) || void 0 === qs ? void 0 : qs.size) && void 0 !== Ms ? Ms : 0) > 0)
+         return void 0 !== ks && (ks.base !== xD.e || (null !== (Cs = null === (ts = ks.overrides) || void 0 === ts ? void 0 : ts.size) && void 0 !== Cs ? Cs : 0) > 0)
```

#### 1541. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9896` → after: `L9794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9794) · [Before (L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9896)

```diff
-           Ib: as,
+           tO: os,
```

#### 1542. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9899` → after: `L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9797) · [Before (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9899)

```diff
-         return Ys || this.getRecipesForItem(ss, Ps)[as].isStarterRecipe || this.haveOneOrMoreIngredientOf(ss, Ms, Ps, as)
+         return Es || this.getRecipesForItem(ss, ks)[os].isStarterRecipe || this.haveOneOrMoreIngredientOf(ss, Cs, ks, os)
```

#### 1543. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9903` → after: `L9801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9801) · [Before (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9903)

```diff
-           as = [];
+           os = [];
```

#### 1544. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9908` → after: `L9806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9806) · [Before (L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9908)

```diff
-               Ib: gs,
+               tO: Os,
```

#### 1545. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9910` → after: `L9808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9808) · [Before (L9910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9910)

```diff
-             }) : as.push({
+             }) : os.push({
```

#### 1546. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9912` → after: `L9810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9810) · [Before (L9912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9912)

```diff
-               Ib: gs,
+               tO: Os,
```

#### 1547. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9916` → after: `L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9814) · [Before (L9916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9916)

```diff
-         })), Ps.concat(as)
+         })), ks.concat(os)
```

#### 1548. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9919` → after: `L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9817) · [Before (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9919)

```diff
-         const as = this.getRecipesForItem(ss, Ms)[qs].station;
+         const os = this.getRecipesForItem(ss, Cs)[ts].station;
```

#### 1549. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9921` → after: `L9819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9819) · [Before (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9921)

```diff
-         Array.isArray(as) ? Ys = as : (Ys = Xd, Xd[0] = as, Xd.length = 1);
+         Array.isArray(os) ? Es = os : (Es = HD, HD[0] = os, HD.length = 1);
```

#### 1550. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9929` → after: `L9827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9827) · [Before (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9929)

```diff
-         const as = this.getRecipesForItem(ss, qs);
+         const os = this.getRecipesForItem(ss, ts);
```

#### 1551. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9933` → after: `L9831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9831) · [Before (L9933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9933)

```diff
-           of as[Ps].requires)
+           of os[ks].requires)
```

#### 1552. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9939-L9941` → after: `L9837-L9839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9837-L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9837-L9839) · [Before (L9939-L9941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9939-L9941)

```diff
-         const as = this.getMaxCraftTimesFromIngredientAmt(ss, Ms, qs, Ps),
-           Ys = this.getCraftTimesInAvailableSpace(ss, Ms, qs, Ps, as);
-         return Math.min(as, Ys)
+         const os = this.getMaxCraftTimesFromIngredientAmt(ss, Cs, ts, ks),
+           Es = this.getCraftTimesInAvailableSpace(ss, Cs, ts, ks, os);
+         return Math.min(os, Es)
```

#### 1553. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9944-L9945` → after: `L9842-L9843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9842-L9843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9842-L9843) · [Before (L9944-L9945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9944-L9945)

```diff
-         const as = this.getRecipesForItem(ss, qs);
-         if (void 0 === as[Ps]) return 0;
+         const os = this.getRecipesForItem(ss, ts);
+         if (void 0 === os[ks]) return 0;
```

#### 1554. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9951` → after: `L9849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9849) · [Before (L9951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9951)

```diff
-           of as[Ps].requires) {
+           of os[ks].requires) {
```

#### 1555. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9959` → after: `L9857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9857) · [Before (L9959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9959)

```diff
-       getCraftTimesInAvailableSpace(ss, Ms, qs, Ps, as) {
+       getCraftTimesInAvailableSpace(ss, Cs, ts, ks, os) {
```

#### 1556. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9963` → after: `L9861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9861) · [Before (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9963)

```diff
-         for (; gs < as;) {
+         for (; Os < os;) {
```

#### 1557. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9965` → after: `L9863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9863) · [Before (L9965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9965)

```diff
-           let vs = Math.min(Ms, as - gs);
+           let zs = Math.min(Cs, os - Os);
```

#### 1558. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9977` → after: `L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9875) · [Before (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9977)

```diff
-         const as = this.getRecipesForItem(ss, qs)[Ps].produces,
+         const os = this.getRecipesForItem(ss, ts)[ks].produces,
```

#### 1559. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9979` → after: `L9877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9877) · [Before (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9979)

```diff
-         if (!1 !== this.bloxd.MX.metadatas[qs].stackable) {
+         if (!1 !== this.bloxd.gx.metadatas[ts].stackable) {
```

#### 1560. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9983` → after: `L9881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9881) · [Before (L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9983)

```diff
-           return Math.floor(ss / as)
+           return Math.floor(ss / os)
```

#### 1561. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9985` → after: `L9883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9883) · [Before (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9985)

```diff
-         return Math.floor(Ys / as)
+         return Math.floor(Es / os)
```

#### 1562. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9987` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9885) · [Before (L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9987)

```diff
-       craftItem(ss, Ms, qs, Ps, as) {
+       craftItem(ss, Cs, ts, ks, os) {
```

#### 1563. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9989-L9990` → after: `L9887-L9888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9887-L9888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9887-L9888) · [Before (L9989-L9990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9989-L9990)

```diff
-             kb: 0,
-             zv: null,
+             kO: 0,
+             Kz: null,
```

#### 1564. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L9995` → after: `L9893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9893) · [Before (L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L9995)

```diff
-         const gs = Math.min(as, bs),
+         const Os = Math.min(os, Ps),
```

#### 1565. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10003` → after: `L9901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9901) · [Before (L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10003)

```diff
-             zv: os,
+             Kz: qs,
```

#### 1566. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10007-L10008` → after: `L9905-L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9905-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9905-L9906) · [Before (L10007-L10008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10007-L10008)

```diff
-           kb: ds / Fs,
-           zv: os,
+           kO: Ds / hs,
+           Kz: qs,
```

#### 1567. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10012` → after: `L9910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9910) · [Before (L10012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10012)

```diff
-       consumeIngredientsForCrafting(ss, Ms, qs, Ps, as) {
+       consumeIngredientsForCrafting(ss, Cs, ts, ks, os) {
```

#### 1568. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10025` → after: `L9923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9923) · [Before (L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10025)

```diff
-           let qs = gs * as;
+           let ts = Os * os;
```

#### 1569. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10028` → after: `L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9926) · [Before (L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10028)

```diff
-               amt: as
+               amt: os
```

#### 1570. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10031` → after: `L9929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9929) · [Before (L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10031)

```diff
-             if (as > 0 && (as >= qs ? (Ms.removeItemName(Ps, qs), qs = 0) : (Ms.removeItemName(Ps, as), qs -= as)), 0 === qs) break
+             if (os > 0 && (os >= ts ? (Cs.removeItemName(ks, ts), ts = 0) : (Cs.removeItemName(ks, os), ts -= os)), 0 === ts) break
```

#### 1571. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10035` → after: `L9933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9933) · [Before (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10035)

```diff
-         let as = 0,
+         let os = 0,
```

#### 1572. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10038` → after: `L9936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9936) · [Before (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10038)

```diff
-         if (!1 !== this.bloxd.MX.metadatas[Ms].stackable) {
+         if (!1 !== this.bloxd.gx.metadatas[Cs].stackable) {
```

#### 1573. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10045` → after: `L9943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9943) · [Before (L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10045)

```diff
-           as = gs.amountPickedUp, Ys = gs.slotIdx, bs = gs.amountAddedToSlot
+           os = Os.amountPickedUp, Es = Os.slotIdx, Ps = Os.amountAddedToSlot
```

#### 1574. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10054` → after: `L9952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9952) · [Before (L10054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10054)

```diff
-             as += qs.amountPickedUp, null === Ys && null !== qs.slotIdx && (Ys = qs.slotIdx, bs = qs.amountAddedToSlot)
+             os += ts.amountPickedUp, null === Es && null !== ts.slotIdx && (Es = ts.slotIdx, Ps = ts.amountAddedToSlot)
```

#### 1575. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10057-L10058` → after: `L9955-L9956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9955-L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9955-L9956) · [Before (L10057-L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10057-L10058)

```diff
-           itemsProvided: as,
-           zv: Ys,
+           itemsProvided: os,
+           Kz: Es,
```

#### 1576. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10076-L10077` → after: `L9974-L9975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9974-L9975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9974-L9975) · [Before (L10076-L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10076-L10077)

```diff
-         let as = this.getSalvageableItem(qs, Ps);
-         if (!as) return !1;
+         let os = this.getSalvageableItem(ts, ks);
+         if (!os) return !1;
```

#### 1577. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10080` → after: `L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9978) · [Before (L10080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10080)

```diff
-         for (; as.some((ss => {
+         for (; os.some((ss => {
```

#### 1578. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10086` → after: `L9984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9984) · [Before (L10086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10086)

```diff
-           if (Ps--, as = this.getSalvageableItem(qs, Ps), Ps <= 0) return !1;
+           if (ks--, os = this.getSalvageableItem(ts, ks), ks <= 0) return !1;
```

#### 1579. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10089` → after: `L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9987) · [Before (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10089)

```diff
-         if (ss.getNumFreeSlots() < as.length) return !1;
+         if (ss.getNumFreeSlots() < os.length) return !1;
```

#### 1580. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10095` → after: `L9993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R9993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L9993) · [Before (L10095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10095)

```diff
-           of as) ss.pickUpItem({
+           of os) ss.pickUpItem({
```

#### 1581. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10107` → after: `L10005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10005) · [Before (L10107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10107)

```diff
-       return qs ? void 0 === Ms ? qs : (Ms <= 0 && (Ms = 1), qs.map((ss => {
+       return ts ? void 0 === Cs ? ts : (Cs <= 0 && (Cs = 1), ts.map((ss => {
```

#### 1582. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10118-L10121` → after: `L10016-L10019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10016-L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10016-L10019) · [Before (L10118-L10121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10118-L10121)

```diff
-     var Jd = qs(41523),
-       Dd = qs(41531),
-       td = qs(789),
-       Gd = qs(8162);
+     var AD = ts(41585),
+       SD = ts(41594),
+       uD = ts(727),
+       nD = ts(8381);
```

#### 1583. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10125` → after: `L10023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10023) · [Before (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10125)

```diff
-           ...bd.p
+           ...pD.n
```

#### 1584. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10129-L10131` → after: `L10027-L10029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10027-L10029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10027-L10029) · [Before (L10129-L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10129-L10131)

```diff
-     var Ud = qs(41520),
-       Qd = qs(40650),
-       Wd = qs(36423);
+     var lD = ts(41576),
+       VD = ts(40689),
+       GD = ts(36519);
```

#### 1585. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10135` → after: `L10033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10033) · [Before (L10135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10135)

```diff
-         this.bloxd = ss, this.enchanter = void 0, Ed ??= new Qd.c(bd.p), this.enchanter = Ed
+         this.bloxd = ss, this.enchanter = void 0, aD ??= new VD.b(pD.n), this.enchanter = aD
```

#### 1586. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10138` → after: `L10036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10036) · [Before (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10138)

```diff
-         return this.bloxd.isClient && console.assert(ss === this.bloxd.Wd.iN || ss === this.bloxd.Wd.oN, "eId in client getPossibleEnchantments must be local player"), this.enchanter.getPossibleEnchantmentsForItem(Ms)
+         return this.bloxd.isClient && console.assert(ss === this.bloxd.mD.RY || ss === this.bloxd.mD.bY, "eId in client getPossibleEnchantments must be local player"), this.enchanter.getPossibleEnchantmentsForItem(Cs)
```

#### 1587. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10141-L10144` → after: `L10039-L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10039-L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10039-L10042) · [Before (L10141-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10141-L10144)

```diff
-         if (this.bloxd.isClient && console.assert(ss === this.bloxd.Wd.iN || ss === this.bloxd.Wd.oN, "eId in client canUseEnchantingTable must be local player"), !this.bloxd.getClientPredictedOption(ss, "canCraft")) return !1;
-         if (!(0, Wd.s)(qs)) return !1;
-         const Ps = this.bloxd.pE.jas(ss).getItemAtIdx(Ms);
-         return 0 !== this.getPossibleEnchantments(ss, null === Ps || void 0 === Ps ? void 0 : Ps.name).length && !(!Ps || (0, Wd.o)(Ps.attributes))
+         if (this.bloxd.isClient && console.assert(ss === this.bloxd.mD.RY || ss === this.bloxd.mD.bY, "eId in client canUseEnchantingTable must be local player"), !this.bloxd.getClientPredictedOption(ss, "canCraft")) return !1;
+         if (!(0, GD.n)(ts)) return !1;
+         const ks = this.bloxd.jF.HEs(ss).getItemAtIdx(Cs);
+         return 0 !== this.getPossibleEnchantments(ss, null === ks || void 0 === ks ? void 0 : ks.name).length && !(!ks || (0, GD.j)(ks.attributes))
```

#### 1588. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10147` → after: `L10045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10045) · [Before (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10147)

```diff
-         return (0, Wd.s)(ss)
+         return (0, GD.n)(ss)
```

#### 1589. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10153` → after: `L10051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10051) · [Before (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10153)

```diff
-         return (0, Wd.j)(ss)
+         return (0, GD.f)(ss)
```

#### 1590. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10156-L10163` → after: `L10054-L10061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10054-L10061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10054-L10061) · [Before (L10156-L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10156-L10163)

```diff
-         return (0, Wd.g)(ss, Ms)
-       }
-     }(0, zs.m)("Coal Ore"), (0, zs.m)("Iron Ore"), (0, zs.m)("Gold Ore"), (0, zs.m)("Diamond Ore"), (0, zs.m)("Moonstone Ore"), (0, zs.m)("Pure Coal Ore"), (0, zs.m)("Pure Iron Ore"), (0, zs.m)("Pure Gold Ore"), (0, zs.m)("Pure Diamond Ore"), (0, zs.m)("Pure Moonstone Ore"), (0,  … [truncated]
-     var Sd = qs(40683),
-       pd = qs(40024),
-       Hd = qs(40692);
-     new Set(Object.keys(Hd.f).map((ss => ss.toLowerCase())));
-     const Kd = new Set(pd.d.map((function(ss) {
+         return (0, GD.e)(ss, Cs)
+       }
+     }(0, ps.k)("Coal Ore"), (0, ps.k)("Iron Ore"), (0, ps.k)("Gold Ore"), (0, ps.k)("Diamond Ore"), (0, ps.k)("Moonstone Ore"), (0, ps.k)("Pure Coal Ore"), (0, ps.k)("Pure Iron Ore"), (0, ps.k)("Pure Gold Ore"), (0, ps.k)("Pure Diamond Ore"), (0, ps.k)("Pure Moonstone Ore"), (0,  … [truncated]
+     var BD = ts(40718),
+       bD = ts(40132),
+       cD = ts(40721);
+     new Set(Object.keys(cD.d).map((ss => ss.toLowerCase())));
+     const KD = new Set(bD.g.map((function(ss) {
```

#### 1591. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10189` → after: `L10087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10087) · [Before (L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10189)

```diff
-         const Ps = null !== (qs = this.resolved) && void 0 !== qs ? qs : this.buildResolvedSettings(ss, Ms);
+         const ks = null !== (ts = this.resolved) && void 0 !== ts ? ts : this.buildResolvedSettings(ss, Cs);
```

#### 1592. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10195` → after: `L10093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10093) · [Before (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10195)

```diff
-         const Ps = null !== (qs = this.blockLookups) && void 0 !== qs ? qs : this.buildBlockLookups(ss, Ms);
+         const ks = null !== (ts = this.blockLookups) && void 0 !== ts ? ts : this.buildBlockLookups(ss, Cs);
```

#### 1593. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10202` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10100) · [Before (L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10202)

```diff
-         const qs = (0, Sd.k)(ss, Ms),
+         const ts = (0, BD.l)(ss, Cs),
```

#### 1594. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10205` → after: `L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10103) · [Before (L10205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10205)

```diff
-             speedMultiplierByBlock: as
+             speedMultiplierByBlock: os
```

#### 1595. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10207` → after: `L10105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10105) · [Before (L10207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10207)

```diff
-         return void 0 === Ps && void 0 === as ? {
+         return void 0 === ks && void 0 === os ? {
```

#### 1596. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10214` → after: `L10112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10112) · [Before (L10214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10214)

```diff
-           speedMultiplierByBlock: nd(qs.speedMultiplierByBlock, as)
+           speedMultiplierByBlock: RD(ts.speedMultiplierByBlock, os)
```

#### 1597. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10218` → after: `L10116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10116) · [Before (L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10218)

```diff
-         const qs = (0, Sd.h)(ss).getBlockLookupsForTier(Ms),
+         const ts = (0, BD.k)(ss).getBlockLookupsForTier(Cs),
```

#### 1598. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10221` → after: `L10119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10119) · [Before (L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10221)

```diff
-             speedMultiplierByBlock: as
+             speedMultiplierByBlock: os
```

#### 1599. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10223-L10224` → after: `L10121-L10122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10121-L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10121-L10122) · [Before (L10223-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10223-L10224)

```diff
-         if (void 0 === Ps && void 0 === as) return qs;
-         const Ys = (0, Sd.k)(ss, Ms);
+         if (void 0 === ks && void 0 === os) return ts;
+         const Es = (0, BD.l)(ss, Cs);
```

#### 1600. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10226-L10227` → after: `L10124-L10125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10124-L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10124-L10125) · [Before (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10226-L10227)

```diff
-           speedMultiplier: void 0 === as ? qs.speedMultiplier : (0, Sd.f)(nd(Ys.speedMultiplierByBlock, as)),
-           canAutoStep: void 0 === Ps ? qs.canAutoStep : (0, Sd.c)(nd(Ys.canAutoStepByBlock, Ps))
+           speedMultiplier: void 0 === os ? ts.speedMultiplier : (0, BD.h)(RD(Es.speedMultiplierByBlock, os)),
+           canAutoStep: void 0 === ks ? ts.canAutoStep : (0, BD.e)(RD(Es.canAutoStepByBlock, ks))
```

#### 1601. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10231` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10129) · [Before (L10231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10231)

```diff
-     var kd = qs(41228);
+     var gD = ts(41275);
```

#### 1602. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10235` → after: `L10133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10133) · [Before (L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10235)

```diff
-         this.fb = new WeakMap
+         this.hO = new WeakMap
```

#### 1603. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10237-L10238` → after: `L10135-L10136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10135-L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10135-L10136) · [Before (L10237-L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10237-L10238)

```diff
-       resize(ss, Ms, qs, Ps, as, Ys) {
-         return Ys && (Ps > Ms || as > qs) ? (this.fb.set(ss, {
+       resize(ss, Cs, ts, ks, os, Es) {
+         return Es && (ks > Cs || os > ts) ? (this.hO.set(ss, {
```

#### 1604. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10240` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10138) · [Before (L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10240)

```diff
-           height: as
+           height: os
```

#### 1605. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10243-L10244` → after: `L10141-L10142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10141-L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10141-L10142) · [Before (L10243-L10244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10243-L10244)

```diff
-           height: Math.min(as, qs)
-         }) : (this.fb.delete(ss), {
+           height: Math.min(os, ts)
+         }) : (this.hO.delete(ss), {
```

#### 1606. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10246` → after: `L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10144) · [Before (L10246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10246)

```diff
-           height: as
+           height: os
```

#### 1607. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10250` → after: `L10148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10148) · [Before (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10250)

```diff
-         return this.fb.get(ss)
+         return this.hO.get(ss)
```

#### 1608. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10253` → after: `L10151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10151) · [Before (L10253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10253)

```diff
-         this.fb.delete(ss)
+         this.hO.delete(ss)
```

#### 1609. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10256-L10257` → after: `L10154-L10155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10154-L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10154-L10155) · [Before (L10256-L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10256-L10257)

```diff
-     var Td = qs(11390),
-       ld = qs(42365);
+     var WD = ts(11671),
+       iD = ts(42436);
```

#### 1610. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10260` → after: `L10158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10158) · [Before (L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10260)

```diff
-         this.isClient = Ms, this.callbacks = qs, this.Wd = void 0, this.pE = void 0, this.multiblockManager = void 0, this.blockDataOwner = void 0, this.craftingManager = void 0, this.enchantingManager = void 0, this.entityNames = {}, this.meshParticleSystems = {}, this.MX = new  … [truncated]
+         this.isClient = Cs, this.callbacks = ts, this.mD = void 0, this.jF = void 0, this.multiblockManager = void 0, this.blockDataOwner = void 0, this.craftingManager = void 0, this.enchantingManager = void 0, this.entityNames = {}, this.meshParticleSystems = {}, this.gx = new  … [truncated]
```

#### 1611. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10262-L10263` → after: `L10160-L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10160-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10160-L10161) · [Before (L10262-L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10262-L10263)

```diff
-       getBlockSolidityForPlayer(ss, Ms, qs, Ps, as) {
-         return !!this.getBlockCollisionForPlayer(ss, Ms, qs, Ps, as)
+       getBlockSolidityForPlayer(ss, Cs, ts, ks, os) {
+         return !!this.getBlockCollisionForPlayer(ss, Cs, ts, ks, os)
```

#### 1612. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10271-L10272` → after: `L10169-L10170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10169-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10169-L10170) · [Before (L10271-L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10271-L10272)

```diff
-       getClientPredictedBlockWith(ss, Ms, qs, Ps, as) {
-         return this.getClientPredictedBlock(Ms, qs, Ps, as)
+       getClientPredictedBlockWith(ss, Cs, ts, ks, os) {
+         return this.getClientPredictedBlock(Cs, ts, ks, os)
```

#### 1613. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10274-L10275` → after: `L10172-L10173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10172-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10172-L10173) · [Before (L10274-L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10274-L10275)

```diff
-       getBlockSolidityWith(ss, Ms, qs, Ps, as, Ys) {
-         return this.getBlockSolidityForPlayer(Ms, qs, Ps, as, Ys)
+       getBlockSolidityWith(ss, Cs, ts, ks, os, Es) {
+         return this.getBlockSolidityForPlayer(Cs, ts, ks, os, Es)
```

#### 1614. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10281` → after: `L10179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10179) · [Before (L10281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10281)

```diff
-       NJ(ss, Ms, qs, Ps, as) {
+       OM(ss, Cs, ts, ks, os) {
```

#### 1615. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10283` → after: `L10181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10181) · [Before (L10283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10283)

```diff
-         this.multiblockManager.NJ(ss, Ms, qs, Ps, as, Ys)
+         this.multiblockManager.OM(ss, Cs, ts, ks, os, Es)
```

#### 1616. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10285-L10287` → after: `L10183-L10185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10183-L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10183-L10185) · [Before (L10285-L10287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10285-L10287)

```diff
-       setBlockNoMulti(ss, Ms, qs, Ps, as) {
-         const Ys = this.vG(ss, Ms, qs);
-         this.setBlockNoMultiImpl(ss, Ms, qs, Ys, Ps), this.getMetaInfo(Ps).rootId !== this.getMetaInfo(Ys).rootId && (this.onBlockRemoved(ss, Ms, qs, Ys, Ps, as), this.blockDataOwner.blockChanged(ss, Ms, qs), this.blockAdded(ss, Ms, qs, Ps))
+       setBlockNoMulti(ss, Cs, ts, ks, os) {
+         const Es = this.Av(ss, Cs, ts);
+         this.setBlockNoMultiImpl(ss, Cs, ts, Es, ks), this.getMetaInfo(ks).rootId !== this.getMetaInfo(Es).rootId && (this.onBlockRemoved(ss, Cs, ts, Es, ks, os), this.blockDataOwner.blockChanged(ss, Cs, ts), this.blockAdded(ss, Cs, ts, ks))
```

#### 1617. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10289` → after: `L10187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10187) · [Before (L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10289)

```diff
-       playerCanPlaceItem(ss, Ms, qs, Ps, as) {
+       playerCanPlaceItem(ss, Cs, ts, ks, os) {
```

#### 1618. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10291` → after: `L10189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10189) · [Before (L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10291)

```diff
-         return as in jX.g ? this.multiblockManager.playerCanPlaceItem(ss, Ms, qs, Ps, as) : this.playerCanChangePos(ss, Ms, qs, Ps, as, Ys)
+         return os in kD.g ? this.multiblockManager.playerCanPlaceItem(ss, Cs, ts, ks, os) : this.playerCanChangePos(ss, Cs, ts, ks, os, Es)
```

#### 1619. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10294` → after: `L10192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10192) · [Before (L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10294)

```diff
-         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
```

#### 1620. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10296` → after: `L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10194) · [Before (L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10296)

```diff
-         return this.isClient ? this.Oss(Ms, qs, Ps) && this.posSatisfiesModifyConstraints(ss, Ms, qs, Ps) && (!this.Wd.MX.dss(as) || this.Wd.ZX.y_.has(as) || !this.Wd.pE.Las(Ms, qs, Ps, this.Wd.MX.R_(as), Ys ? ss : null)) : this.Oss(Ms, qs, Ps) && this.posSatisfiesModifyConstrain … [truncated]
+         return this.isClient ? this.nss(Cs, ts, ks) && this.posSatisfiesModifyConstraints(ss, Cs, ts, ks) && (!this.mD.gx.Ass(os) || this.mD.OD.f4.has(os) || !this.mD.jF.oEs(Cs, ts, ks, this.mD.gx.o4(os), Es ? ss : null)) : this.nss(Cs, ts, ks) && this.posSatisfiesModifyConstrain … [truncated]
```

#### 1621. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10298` → after: `L10196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10196) · [Before (L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10298)

```diff
-       placementOverlapsOwnBody(ss, Ms, qs, Ps, as) {
+       placementOverlapsOwnBody(ss, Cs, ts, ks, os) {
```

#### 1622. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10311-L10312` → after: `L10209-L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10209-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10209-L10210) · [Before (L10311-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10311-L10312)

```diff
-         if (ss && ss !== Td.c) {
-           if (this.MX.metadatas[ss]) return this.MX.metadatas[ss].id;
+         if (ss && ss !== WD.d) {
+           if (this.gx.metadatas[ss]) return this.gx.metadatas[ss].id;
```

#### 1623. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10318` → after: `L10216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10216) · [Before (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10318)

```diff
-         return ss && ss !== Td.c ? this.MX.metadatas[ss].name : Td.c
+         return ss && ss !== WD.d ? this.gx.metadatas[ss].name : WD.d
```

#### 1624. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10321` → after: `L10219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10219) · [Before (L10321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10321)

```diff
-         const Ms = this.MX.metadatas;
+         const Cs = this.gx.metadatas;
```

#### 1625. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10325` → after: `L10223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10223) · [Before (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10325)

```diff
-         return ss && ss !== Td.c ? this.getItemTypeObjImpl(ss) : null
+         return ss && ss !== WD.d ? this.getItemTypeObjImpl(ss) : null
```

#### 1626. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10328-L10329` → after: `L10226-L10227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10226-L10227) · [Before (L10328-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10328-L10329)

```diff
-         if (!ss || ss === Td.c) return Td.g;
-         const Ms = this.MX.metadatas[ss];
+         if (!ss || ss === WD.d) return WD.e;
+         const Cs = this.gx.metadatas[ss];
```

#### 1627. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10337` → after: `L10235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10235) · [Before (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10337)

```diff
-         if (ld.c.has(qs) && (this.isClient || "Player" === this.getEntityType(ss))) {
+         if (iD.b.has(ts) && (this.isClient || "Player" === this.getEntityType(ss))) {
```

#### 1628. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10339-L10340` → after: `L10237-L10238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10237-L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10237-L10238) · [Before (L10339-L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10339-L10340)

```diff
-             as = this.getClientPredictedOption(ss, (0, ld.d)(Ps, qs));
-           if (!(0, Ts.F)(as)) return as
+             os = this.getClientPredictedOption(ss, (0, iD.f)(ks, ts));
+           if (!(0, Ls.N)(os)) return os
```

#### 1629. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10346-L10347` → after: `L10244-L10245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10244-L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10244-L10245) · [Before (L10346-L10347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10346-L10347)

```diff
-         const Ps = null === (qs = this.MX.metadatas[ss]) || void 0 === qs ? void 0 : qs[Ms];
-         return (0, Ts.F)(Ps) && "displayName" === Ms ? this.getItemName(ss) : Ps
+         const ks = null === (ts = this.gx.metadatas[ss]) || void 0 === ts ? void 0 : ts[Cs];
+         return (0, Ls.N)(ks) && "displayName" === Cs ? this.getItemName(ss) : ks
```

#### 1630. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10350` → after: `L10248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10248) · [Before (L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10350)

```diff
-         var qs, Ps, as, Ys;
+         var ts, ks, os, Es;
```

#### 1631. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10356-L10357` → after: `L10254-L10255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10254-L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10254-L10255) · [Before (L10356-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10356-L10357)

```diff
-         const Fs = null === (as = this.getMetaInfo(vs)) || void 0 === as ? void 0 : as.rootName;
-         return Fs ? Math.max(0, null !== (Ys = this.getItemStat(ss, Fs, "attackRange")) && void 0 !== Ys ? Ys : bs) : bs
+         const hs = null === (os = this.getMetaInfo(zs)) || void 0 === os ? void 0 : os.rootName;
+         return hs ? Math.max(0, null !== (Es = this.getItemStat(ss, hs, "attackRange")) && void 0 !== Es ? Es : Ps) : Ps
```

#### 1632. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10361` → after: `L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10259) · [Before (L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10361)

```diff
-         return null !== (Ms = this.getClientPredictedOption(ss, "blockReach")) && void 0 !== Ms ? Ms : Bs.f.Ji
+         return null !== (Cs = this.getClientPredictedOption(ss, "blockReach")) && void 0 !== Cs ? Cs : fs.f.iM
```

#### 1633. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10366-L10368` → after: `L10264-L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10264-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10264-L10266) · [Before (L10366-L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10366-L10368)

```diff
-           var Ps, as, Ys;
-           const bs = null === (Ps = bd.p[null === qs || void 0 === qs ? void 0 : qs.name]) || void 0 === Ps ? void 0 : Ps.harvests,
-             vs = null === (as = bd.p[null === qs || void 0 === qs ? void 0 : qs.name]) || void 0 === as ? void 0 : as.level;
+           var ks, os, Es;
+           const Ps = null === (ks = pD.n[null === ts || void 0 === ts ? void 0 : ts.name]) || void 0 === ks ? void 0 : ks.harvests,
+             zs = null === (os = pD.n[null === ts || void 0 === ts ? void 0 : ts.name]) || void 0 === os ? void 0 : os.level;
```

#### 1634. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10370-L10372` → after: `L10268-L10270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10268-L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10268-L10270) · [Before (L10370-L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10370-L10372)

```diff
-             blockHarvestType: this.MX.metadatas[Ms].harvestType,
-             blockHarvestLevel: this.MX.metadatas[Ms].harvestLevel,
-             harvestLevel: null !== (Ys = this.getItemStat(ss, Ms, "harvestLevel")) && void 0 !== Ys ? Ys : 0,
+             blockHarvestType: this.gx.metadatas[Cs].harvestType,
+             blockHarvestLevel: this.gx.metadatas[Cs].harvestLevel,
+             harvestLevel: null !== (Es = this.getItemStat(ss, Cs, "harvestLevel")) && void 0 !== Es ? Es : 0,
```

#### 1635. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10380` → after: `L10278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10278) · [Before (L10380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10380)

```diff
-         return (0, gs.ue)(this.getItemStat(ss, Ms, "drops"), this.getItemStat(ss, Ms, "specialToolDrop"), (() => this.getMetaInfo(Ms).rootName), qs)
+         return (0, Os.xe)(this.getItemStat(ss, Cs, "drops"), this.getItemStat(ss, Cs, "specialToolDrop"), (() => this.getMetaInfo(Cs).rootName), ts)
```

#### 1636. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10384` → after: `L10282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10282) · [Before (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10384)

```diff
-         return Ms && null !== (qs = null === (Ps = zs.i[ss]) || void 0 === Ps ? void 0 : Ps.ab) && void 0 !== qs ? qs : 1
+         return Cs && null !== (ts = null === (ks = ps.g[ss]) || void 0 === ks ? void 0 : ks.aP) && void 0 !== ts ? ts : 1
```

#### 1637. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10395` → after: `L10293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10293) · [Before (L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10395)

```diff
-         return this.Wd.pE.Pas(ss, "inventory") ? this.Wd.pE.jas(ss).getItemAtSelectedSlot() : null
+         return this.mD.jF.Vos(ss, "inventory") ? this.mD.jF.HEs(ss).getItemAtSelectedSlot() : null
```

#### 1638. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10398` → after: `L10296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10296) · [Before (L10398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10398)

```diff
-         return (0, QM.c)(this.Wd, ss, !1).length >= 1
+         return (0, nC.f)(this.mD, ss, !1).length >= 1
```

#### 1639. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10402-L10403` → after: `L10300-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10300-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10300-L10301) · [Before (L10402-L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10402-L10403)

```diff
-         const Ps = this.MX.metadatas;
-         let as, Ys, bs;
+         const ks = this.gx.metadatas;
+         let os, Es, Ps;
```

#### 1640. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10408` → after: `L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10306) · [Before (L10408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10408)

```diff
-             !(0, Ts.F)(Ms) && (void 0 === as || Ms > as) && (as = Ms);
+             !(0, Ls.N)(Cs) && (void 0 === os || Cs > os) && (os = Cs);
```

#### 1641. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10414` → after: `L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10312) · [Before (L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10414)

```diff
-             void 0 === qs && (qs = (0, ld.d)(this.getItemName(gs), "stoodOnSpeedMultiplier"), this.stoodOnOptions[gs] = qs), void 0 === bs && (bs = this.getPlayerReader(ss));
+             void 0 === ts && (ts = (0, iD.f)(this.getItemName(Os), "stoodOnSpeedMultiplier"), this.stoodOnOptions[Os] = ts), void 0 === Ps && (Ps = this.getPlayerReader(ss));
```

#### 1642. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10417` → after: `L10315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10315) · [Before (L10417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10417)

```diff
-           }(0, Ts.F)(Ms) && (this.stoodOnKnown[gs] || (this.stoodOnDefaults[gs] = this.getDefaultItemStat(gs, "stoodOnSpeedMultiplier"), this.stoodOnKnown[gs] = !0), Ms = this.stoodOnDefaults[gs]), !(0, Ts.F)(Ms) && (void 0 === as || Ms > as) && (as = Ms)
+           }(0, Ls.N)(Cs) && (this.stoodOnKnown[Os] || (this.stoodOnDefaults[Os] = this.getDefaultItemStat(Os, "stoodOnSpeedMultiplier"), this.stoodOnKnown[Os] = !0), Cs = this.stoodOnDefaults[Os]), !(0, Ls.N)(Cs) && (void 0 === os || Cs > os) && (os = Cs)
```

#### 1643. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10419` → after: `L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10317) · [Before (L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10419)

```diff
-         return null !== (qs = as) && void 0 !== qs ? qs : 1
+         return null !== (ts = os) && void 0 !== ts ? ts : 1
```

#### 1644. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10422` → after: `L10320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10320) · [Before (L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10422)

```diff
-         const Ms = this.MX.metadatas,
+         const Cs = this.gx.metadatas,
```

#### 1645. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10425-L10428` → after: `L10323-L10326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10323-L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10323-L10326) · [Before (L10425-L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10425-L10428)

```diff
-         for (let as = 0; as < ss; as++) {
-           if (void 0 === Ms[as]) continue;
-           const ss = this.getDefaultItemStat(as, "stoodOnSpeedMultiplier");
-           (0, Ts.F)(ss) || (qs.push(as), Ps.push(Number(ss)))
+         for (let os = 0; os < ss; os++) {
+           if (void 0 === Cs[os]) continue;
+           const ss = this.getDefaultItemStat(os, "stoodOnSpeedMultiplier");
+           (0, Ls.N)(ss) || (ts.push(os), ks.push(Number(ss)))
```

#### 1646. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10436` → after: `L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10334) · [Before (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10436)

```diff
-         const Ps = this.MX.metadatas;
+         const ks = this.gx.metadatas;
```

#### 1647. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10441` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10339) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10441)

```diff
-             const Ms = (0, ld.d)(this.getItemName(ss), "stoodOnSpeedMultiplier");
+             const Cs = (0, iD.f)(this.getItemName(ss), "stoodOnSpeedMultiplier");
```

#### 1648. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10446` → after: `L10344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10344) · [Before (L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10446)

```diff
-         const as = this.getSyncedClientOptions(this.getPlayerReader(ss)),
+         const os = this.getSyncedClientOptions(this.getPlayerReader(ss)),
```

#### 1649. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10451-L10452` → after: `L10349-L10350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10349-L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10349-L10350) · [Before (L10451-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10451-L10452)

```diff
-           const qs = null === as ? this.getClientPredictedOption(ss, bs) : as[bs];
-           if (!(0, Ts.F)(qs))
+           const ts = null === os ? this.getClientPredictedOption(ss, Ps) : os[Ps];
+           if (!(0, Ls.N)(ts))
```

#### 1650. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10463` → after: `L10361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10361) · [Before (L10463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10463)

```diff
-         return 1 === Ms ? Ps = .5 * qs : 2 === Ms ? Ps = .75 * qs : Ms >= this.maxBunnyHops && (Ps = qs), 1 + Ps
+         return 1 === Cs ? ks = .5 * ts : 2 === Cs ? ks = .75 * ts : Cs >= this.maxBunnyHops && (ks = ts), 1 + ks
```

#### 1651. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10466-L10467` → after: `L10364-L10365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10364-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10364-L10365) · [Before (L10466-L10467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10466-L10467)

```diff
-         const as = Math.min(Ps, this.maxBunnyHops);
-         qs.lastBhopCount !== as && (qs._bhopCount = as, Ms.speedMultiplier.setMultiplierType("bhop", this.getBhopMultiplier(ss, as)), qs.lastBhopCount = as, this.notifyJustAfterBhop(ss, as))
+         const os = Math.min(ks, this.maxBunnyHops);
+         ts.lastBhopCount !== os && (ts._bhopCount = os, Cs.speedMultiplier.setMultiplierType("bhop", this.getBhopMultiplier(ss, os)), ts.lastBhopCount = os, this.notifyJustAfterBhop(ss, os))
```

#### 1652. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10480` → after: `L10378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10378) · [Before (L10480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10480)

```diff
-         return this.Wd.pickBlock(Ms, qs, this.getBlockReach(ss))
+         return this.mD.pickBlock(Cs, ts, this.getBlockReach(ss))
```

#### 1653. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10492` → after: `L10390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10390) · [Before (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10492)

```diff
-         var Ps, as, Ys;
+         var ks, os, Es;
```

#### 1654. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10499-L10501` → after: `L10397-L10399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10397-L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10397-L10399) · [Before (L10499-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10499-L10501)

```diff
-         } = null !== (Ps = null === (as = ss.attributes.customAttributes) || void 0 === as ? void 0 : as._k) && void 0 !== Ps ? Ps : {};
-         ss.attributes.customAttributes = Object.assign(null !== (Ys = ss.attributes.customAttributes) && void 0 !== Ys ? Ys : {}, {
-           author: this.getEntityName(this.isClient ? this.Wd.iN : qs),
+         } = null !== (ks = null === (os = ss.attributes.customAttributes) || void 0 === os ? void 0 : os._k) && void 0 !== ks ? ks : {};
+         ss.attributes.customAttributes = Object.assign(null !== (Es = ss.attributes.customAttributes) && void 0 !== Es ? Es : {}, {
+           author: this.getEntityName(this.isClient ? this.mD.RY : ts),
```

#### 1655. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10503` → after: `L10401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10401) · [Before (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10503)

```diff
-           _k: void 0 === (null === gs || void 0 === gs ? void 0 : gs.text) ? Fs : {
+           _k: void 0 === (null === Os || void 0 === Os ? void 0 : Os.text) ? hs : {
```

#### 1656. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10509-L10512` → after: `L10407-L10410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10407-L10410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10407-L10410) · [Before (L10509-L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10509-L10512)

```diff
-       updateMailboxContents(ss, Ms, qs, Ps, as) {
-         const Ys = zs.i[Ps].name,
-           bs = this.getUpdatedMailboxName(Ps, as);
-         Ys !== bs && this.NJ(ss, Ms, qs, (0, zs.m)(bs))
+       updateMailboxContents(ss, Cs, ts, ks, os) {
+         const Es = ps.g[ks].name,
+           Ps = this.getUpdatedMailboxName(ks, os);
+         Es !== Ps && this.OM(ss, Cs, ts, (0, ps.k)(Ps))
```

#### 1657. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10516-L10517` → after: `L10414-L10415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10414-L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10414-L10415) · [Before (L10516-L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10516-L10517)

```diff
-         const Ps = zs.i[ss].name.split("|");
-         return `${Ps[0]}|meta|${null!==(qs=Ps[2])&&void 0!==qs?qs:"rot1"}|${Ms>0?"full":"empty"}`
+         const ks = ps.g[ss].name.split("|");
+         return `${ks[0]}|meta|${null!==(ts=ks[2])&&void 0!==ts?ts:"rot1"}|${Cs>0?"full":"empty"}`
```

#### 1658. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10520` → after: `L10418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10418) · [Before (L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10520)

```diff
-         const qs = zs.i[ss].name,
+         const ts = ps.g[ss].name,
```

#### 1659. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10523-L10524` → after: `L10421-L10422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10421-L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10421-L10422) · [Before (L10523-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10523-L10524)

```diff
-           var as;
-           return `${0===Ms?"Empty Bookshelf":"Bookshelf"}|meta|${null!==(as=Ps[2])&&void 0!==as?as:"rot1"}|books${Ms}`
+           var os;
+           return `${0===Cs?"Empty Bookshelf":"Bookshelf"}|meta|${null!==(os=ks[2])&&void 0!==os?os:"rot1"}|books${Cs}`
```

#### 1660. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10531-L10536` → after: `L10429-L10434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10429-L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10429-L10434) · [Before (L10531-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10531-L10536)

```diff
-         const as = this.pE.jas(ss).getItems();
-         for (let Ys = 0; Ys < as.length; Ys++) {
-           const ss = as[Ys];
-           if (gs.r.includes(null === ss || void 0 === ss ? void 0 : ss.name)) {
-             const as = Math.abs(Ys - Ms);
-             as < Ps && (Ps = as, qs = ss.name)
+         const os = this.jF.HEs(ss).getItems();
+         for (let Es = 0; Es < os.length; Es++) {
+           const ss = os[Es];
+           if (Os.p.includes(null === ss || void 0 === ss ? void 0 : ss.name)) {
+             const os = Math.abs(Es - Cs);
+             os < ks && (ks = os, ts = ss.name)
```

#### 1661. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10544-L10545` → after: `L10442-L10443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10442-L10443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10442-L10443) · [Before (L10544-L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10544-L10545)

```diff
-           as = this.getItemStat(ss, Ps.name, "afterEatenItem");
-         if (void 0 !== as) Ms.setItemSlot(qs, as, this.getItemStat(ss, as, "stackable") ? 1 : null);
+           os = this.getItemStat(ss, ks.name, "afterEatenItem");
+         if (void 0 !== os) Cs.setItemSlot(ts, os, this.getItemStat(ss, os, "stackable") ? 1 : null);
```

#### 1662. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10548` → after: `L10446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10446) · [Before (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10548)

```diff
-           ss <= 0 ? Ms.setItemSlot(qs, Td.c, null) : Ms.setItemSlot(qs, Ps.name, ss, Ps.attributes)
+           ss <= 0 ? Cs.setItemSlot(ts, WD.d, null) : Cs.setItemSlot(ts, ks.name, ss, ks.attributes)
```

#### 1663. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10552` → after: `L10450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10450) · [Before (L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10552)

```diff
-         if (this.pE.Pas(ss, "itemState")) return "Item";
+         if (this.jF.Vos(ss, "itemState")) return "Item";
```

#### 1664. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10556` → after: `L10454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10454) · [Before (L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10556)

```diff
-           return -1 === ss ? Ms : Ms.slice(0, ss)
+           return -1 === ss ? Cs : Cs.slice(0, ss)
```

#### 1665. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10562` → after: `L10460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10460) · [Before (L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10562)

```diff
-         let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.isClient || qs;
+         let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.isClient || ts;
```

#### 1666. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10564` → after: `L10462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10462) · [Before (L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10564)

```diff
-           bs = ts().copy(this.tempVec2, Bs.p[Ys.pose]);
+           Ps = ws().copy(this.tempVec2, fs.o[Es.pose]);
```

#### 1667. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10569` → after: `L10467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10467) · [Before (L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10569)

```diff
-           const Ms = (0, Jd.f)(this.bMs(ss), this.getLifeformType(ss));
+           const Cs = (0, AD.i)(this.qCs(ss), this.getLifeformType(ss));
```

#### 1668. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10574` → after: `L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10472) · [Before (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10574)

```diff
-         Ps && (Fs += Math.max(Math.abs(Ps[0]), Math.abs(Ps[2])), zs += Ps[1]), (Fs > Dd.e || zs > Dd.d) && ((Ms.type !== Gd.q.DEFAULT || Ps) && this.onCollisionBoxCapped(), Fs = Math.min(Fs, Dd.e), zs = Math.min(zs, Dd.d)), this.updatePositionAndPhysicsImpl(ss, Ms, qs, null !== P … [truncated]
+         ks && (hs += Math.max(Math.abs(ks[0]), Math.abs(ks[2])), ps += ks[1]), (hs > SD.f || ps > SD.c) && ((Cs.type !== nD.q.DEFAULT || ks) && this.onCollisionBoxCapped(), hs = Math.min(hs, SD.f), ps = Math.min(ps, SD.c)), this.updatePositionAndPhysicsImpl(ss, Cs, ts, null !== k … [truncated]
```

#### 1669. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10576-L10580` → after: `L10474-L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10474-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10474-L10478) · [Before (L10576-L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10576-L10580)

```diff
-       setPhysicsBodySize(ss, Ms, qs, Ps, as) {
-         const Ys = this.Wd.pE.Iss(ss),
-           bs = null === qs && !(0, ms.y)(Ms.type),
-           gs = this.playerBodyGrowth.resize(Ys, Ys.width, Ys.height, Ps, as, bs);
-         this.Wd.pE.HYs(ss, gs.width, gs.height, gs.width)
+       setPhysicsBodySize(ss, Cs, ts, ks, os) {
+         const Es = this.mD.jF.Jss(ss),
+           Ps = null === ts && !(0, ms.z)(Cs.type),
+           Os = this.playerBodyGrowth.resize(Es, Es.width, Es.height, ks, os, Ps);
+         this.mD.jF.YEs(ss, Os.width, Os.height, Os.width)
```

#### 1670. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10583` → after: `L10481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10481) · [Before (L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10583)

```diff
-         const Ms = this.Wd.pE.Iss(ss),
+         const Cs = this.mD.jF.Jss(ss),
```

#### 1671. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10589-L10591` → after: `L10487-L10489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10487-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10487-L10489) · [Before (L10589-L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10589-L10591)

```diff
-         const Ps = this.Wd.pE.Iss(ss),
-           as = null !== (qs = Ps.Cd) && void 0 !== qs ? qs : this.Wd.Cd;
-         return function(ss, Ms, qs, Ps, as) {
+         const ks = this.mD.jF.Jss(ss),
+           os = null !== (ts = ks.Hq) && void 0 !== ts ? ts : this.mD.Hq;
+         return function(ss, Cs, ts, ks, os) {
```

#### 1672. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10603` → after: `L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10501) · [Before (L10603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10603)

```diff
-                 const Ps = as(os + Ms[0], ss + Ms[1], qs + Ms[2]);
+                 const ks = os(qs + Cs[0], ss + Cs[1], ts + Cs[2]);
```

#### 1673. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10606` → after: `L10504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10504) · [Before (L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10606)

```diff
-                 const Ys = !0 === Ps ? xd : Ps;
+                 const Es = !0 === ks ? UD : ks;
```

#### 1674. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10611` → after: `L10509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10509) · [Before (L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10611)

```diff
-         }(Ps.tas, as, Ms.width, Ms.height, ((Ms, qs, Ps) => this.Oss(Ms, qs, Ps) ? this.getBlockCollisionForPlayer(ss, Ms, qs, Ps, this.getClientPredictedBlock(ss, Ms, qs, Ps)) : null))
+         }(ks.ros, os, Cs.width, Cs.height, ((Cs, ts, ks) => this.nss(Cs, ts, ks) ? this.getBlockCollisionForPlayer(ss, Cs, ts, ks, this.getClientPredictedBlock(ss, Cs, ts, ks)) : null))
```

#### 1675. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10614` → after: `L10512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10512) · [Before (L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10614)

```diff
-         const Ms = this.Wd.pE.Iss(ss),
+         const Cs = this.mD.jF.Jss(ss),
```

#### 1676. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10616` → after: `L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10514) · [Before (L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10616)

```diff
-         void 0 !== qs && (this.playerBodyGrowth.clear(Ms), this.Wd.pE.HYs(ss, qs.width, qs.height, qs.width))
+         void 0 !== ts && (this.playerBodyGrowth.clear(Cs), this.mD.jF.YEs(ss, ts.width, ts.height, ts.width))
```

#### 1677. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10620` → after: `L10518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10518) · [Before (L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10620)

```diff
-         return null !== (Ms = null === (qs = this.vehicleSettingOverridesByEId.get(ss)) || void 0 === qs ? void 0 : qs.getOverrides()) && void 0 !== Ms ? Ms : null
+         return null !== (Cs = null === (ts = this.vehicleSettingOverridesByEId.get(ss)) || void 0 === ts ? void 0 : ts.getOverrides()) && void 0 !== Cs ? Cs : null
```

#### 1678. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10641` → after: `L10539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10539) · [Before (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10641)

```diff
-         return this.pE.Zas(ss).physicsState
+         return this.jF.Qos(ss).physicsState
```

#### 1679. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10653` → after: `L10551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10551) · [Before (L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10653)

```diff
-         return void 0 === Ps ? (0, Sd.k)(Ms.type, Ms.tier) : Ps.getResolvedSettings(Ms.type, Ms.tier)
+         return void 0 === ks ? (0, BD.l)(Cs.type, Cs.tier) : ks.getResolvedSettings(Cs.type, Cs.tier)
```

#### 1680. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10658` → after: `L10556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10556) · [Before (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10658)

```diff
-         return void 0 === Ps ? (0, Sd.h)(Ms.type).getBlockLookupsForTier(Ms.tier) : Ps.getBlockLookups(Ms.type, Ms.tier)
+         return void 0 === ks ? (0, BD.k)(Cs.type).getBlockLookupsForTier(Cs.tier) : ks.getBlockLookups(Cs.type, Cs.tier)
```

#### 1681. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10663-L10664` → after: `L10561-L10562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10561-L10562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10561-L10562) · [Before (L10663-L10664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10663-L10664)

```diff
-           pE: qs
-         } = this.Wd, Ps = qs.getState(ss, qs.names.tX);
+           jF: ts
+         } = this.mD, ks = ts.getState(ss, ts.names.ED);
```

#### 1682. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10670-L10671` → after: `L10568-L10569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10568-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10568-L10569) · [Before (L10670-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10670-L10671)

```diff
-         const Ps = this.Wd.pE.j_(null !== Ms && void 0 !== Ms ? Ms : this.Wd.iN),
-           as = qs.physicsState,
+         const ks = this.mD.jF.i4(null !== Cs && void 0 !== Cs ? Cs : this.mD.RY),
+           os = ts.physicsState,
```

#### 1683. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10674-L10675` → after: `L10572-L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10572-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10572-L10573) · [Before (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10674-L10675)

```diff
-           } = (0, Sd.k)(as.type, as.tier);
-         Ps.WJ[1] = 0, Ps.applyImpulse([0, Ys, 0]), this.useConsumableVehicleImpl(Ms, ss, qs)
+           } = (0, BD.l)(os.type, os.tier);
+         ks.WT[1] = 0, ks.applyImpulse([0, Es, 0]), this.useConsumableVehicleImpl(Cs, ss, ts)
```

#### 1684. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10678-L10679` → after: `L10576-L10577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10576-L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10576-L10577) · [Before (L10678-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10678-L10679)

```diff
-         const Ps = this.Wd.pE.j_(ss),
-           as = 50 * qs,
+         const ks = this.mD.jF.i4(ss),
+           os = 50 * ts,
```

#### 1685. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10683` → after: `L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10581) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10683)

```diff
-         Ys[1] = Math.sign(bs - -.65) * Math.min(.8, 6 * (bs - -.65) ** 2), ts().scale(Ys, Ys, as), Ps.applyImpulse(Ys)
+         Es[1] = Math.sign(Ps - -.65) * Math.min(.8, 6 * (Ps - -.65) ** 2), ws().scale(Es, Es, os), ks.applyImpulse(Es)
```

#### 1686. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10687-L10688` → after: `L10585-L10586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10585-L10586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10585-L10586) · [Before (L10687-L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10687-L10688)

```diff
-           as = Bs.f.gliderFuelCooldown * qs,
-           Ys = this.isClient ? as : Math.max(0, as - Bs.f.gliderFuelServerLeewayMs);
+           os = fs.f.gliderFuelCooldown * ts,
+           Es = this.isClient ? os : Math.max(0, os - fs.f.gliderFuelServerLeewayMs);
```

#### 1687. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10692` → after: `L10590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10590) · [Before (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10692)

```diff
-         (0, kd.j)(this.Wd, ss, Ms, qs)
+         (0, gD.k)(this.mD, ss, Cs, ts)
```

#### 1688. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10696` → after: `L10594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10594) · [Before (L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10696)

```diff
-         for (const qs of this.Wd.pE.cV(this.Wd.pE.names.OE)) qs.cB === ss && Ms.push(qs.KV);
+         for (const ts of this.mD.jF.iN(this.mD.jF.names.lF)) ts.Zf === ss && Cs.push(ts.mN);
```

#### 1689. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10699` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10597) · [Before (L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10699)

```diff
-       chunkAdded(ss, Ms, qs, Ps, as) {
+       chunkAdded(ss, Cs, ts, ks, os) {
```

#### 1690. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10701-L10704` → after: `L10599-L10602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10599-L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10599-L10602) · [Before (L10701-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10701-L10704)

```diff
-         this.isClient && this.removingChunk(ss, Ms, qs, !1), this.blockDataOwner.chunkAdded(ss, Ms, qs, as), null === (Ys = (bs = this.callbacks).justAfterAddingChunk) || void 0 === Ys || Ys.call(bs, ss, Ms, qs, Ps);
-         for (const gs of as) {
-           const [as, Ys, bs] = gs.pos, vs = Ps.get(as, Ys, bs), [Fs, zs, Xs] = [ss * Bs.f.bX, Ms * Bs.f.bX, qs * Bs.f.bX];
-           this.blockAdded(Fs + as, zs + Ys, Xs + bs, vs)
+         this.isClient && this.removingChunk(ss, Cs, ts, !1), this.blockDataOwner.chunkAdded(ss, Cs, ts, os), null === (Es = (Ps = this.callbacks).justAfterAddingChunk) || void 0 === Es || Es.call(Ps, ss, Cs, ts, ks);
+         for (const Os of os) {
+           const [os, Es, Ps] = Os.pos, zs = ks.get(os, Es, Ps), [hs, ps, xs] = [ss * fs.f.Zx, Cs * fs.f.Zx, ts * fs.f.Zx];
+           this.blockAdded(hs + os, ps + Es, xs + Ps, zs)
```

#### 1691. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10708-L10709` → after: `L10606-L10607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10606-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10606-L10607) · [Before (L10708-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10708-L10709)

```diff
-         var as, Ys;
-         this.blockDataOwner.removingChunk(ss, Ms, qs, Ps), null === (as = (Ys = this.callbacks).justAfterRemovingChunk) || void 0 === as || as.call(Ys, ss, Ms, qs)
+         var os, Es;
+         this.blockDataOwner.removingChunk(ss, Cs, ts, ks), null === (os = (Es = this.callbacks).justAfterRemovingChunk) || void 0 === os || os.call(Es, ss, Cs, ts)
```

#### 1692. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10720-L10721` → after: `L10618-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10618-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10618-L10619) · [Before (L10720-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10720-L10721)

```diff
-           as = null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps[1]) && void 0 !== Ms ? Ms : 0,
-           Ys = this.Wd.pE.Vas(ss);
+           os = null !== (Cs = null === ks || void 0 === ks ? void 0 : ks[1]) && void 0 !== Cs ? Cs : 0,
+           Es = this.mD.jF.qEs(ss);
```

#### 1693. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10726` → after: `L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10624) · [Before (L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10726)

```diff
-         } = (0, Ud.g)(qs), vs = as + gs * this.bMs(ss) * bs;
+         } = (0, lD.f)(ts), zs = os + Os * this.qCs(ss) * Ps;
```

#### 1694. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10730-L10731` → after: `L10628-L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10628-L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10628-L10629) · [Before (L10730-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10730-L10731)

```diff
-         const Ms = this.Wd.pE.Iss(ss);
-         if (this.Wd.pE.Zas(ss).movementType !== Gd.m.GLIDING) {
+         const Cs = this.mD.jF.Jss(ss);
+         if (this.mD.jF.Qos(ss).movementType !== nD.n.GLIDING) {
```

#### 1695. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10743-L10744` → after: `L10641-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10641-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10641-L10642) · [Before (L10743-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10743-L10744)

```diff
-           as = this.tempVec1;
-         as[0] = Ps[0], as[1] = Ps[1] + qs, as[2] = Ps[2];
+           os = this.tempVec1;
+         os[0] = ks[0], os[1] = ks[1] + ts, os[2] = ks[2];
```

#### 1696. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10751` → after: `L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10649) · [Before (L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10751)

```diff
-           as[0] += bs[0] * qs + bs[2] * Ms, as[2] += bs[2] * qs - bs[0] * Ms
+           os[0] += Ps[0] * ts + Ps[2] * Cs, os[2] += Ps[2] * ts - Ps[0] * Cs
```

#### 1697. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10753` → after: `L10651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10651) · [Before (L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10753)

```diff
-         return Ms ? as.slice() : as
+         return Cs ? os.slice() : os
```

#### 1698. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10755-L10756` → after: `L10653-L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10653-L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10653-L10654) · [Before (L10755-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10755-L10756)

```diff
-       Tas(ss, Ms) {
-         return ts().subtract(null !== Ms && void 0 !== Ms ? Ms : ts().create(), ss, this.Wd.Cd)
+       EEs(ss, Cs) {
+         return ws().subtract(null !== Cs && void 0 !== Cs ? Cs : ws().create(), ss, this.mD.Hq)
```

#### 1699. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10758-L10759` → after: `L10656-L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10656-L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10656-L10657) · [Before (L10758-L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10758-L10759)

```diff
-       FMs(ss, Ms) {
-         return ts().add(null !== Ms && void 0 !== Ms ? Ms : ts().create(), ss, this.Wd.Cd)
+       TCs(ss, Cs) {
+         return ws().add(null !== Cs && void 0 !== Cs ? Cs : ws().create(), ss, this.mD.Hq)
```

#### 1700. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10768-L10769` → after: `L10666-L10667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10666-L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10666-L10667) · [Before (L10768-L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10768-L10769)

```diff
-         var as, Ys, bs, gs;
-         this.Oss(ss, Ms, qs) && (null === (as = (Ys = this.callbacks).justBeforeBlockAdded) || void 0 === as || as.call(Ys, ss, Ms, qs, Ps), "Bookshelf" === this.getMetaInfo(Ps).rootName && void 0 === (null === (bs = this.blockDataOwner.getBlockData(ss, Ms, qs)) || void 0 === bs  … [truncated]
+         var os, Es, Ps, Os;
+         this.nss(ss, Cs, ts) && (null === (os = (Es = this.callbacks).justBeforeBlockAdded) || void 0 === os || os.call(Es, ss, Cs, ts, ks), "Bookshelf" === this.getMetaInfo(ks).rootName && void 0 === (null === (Ps = this.blockDataOwner.getBlockData(ss, Cs, ts)) || void 0 === Ps  … [truncated]
```

#### 1701. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10780` → after: `L10678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10678) · [Before (L10780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10780)

```diff
-         const Ps = this.Wd.pE.Zas(ss);
+         const ks = this.mD.jF.Qos(ss);
```

#### 1702. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10782-L10783` → after: `L10680-L10681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10680-L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10680-L10681) · [Before (L10782-L10783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10782-L10783)

```diff
-         const as = this.Wd.pE.j_(ss);
-         as.WJ[0] = 0, as.WJ[2] = 0, qs && (as.WJ[1] > 0 && (as.WJ[1] = 0), as.k_[1] > 0 && (as.k_[1] = 0), this.Wd.pE.Vas(ss).hitInPrevTick = !0);
+         const os = this.mD.jF.i4(ss);
+         os.WT[0] = 0, os.WT[2] = 0, ts && (os.WT[1] > 0 && (os.WT[1] = 0), os.J9[1] > 0 && (os.J9[1] = 0), this.mD.jF.qEs(ss).hitInPrevTick = !0);
```

#### 1703. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10787` → after: `L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10685) · [Before (L10787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10787)

```diff
-         Ms[0] = gs.e.clampAbs(Ms[0], Ys), Ms[1] = gs.e.clampAbs(Ms[1], Ys), Ms[2] = gs.e.clampAbs(Ms[2], Ys), as.applyImpulse(Ms)
+         Cs[0] = Os.d.clampAbs(Cs[0], Es), Cs[1] = Os.d.clampAbs(Cs[1], Es), Cs[2] = Os.d.clampAbs(Cs[2], Es), os.applyImpulse(Cs)
```

#### 1704. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10789` → after: `L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10687) · [Before (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10789)

```diff
-       jas(ss) {
+       HEs(ss) {
```

#### 1705. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10791` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10689) · [Before (L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10791)

```diff
-         return null === (Ms = this.Wd.pE.ras(ss)) || void 0 === Ms ? void 0 : Ms.inventory
+         return null === (Cs = this.mD.jF.fEs(ss)) || void 0 === Cs ? void 0 : Cs.inventory
```

#### 1706. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10798` → after: `L10696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10696) · [Before (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10798)

```diff
-           as = null;
+           os = null;
```

#### 1707. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10805-L10806` → after: `L10703-L10704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10703-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10703-L10704) · [Before (L10805-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10805-L10806)

```diff
-               const Fs = this.vG(gs[0], gs[1], gs[2]);
-               this.Wd.MX.dss(Fs) && (Ps = vs, as = Fs)
+               const hs = this.Av(Os[0], Os[1], Os[2]);
+               this.mD.gx.Ass(hs) && (ks = zs, os = hs)
```

#### 1708. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10808` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10706) · [Before (L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10808)

```diff
-         return as
+         return os
```

#### 1709. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10811` → after: `L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10709) · [Before (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10811)

```diff
-         return (0, gs.le)(this.getPlayerRanks(ss), Ms)
+         return (0, Os.he)(this.getPlayerRanks(ss), Cs)
```

#### 1710. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10814` → after: `L10712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10712) · [Before (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10814)

```diff
-         return (0, gs.ne)(this.getPlayerRanks(ss), Ms)
+         return (0, Os.le)(this.getPlayerRanks(ss), Cs)
```

#### 1711. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10816-L10819` → after: `L10714-L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10714-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10714-L10717) · [Before (L10816-L10819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10816-L10819)

```diff
-       getBlockCollisionForWalkThroughContext(ss, Ms, qs, Ps, as, Ys, bs) {
-         const gs = null !== Ps && void 0 !== Ps ? Ps : this.vG(ss, Ms, qs),
-           vs = this.Wd.MX.Io(gs);
-         return (0, HP.f)(ss, Ms, qs, gs, vs, as, Ys, bs)
+       getBlockCollisionForWalkThroughContext(ss, Cs, ts, ks, os, Es, Ps) {
+         const Os = null !== ks && void 0 !== ks ? ks : this.Av(ss, Cs, ts),
+           zs = this.mD.gx.eq(Os);
+         return (0, bk.e)(ss, Cs, ts, Os, zs, os, Es, Ps)
```

#### 1712. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10821-L10823` → after: `L10719-L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10719-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10719-L10721) · [Before (L10821-L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10821-L10823)

```diff
-       updateWalkThroughRectContext(ss, Ms, qs, Ps, as) {
-         switch ((0, EM.lb)(Ms, Ps), (0, EM.lb)(Ms, as), qs) {
-           case td.p.CAN_WALK_THROUGH:
+       updateWalkThroughRectContext(ss, Cs, ts, ks, os) {
+         switch ((0, lC.Z)(Cs, ks), (0, lC.Z)(Cs, os), ts) {
+           case uD.t.CAN_WALK_THROUGH:
```

#### 1713. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10826-L10827` → after: `L10724-L10725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10724-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10724-L10725) · [Before (L10826-L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10826-L10827)

```diff
-           case td.p.CANT_WALK_THROUGH:
-             as.push(Ms);
+           case uD.t.CANT_WALK_THROUGH:
+             os.push(Cs);
```

#### 1714. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10829` → after: `L10727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10727) · [Before (L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10829)

```diff
-           case td.p.DEFAULT_WALK_THROUGH:
+           case uD.t.DEFAULT_WALK_THROUGH:
```

#### 1715. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10835` → after: `L10733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10733) · [Before (L10835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10835)

```diff
-       parseSwapFenceGateArgs(ss, Ms, qs, Ps, as) {
+       parseSwapFenceGateArgs(ss, Cs, ts, ks, os) {
```

#### 1716. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10837-L10839` → after: `L10735-L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10735-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10735-L10737) · [Before (L10837-L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10837-L10839)

```diff
-           bs = zs.i[as];
-         const gs = zs.i[this.vG(Ms, qs - 1, Ps)];
-         !(0, sd.p)(bs) && (0, sd.p)(gs) && (Ys = [Ms, qs - 1, Ps], bs = gs);
+           Ps = ps.g[os];
+         const Os = ps.g[this.Av(Cs, ts - 1, ks)];
+         !(0, ED.u)(Ps) && (0, ED.u)(Os) && (Es = [Cs, ts - 1, ks], Ps = Os);
```

#### 1717. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10844` → after: `L10742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10742) · [Before (L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10844)

```diff
-         } = bs.meta, [ds, , os] = this.getEntityPos(ss), Bs = Xs ? Fs : (0, sd.k)(Fs, ds - (Ys[0] + .5), os - (Ys[2] + .5));
+         } = Ps.meta, [Ds, , qs] = this.getEntityPos(ss), fs = xs ? hs : (0, ED.p)(hs, Ds - (Es[0] + .5), qs - (Es[2] + .5));
```

#### 1718. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10847` → after: `L10745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10745) · [Before (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10847)

```diff
-           toRootId: (0, zs.m)((0, sd.g)(vs, Bs, !Xs)),
+           toRootId: (0, ps.k)((0, ED.j)(zs, fs, !xs)),
```

#### 1719. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10851-L10853` → after: `L10749-L10751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10749-L10751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10749-L10751) · [Before (L10851-L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10851-L10853)

```diff
-       parseSwapDoorTypeOpenClosedArgs(ss, Ms, qs, Ps, as) {
-         if ((0, sd.s)(zs.i[as])) return this.parseSwapFenceGateArgs(ss, Ms, qs, Ps, as);
-         const Ys = zs.i[as].name.split("|"),
+       parseSwapDoorTypeOpenClosedArgs(ss, Cs, ts, ks, os) {
+         if ((0, ED.v)(ps.g[os])) return this.parseSwapFenceGateArgs(ss, Cs, ts, ks, os);
+         const Es = ps.g[os].name.split("|"),
```

#### 1720. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10860` → after: `L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10758) · [Before (L10860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10860)

```diff
-             compX: as,
+             compX: os,
```

#### 1721. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10864` → after: `L10762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10762) · [Before (L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10864)

```diff
-           vs = ss, gs = [Ms - as, qs - Ys, Ps - Fs]
+           zs = ss, Os = [Cs - os, ts - Es, ks - hs]
```

#### 1722. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10873` → after: `L10771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10771) · [Before (L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10873)

```diff
-           toRootId: (0, zs.m)(ds),
+           toRootId: (0, ps.k)(Ds),
```

#### 1723. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10878` → after: `L10776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10776) · [Before (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10878)

```diff
-     var fd = qs(41267);
+     var ZD = ts(41305);
```

#### 1724. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10892` → after: `L10790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10790) · [Before (L10892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10892)

```diff
-         this.changedCells.set(`${ss},${Ms},${qs}`, [ss, Ms, qs]), this.redrawQueued || (this.redrawQueued = !0, queueMicrotask((() => {
+         this.changedCells.set(`${ss},${Cs},${ts}`, [ss, Cs, ts]), this.redrawQueued || (this.redrawQueued = !0, queueMicrotask((() => {
```

#### 1725. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10897-L10899` → after: `L10795-L10797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10795-L10797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10795-L10797) · [Before (L10897-L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10897-L10899)

```diff
-         const Ps = `${ss},${Ms},${qs}`,
-           as = this.waitingOnChunk.get(Ps);
-         if (as) {
+         const ks = `${ss},${Cs},${ts}`,
+           os = this.waitingOnChunk.get(ks);
+         if (os) {
```

#### 1726. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10901` → after: `L10799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10799) · [Before (L10901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10901)

```diff
-           for (const [ss, Ms, qs] of as.values()) this.changed(ss, Ms, qs)
+           for (const [ss, Cs, ts] of os.values()) this.changed(ss, Cs, ts)
```

#### 1727. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10906` → after: `L10804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10804) · [Before (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10906)

```diff
-           }] of this.drawnText)(0, Ts.S)(bs).join() === Ps && (this.drawnText.delete(Ys), this.changed(...gs))
+           }] of this.drawnText)(0, Ls.Z)(Ps).join() === ks && (this.drawnText.delete(Es), this.changed(...Os))
```

#### 1728. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10919` → after: `L10817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10817) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10919)

```diff
-           for (const [ss, Ms, as] of Rd) this.collectBoard([bs + ss, gs + Ms, vs + as], Ps, qs)
+           for (const [ss, Cs, os] of QD) this.collectBoard([Ps + ss, Os + Cs, zs + os], ks, ts)
```

#### 1729. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10923` → after: `L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10821) · [Before (L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10923)

```diff
-         const as = new Set;
+         const os = new Set;
```

#### 1730. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10925-L10927` → after: `L10823-L10825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10823-L10825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10823-L10825) · [Before (L10925-L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10925-L10927)

```diff
-           if (as.has(bs.join())) continue;
-           const qs = (0, fd.b)(ss, Ms, bs[0], bs[1], bs[2]);
-           for (const ss of qs.cells) as.add(ss.join());
+           if (os.has(Ps.join())) continue;
+           const ts = (0, ZD.e)(ss, Cs, Ps[0], Ps[1], Ps[2]);
+           for (const ss of ts.cells) os.add(ss.join());
```

#### 1731. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10929` → after: `L10827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10827) · [Before (L10929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10929)

```diff
-           if ((0, fd.d)(Ps)) {
+           if ((0, ZD.f)(ks)) {
```

#### 1732. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10934` → after: `L10832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10832) · [Before (L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10934)

```diff
-             this.bloxd.client.meshCreator.addNoticeboardText(qs.rect, ss.text, null !== (Ys = ss.textSize) && void 0 !== Ys ? Ys : 0), this.drawnText.set(qs.rect.anchor.join(), {
+             this.bloxd.client.meshCreator.addNoticeboardText(ts.rect, ss.text, null !== (Es = ss.textSize) && void 0 !== Es ? Es : 0), this.drawnText.set(ts.rect.anchor.join(), {
```

#### 1733. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10942-L10943` → after: `L10840-L10841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10840-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10840-L10841) · [Before (L10942-L10943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10942-L10943)

```diff
-         const Ps = this.bloxd.vG(...ss);
-         if (!(0, fd.g)(Ps) || Ms.has(ss.join())) return;
+         const ks = this.bloxd.Av(...ss);
+         if (!(0, ZD.j)(ks) || Cs.has(ss.join())) return;
```

#### 1734. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10945` → after: `L10843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10843) · [Before (L10945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10945)

```diff
-           rootId: as,
+           rootId: os,
```

#### 1735. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10947` → after: `L10845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10845) · [Before (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10947)

```diff
-         } = zs.i[Ps].meta, gs = Ys.s[bs], vs = [ss];
+         } = ps.g[ks].meta, Os = Es.s[Ps], zs = [ss];
```

#### 1736. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10950` → after: `L10848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10848) · [Before (L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10950)

```diff
-         for (; vs.length > 0 && qs.length - Fs < fd.h;) {
+         for (; zs.length > 0 && ts.length - hs < ZD.l;) {
```

#### 1737. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10958` → after: `L10856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10856) · [Before (L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10958)

```diff
-             if (!this.bloxd.Oss(...gs)) {
+             if (!this.bloxd.nss(...Os)) {
```

#### 1738. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10962-L10963` → after: `L10860-L10861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10860-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10860-L10861) · [Before (L10962-L10963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10962-L10963)

```diff
-             const ds = null === (Xs = zs.i[this.bloxd.vG(...gs)]) || void 0 === Xs ? void 0 : Xs.meta;
-             (null === ds || void 0 === ds ? void 0 : ds.rootId) === as && ds.rot === bs && (Ms.add(Fs), vs.push(gs))
+             const Ds = null === (xs = ps.g[this.bloxd.Av(...Os)]) || void 0 === xs ? void 0 : xs.meta;
+             (null === Ds || void 0 === Ds ? void 0 : Ds.rootId) === os && Ds.rot === Ps && (Cs.add(hs), zs.push(Os))
```

#### 1739. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10969-L10980` → after: `L10867-L10878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10867-L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10867-L10878) · [Before (L10969-L10980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10969-L10980)

```diff
-         const Ps = (0, Ts.S)(ss).join(),
-           as = null !== (qs = this.waitingOnChunk.get(Ps)) && void 0 !== qs ? qs : new Map;
-         as.set(Ms.join(), Ms), this.waitingOnChunk.set(Ps, as)
-       }
-     }
-     var Cd = qs(42130),
-       ed = qs(39251),
-       hd = qs(42025),
-       Nd = qs(1528),
-       ud = qs(2380),
-       Vd = qs(39752),
-       wd = qs(42352);
+         const ks = (0, Ls.Z)(ss).join(),
+           os = null !== (ts = this.waitingOnChunk.get(ks)) && void 0 !== ts ? ts : new Map;
+         os.set(Cs.join(), Cs), this.waitingOnChunk.set(ks, os)
+       }
+     }
+     var ID = ts(42194),
+       YD = ts(39381),
+       dD = ts(42099),
+       eD = ts(1478),
+       ND = ts(2354),
+       mD = ts(39872),
+       jD = ts(42421);
```

#### 1740. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10987` → after: `L10885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10885) · [Before (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10987)

```diff
-             this.client.meshCreator.removeBoardsInChunk(ss, Ms, qs), DM.b.removeInChunk(ss, Ms, qs)
+             this.client.meshCreator.removeBoardsInChunk(ss, Cs, ts), wC.e.removeInChunk(ss, Cs, ts)
```

#### 1741. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10990` → after: `L10888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10888) · [Before (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10990)

```diff
-             (0, hd.hidingMeshesChunkAdded)(this.Wd, ss, Ms, qs), this.client.gameRecorder.onChunkAdded(ss, Ms, qs, Ps), this.noticeboardTextRenderer.chunkAdded(ss, Ms, qs)
+             (0, dD.hidingMeshesChunkAdded)(this.mD, ss, Cs, ts), this.client.gameRecorder.onChunkAdded(ss, Cs, ts, ks), this.noticeboardTextRenderer.chunkAdded(ss, Cs, ts)
```

#### 1742. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10993` → after: `L10891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10891) · [Before (L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10993)

```diff
-             "Board" === this.getMetaInfo(Ps).rootName ? this.client.meshCreator.addBoard(ss, Ms, qs, Ps) : (0, fd.g)(Ps) && this.noticeboardTextRenderer.changed(ss, Ms, qs), 0 === Ps ? DM.b.removeIfUnconfirmed(ss, Ms, qs) : DM.b.removeOnceBlockLanded(ss, Ms, qs)
+             "Board" === this.getMetaInfo(ks).rootName ? this.client.meshCreator.addBoard(ss, Cs, ts, ks) : (0, ZD.j)(ks) && this.noticeboardTextRenderer.changed(ss, Cs, ts), 0 === ks ? wC.e.removeIfUnconfirmed(ss, Cs, ts) : wC.e.removeOnceBlockLanded(ss, Cs, ts)
```

#### 1743. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L10996-L10997` → after: `L10894-L10895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10894-L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10894-L10895) · [Before (L10996-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L10996-L10997)

```diff
-             is.l.ez("EffectUpdate", {
-               Is: ss,
+             Ts.j.vx("EffectUpdate", {
+               Ks: ss,
```

#### 1744. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11006` → after: `L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10904) · [Before (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11006)

```diff
-             rd || (rd = !0, is.l.ez("showBottomMessage", wd.e))
+             sq || (sq = !0, Ts.j.vx("showBottomMessage", jD.d))
```

#### 1745. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11008` → after: `L10906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10906) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11008)

```diff
-         }), this.Wd = ss, this.client = Ms, this.hideNameSeedSub = null, this.noticeboardTextRenderer = new yd(this), this.recentChunkEdits = new Cd.f, this.applyingServerBlocks = !1, this.riddenVehicleEId = null, this.appliedPositionOffset = null, this.hideNameSeedSub = is.l.sub … [truncated]
+         }), this.mD = ss, this.client = Cs, this.hideNameSeedSub = null, this.noticeboardTextRenderer = new JD(this), this.recentChunkEdits = new ID.e, this.applyingServerBlocks = !1, this.riddenVehicleEId = null, this.appliedPositionOffset = null, this.hideNameSeedSub = Ts.j.sub … [truncated]
```

#### 1746. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11015-L11016` → after: `L10913-L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10913-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10913-L10914) · [Before (L11015-L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11015-L11016)

```diff
-           this.hideNameSeedSub && (is.l.unsubscribe(this.hideNameSeedSub), this.hideNameSeedSub = null), ud.c.clear()
-         })), (0, Vd.f)(Od), (0, Os.g)((ss => {
+           this.hideNameSeedSub && (Ts.j.unsubscribe(this.hideNameSeedSub), this.hideNameSeedSub = null), ND.c.clear()
+         })), (0, mD.g)(XD), (0, Hs.i)((ss => {
```

#### 1747. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11018-L11019` → after: `L10916-L10917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10916-L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10916-L10917) · [Before (L11018-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11018-L11019)

```diff
-           const qs = bd.p[ss];
-           return null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.itemTexture) && void 0 !== Ms ? Ms : null === qs || void 0 === qs ? void 0 : qs.textureInfo
+           const ts = pD.n[ss];
+           return null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.itemTexture) && void 0 !== Cs ? Cs : null === ts || void 0 === ts ? void 0 : ts.textureInfo
```

#### 1748. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11023` → after: `L10921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10921) · [Before (L11023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11023)

```diff
-         if ((0, fd.g)(ss)) return !0;
+         if ((0, ZD.j)(ss)) return !0;
```

#### 1749. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11030-L11032` → after: `L10928-L10930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10928-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10928-L10930) · [Before (L11030-L11032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11030-L11032)

```diff
-       setBlockNoMulti(ss, Ms, qs, Ps, as) {
-         const Ys = this.vG(ss, Ms, qs);
-         super.setBlockNoMulti(ss, Ms, qs, Ps, as), ((0, fd.g)(Ys) || (0, fd.g)(Ps)) && this.noticeboardTextRenderer.changed(ss, Ms, qs)
+       setBlockNoMulti(ss, Cs, ts, ks, os) {
+         const Es = this.Av(ss, Cs, ts);
+         super.setBlockNoMulti(ss, Cs, ts, ks, os), ((0, ZD.j)(Es) || (0, ZD.j)(ks)) && this.noticeboardTextRenderer.changed(ss, Cs, ts)
```

#### 1750. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11034-L11035` → after: `L10932-L10933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10932-L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10932-L10933) · [Before (L11034-L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11034-L11035)

```diff
-       setBlockNoMultiImpl(ss, Ms, qs, Ps, as) {
-         this.Oss(ss, Ms, qs) && (this.Wd.NJ(as, ss, Ms, qs), this.client.gameRecorder.onBlockPlaced(ss, Ms, qs, Ps, as), this.applyingServerBlocks || this.recentChunkEdits.noteEdit(ss, Ms, qs))
+       setBlockNoMultiImpl(ss, Cs, ts, ks, os) {
+         this.nss(ss, Cs, ts) && (this.mD.OM(os, ss, Cs, ts), this.client.gameRecorder.onBlockPlaced(ss, Cs, ts, ks, os), this.applyingServerBlocks || this.recentChunkEdits.noteEdit(ss, Cs, ts))
```

#### 1751. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11049` → after: `L10947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10947) · [Before (L11049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11049)

```diff
-         return Vs.k.itemsClient[ss]
+         return ds.g.itemsClient[ss]
```

#### 1752. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11054` → after: `L10952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10952) · [Before (L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11054)

```diff
-       updatePositionAndPhysicsImpl(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
+       updatePositionAndPhysicsImpl(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
```

#### 1753. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11057-L11060` → after: `L10955-L10958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10955-L10958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10955-L10958) · [Before (L11057-L11060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11057-L11060)

```diff
-         const zs = this.Wd.pE.j_(ss);
-         if (zs.Wb = Ys.Wb, zs.fluidDrag = Ys.fluidDrag, zs.fluidDragHoriz = Ys.fluidDragHorizontal, zs.fluidDragVert = Ys.fluidDragVertical, zs.gravityMultiplier = Ys.gravityMultiplier, zs.U_ = Ys.canAutoStep, as && this.Wd.pE.Vas(ss).setPose(Ys.pose, bs), null === (Fs = this.Wd. … [truncated]
-           const ss = this.Wd.pE.Zas(this.Wd.iN);
-           ss ? ss.physicsState = Ms : console.error("No movement component found for player entity")
+         const ps = this.mD.jF.i4(ss);
+         if (ps.YP = Es.YP, ps.fluidDrag = Es.fluidDrag, ps.fluidDragHoriz = Es.fluidDragHorizontal, ps.fluidDragVert = Es.fluidDragVertical, ps.gravityMultiplier = Es.gravityMultiplier, ps.I5 = Es.canAutoStep, os && this.mD.jF.qEs(ss).setPose(Es.pose, Ps), null === (hs = this.mD. … [truncated]
+           const ss = this.mD.jF.Qos(this.mD.RY);
+           ss ? ss.physicsState = Cs : console.error("No movement component found for player entity")
```

#### 1754. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11065` → after: `L10963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10963) · [Before (L11065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11065)

```diff
-           duration: null !== (Xs = Ys.effect.duration) && void 0 !== Xs ? Xs : null,
+           duration: null !== (xs = Es.effect.duration) && void 0 !== xs ? xs : null,
```

#### 1755. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11071` → after: `L10969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10969) · [Before (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11071)

```diff
-           const Ms = (0, Sd.k)(os, null).effect;
+           const Cs = (0, BD.l)(qs, null).effect;
```

#### 1756. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11076-L11078` → after: `L10974-L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10974-L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10974-L10976) · [Before (L11076-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11076-L11078)

```diff
-         const Ps = this.Wd.pE.Zas(this.Wd.iN),
-           as = qs.physicsState;
-         Ps.physicsState.type !== Gd.q.DEFAULT && Ps.physicsState.type !== qs.physicsState.type && this.updatePositionAndPhysics(this.Wd.iN, {
+         const ks = this.mD.jF.Qos(this.mD.RY),
+           os = ts.physicsState;
+         ks.physicsState.type !== nD.q.DEFAULT && ks.physicsState.type !== ts.physicsState.type && this.updatePositionAndPhysics(this.mD.RY, {
```

#### 1757. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11081` → after: `L10979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10979) · [Before (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11081)

```diff
-         }, !0), Ps.physicsState = as
+         }, !0), ks.physicsState = os
```

#### 1758. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11085` → after: `L10983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10983) · [Before (L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11085)

```diff
-         return console.assert(ss === this.Wd.iN, "Should only get targeted block for local player"), null !== (Ms = this.Wd.vas) && void 0 !== Ms ? Ms : this.Wd.camera.oMs()
+         return console.assert(ss === this.mD.RY, "Should only get targeted block for local player"), null !== (Cs = this.mD.Fos) && void 0 !== Cs ? Cs : this.mD.camera.ACs()
```

#### 1759. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11089` → after: `L10987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10987) · [Before (L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11089)

```diff
-         return null !== (Ms = null === (qs = this.Wd.pE.Vas(ss)) || void 0 === qs ? void 0 : qs.meshOffset) && void 0 !== Ms ? Ms : null
+         return null !== (Cs = null === (ts = this.mD.jF.qEs(ss)) || void 0 === ts ? void 0 : ts.meshOffset) && void 0 !== Cs ? Cs : null
```

#### 1760. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11092` → after: `L10990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10990) · [Before (L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11092)

```diff
-         return this.Wd.vG(ss, Ms, qs)
+         return this.mD.Av(ss, Cs, ts)
```

#### 1761. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11095` → after: `L10993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10993) · [Before (L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11095)

```diff
-         return console.assert(ss === this.Wd.iN || ss === this.Wd.oN, "eId in client getClientPredictedOption must be local player"), this.Wd.eZ[Ms]
+         return console.assert(ss === this.mD.RY || ss === this.mD.bY, "eId in client getClientPredictedOption must be local player"), this.mD.mV[Cs]
```

#### 1762. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11098` → after: `L10996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L10996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L10996) · [Before (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11098)

```diff
-         return this.Wd.pE.wG(ss)
+         return this.mD.jF.cV(ss)
```

#### 1763. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11102-L11105` → after: `L11000-L11003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11000-L11003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11000-L11003) · [Before (L11102-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11102-L11105)

```diff
-         var as, Ys;
-         if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) return null !== (as = null === (Ys = (0, Mv.getCaughtUpMeshRotation)(this.Wd, (0, As.e)(ss))) || void 0 === Ys ? void 0 : Ys.renderRotation[1]) && void 0 !== as ? as : 0;
-         const bs = this.Wd.pE.getState((0, As.e)(ss), "meshRotation");
-         return null !== (Ms = null !== (qs = null === (Ps = this.client.getColyseusEntity(ss)) || void 0 === Ps ? void 0 : Ps.yRotation) && void 0 !== qs ? qs : null === bs || void 0 === bs ? void 0 : bs.serverSetRotation[1]) && void 0 !== Ms ? Ms : 0
+         var os, Es;
+         if (arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) return null !== (os = null === (Es = (0, Ez.getCaughtUpMeshRotation)(this.mD, (0, Us.b)(ss))) || void 0 === Es ? void 0 : Es.renderRotation[1]) && void 0 !== os ? os : 0;
+         const Ps = this.mD.jF.getState((0, Us.b)(ss), "meshRotation");
+         return null !== (Cs = null !== (ts = null === (ks = this.client.getColyseusEntity(ss)) || void 0 === ks ? void 0 : ks.yRotation) && void 0 !== ts ? ts : null === Ps || void 0 === Ps ? void 0 : Ps.serverSetRotation[1]) && void 0 !== Cs ? Cs : 0
```

#### 1764. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11109` → after: `L11007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11007) · [Before (L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11109)

```diff
-         return ss !== this.Wd.iN && ss !== this.Wd.oN ? null !== (Ms = null === (qs = this.Wd.pE.Vas(ss)) || void 0 === qs ? void 0 : qs.ridingVehicleEId) && void 0 !== Ms ? Ms : null : this.riddenVehicleEId
+         return ss !== this.mD.RY && ss !== this.mD.bY ? null !== (Cs = null === (ts = this.mD.jF.qEs(ss)) || void 0 === ts ? void 0 : ts.ridingVehicleEId) && void 0 !== Cs ? Cs : null : this.riddenVehicleEId
```

#### 1765. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11112` → after: `L11010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11010) · [Before (L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11112)

```diff
-         return this.riddenVehicleEId === ss ? [this.Wd.iN] : []
+         return this.riddenVehicleEId === ss ? [this.mD.RY] : []
```

#### 1766. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11115` → after: `L11013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11013) · [Before (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11115)

```diff
-         return ss !== this.Wd.iN && ss !== this.Wd.oN ? null : this.appliedPositionOffset
+         return ss !== this.mD.RY && ss !== this.mD.bY ? null : this.appliedPositionOffset
```

#### 1767. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11117` → after: `L11015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11015) · [Before (L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11117)

```diff
-       updatePositionAndPhysics(ss, Ms, qs, Ps, as) {
+       updatePositionAndPhysics(ss, Cs, ts, ks, os) {
```

#### 1768. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11119` → after: `L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11017) · [Before (L11119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11119)

```diff
-         null !== Ys && qs && (0, ms.x)(Ms.type) && (this.setVehicleSettingOverrides(Ys, null), this.riddenVehicleEId = null), qs && (this.appliedPositionOffset = null !== Ps && void 0 !== Ps ? Ps : null), super.updatePositionAndPhysics(ss, Ms, qs, Ps, as)
+         null !== Es && ts && (0, ms.v)(Cs.type) && (this.setVehicleSettingOverrides(Es, null), this.riddenVehicleEId = null), ts && (this.appliedPositionOffset = null !== ks && void 0 !== ks ? ks : null), super.updatePositionAndPhysics(ss, Cs, ts, ks, os)
```

#### 1769. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11125` → after: `L11023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11023) · [Before (L11125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11125)

```diff
-         return console.assert(ss === this.Wd.iN || ss === this.Wd.oN, "eId in client posSatisfiesModifyConstraints must be local player"), this.Wd.ZX.qas(Ms, qs, Ps)
+         return console.assert(ss === this.mD.RY || ss === this.mD.bY, "eId in client posSatisfiesModifyConstraints must be local player"), this.mD.OD.los(Cs, ts, ks)
```

#### 1770. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11128` → after: `L11026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11026) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11128)

```diff
-         const ss = (0, yF.e)().ids();
+         const ss = (0, Ih.g)().ids();
```

#### 1771. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11130` → after: `L11028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11028) · [Before (L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11130)

```diff
-         const Ms = this.Wd.oN;
+         const Cs = this.mD.bY;
```

#### 1772. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11135` → after: `L11033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11033) · [Before (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11135)

```diff
-         return null !== (Ms = super.getRawEntityName(ss)) && void 0 !== Ms ? Ms : (0, yF.e)().getName(ss)
+         return null !== (Cs = super.getRawEntityName(ss)) && void 0 !== Cs ? Cs : (0, Ih.g)().getName(ss)
```

#### 1773. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11139-L11145` → after: `L11037-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11037-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11037-L11043) · [Before (L11139-L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11139-L11145)

```diff
-         const qs = this.Wd.pE.jas(this.Wd.iN),
-           Ps = null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.getItemAtSelectedSlot()) && void 0 !== Ms ? Ms : null,
-           as = null === Ps || void 0 === Ps ? void 0 : Ps.name,
-           Ys = this.Wd.pE.Zas(this.Wd.iN);
-         Ys.gliderSpeedBonus = gs.g.getGlidingSpeedBonus(Ps);
-         const bs = (0, ms.f)(as);
-         if (null !== bs && void 0 !== as) {
+         const ts = this.mD.jF.HEs(this.mD.RY),
+           ks = null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.getItemAtSelectedSlot()) && void 0 !== Cs ? Cs : null,
+           os = null === ks || void 0 === ks ? void 0 : ks.name,
+           Es = this.mD.jF.Qos(this.mD.RY);
+         Es.gliderSpeedBonus = Os.f.getGlidingSpeedBonus(ks);
+         const Ps = (0, ms.h)(os);
+         if (null !== Ps && void 0 !== os) {
```

#### 1774. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11148` → after: `L11046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11046) · [Before (L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11148)

```diff
-           Ys.physicsState.type !== Gd.q.DEFAULT && Ys.physicsState.type !== bs.physicsState.type && this.updatePositionAndPhysics(this.Wd.iN, {
+           Es.physicsState.type !== nD.q.DEFAULT && Es.physicsState.type !== Ps.physicsState.type && this.updatePositionAndPhysics(this.mD.RY, {
```

#### 1775. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11152` → after: `L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11050) · [Before (L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11152)

```diff
-         } else(0, ms.k)(Ys.physicsState.type) && this.updatePositionAndPhysics(this.Wd.iN, {
+         } else(0, ms.k)(Es.physicsState.type) && this.updatePositionAndPhysics(this.mD.RY, {
```

#### 1776. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11163-L11164` → after: `L11061-L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11061-L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11061-L11062) · [Before (L11163-L11164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11163-L11164)

```diff
-         const as = null !== (qs = (0, yF.g)(ss, "hideNameSeed")) && void 0 !== qs ? qs : null;
-         void 0 === Ps || Ps === Ms && null !== as || ud.c.delete(Ps), null !== as && ud.c.set(Ms, as)
+         const os = null !== (ts = (0, Ih.h)(ss, "hideNameSeed")) && void 0 !== ts ? ts : null;
+         void 0 === ks || ks === Cs && null !== os || ND.c.delete(ks), null !== os && ND.c.set(Cs, os)
```

#### 1777. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11171-L11172` → after: `L11069-L11070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11069-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11069-L11070) · [Before (L11171-L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11171-L11172)

```diff
-         const as = null !== (Ms = (0, yF.g)(ss, "hideNameSeed")) && void 0 !== Ms ? Ms : null;
-         return (0, Nd.e)(Ps, qs, as)
+         const os = null !== (Cs = (0, Ih.h)(ss, "hideNameSeed")) && void 0 !== Cs ? Cs : null;
+         return (0, eD.d)(ks, ts, os)
```

#### 1778. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11176` → after: `L11074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11074) · [Before (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11176)

```diff
-         const Ps = null !== (qs = this.getRawEntityName(ss)) && void 0 !== qs ? qs : this.getRawEntityName((0, As.e)(ss));
+         const ks = null !== (ts = this.getRawEntityName(ss)) && void 0 !== ts ? ts : this.getRawEntityName((0, Us.b)(ss));
```

#### 1779. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11184` → after: `L11082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11082) · [Before (L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11184)

```diff
-         void 0 === Ms || (0, yF.e)().has(ss) || ud.c.delete(Ms), super.removeEntityName(ss)
+         void 0 === Cs || (0, Ih.g)().has(ss) || ND.c.delete(Cs), super.removeEntityName(ss)
```

#### 1780. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11186-L11187` → after: `L11084-L11085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11084-L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11084-L11085) · [Before (L11186-L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11186-L11187)

```diff
-       bMs(ss) {
-         return ss === this.Wd.iN ? (0, ns.g)(ss) : this.client.getEntityScale(ss)
+       qCs(ss) {
+         return ss === this.mD.RY ? (0, Bs.c)(ss) : this.client.getEntityScale(ss)
```

#### 1781. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11191` → after: `L11089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11089) · [Before (L11191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11191)

```diff
-         return null !== (Ms = (0, yF.g)(ss, "ranks")) && void 0 !== Ms ? Ms : []
+         return null !== (Cs = (0, Ih.h)(ss, "ranks")) && void 0 !== Cs ? Cs : []
```

#### 1782. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11193-L11194` → after: `L11091-L11092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11091-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11091-L11092) · [Before (L11193-L11194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11193-L11194)

```diff
-       swapDoorTypeOpenClosed(ss, Ms, qs, Ps, as) {
-         const Ys = super.parseSwapDoorTypeOpenClosedArgs(ss, Ms, qs, Ps, as),
+       swapDoorTypeOpenClosed(ss, Cs, ts, ks, os) {
+         const Es = super.parseSwapDoorTypeOpenClosedArgs(ss, Cs, ts, ks, os),
```

#### 1783. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11200` → after: `L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11098) · [Before (L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11200)

```diff
-         this.NJ(gs[0], gs[1], gs[2], vs);
+         this.OM(Os[0], Os[1], Os[2], zs);
```

#### 1784. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11202` → after: `L11100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11100) · [Before (L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11202)

```diff
-           zs = (0, ed.g)(Fs);
+           ps = (0, YD.f)(hs);
```

#### 1785. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11204` → after: `L11102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11102) · [Before (L11204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11204)

```diff
-         return (0, As.e)(ss) !== this.Wd.iN && (Xs = [Ms + .5, qs + 1, Ps + .5]), Kv.d.play(zs, 1, Xs), {
+         return (0, Us.b)(ss) !== this.mD.RY && (xs = [Cs + .5, ts + 1, ks + .5]), Rz.e.play(ps, 1, xs), {
```

#### 1786. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11212-L11213` → after: `L11110-L11111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11110-L11111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11110-L11111) · [Before (L11212-L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11212-L11213)

```diff
-       Oss(ss, Ms, qs) {
-         return this.Wd.ZX.Oss(ss, Ms, qs)
+       nss(ss, Cs, ts) {
+         return this.mD.OD.nss(ss, Cs, ts)
```

#### 1787. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11217-L11220` → after: `L11115-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11115-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11115-L11118) · [Before (L11217-L11220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11217-L11220)

```diff
-           GM: Ps,
-           N_: as
-         } = this.Wd.ZX;
-         this.updateWalkThroughRectContext(ss, Ms, qs, Ps, as)
+           uC: ks,
+           K4: os
+         } = this.mD.OD;
+         this.updateWalkThroughRectContext(ss, Cs, ts, ks, os)
```

#### 1788. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11223-L11224` → after: `L11121-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11121-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11121-L11122) · [Before (L11223-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11223-L11224)

```diff
-         const qs = this.Wd.pE.Zas(this.Wd.iN);
-         (0, ms.i)(qs.physicsState.type) && this.updatePositionAndPhysics(this.Wd.iN, {
+         const ts = this.mD.jF.Qos(this.mD.RY);
+         (0, ms.j)(ts.physicsState.type) && this.updatePositionAndPhysics(this.mD.RY, {
```

#### 1789. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11230` → after: `L11128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11128) · [Before (L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11230)

```diff
-         return console.assert(ss === this.Wd.iN || ss === this.Wd.oN, "eId in client getClientPredictedBlock must be local player"), this.Wd.vG(Ms, qs, Ps)
+         return console.assert(ss === this.mD.RY || ss === this.mD.bY, "eId in client getClientPredictedBlock must be local player"), this.mD.Av(Cs, ts, ks)
```

#### 1790. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11232-L11233` → after: `L11130-L11131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11130-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11130-L11131) · [Before (L11232-L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11232-L11233)

```diff
-       getBlockCollisionForPlayer(ss, Ms, qs, Ps, as) {
-         return this.getBlockCollisionForWalkThroughContext(Ms, qs, Ps, null !== as && void 0 !== as ? as : null, this.Wd.ZX.y_, this.Wd.ZX.GM, this.Wd.ZX.N_)
+       getBlockCollisionForPlayer(ss, Cs, ts, ks, os) {
+         return this.getBlockCollisionForWalkThroughContext(Cs, ts, ks, null !== os && void 0 !== os ? os : null, this.mD.OD.f4, this.mD.OD.uC, this.mD.OD.K4)
```

#### 1791. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11235-L11236` → after: `L11133-L11134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11133-L11134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11133-L11134) · [Before (L11235-L11236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11235-L11236)

```diff
-       onBlockRemoved(ss, Ms, qs, Ps, as, Ys) {
-         "Board" === this.getMetaInfo(Ps).rootName && this.Oss(ss, Ms, qs) && this.client.meshCreator.removeBoard(ss, Ms, qs)
+       onBlockRemoved(ss, Cs, ts, ks, os, Es) {
+         "Board" === this.getMetaInfo(ks).rootName && this.nss(ss, Cs, ts) && this.client.meshCreator.removeBoard(ss, Cs, ts)
```

#### 1792. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11238-L11239` → after: `L11136-L11137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11136-L11137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11136-L11137) · [Before (L11238-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11238-L11239)

```diff
-       onBlockDataSet(ss, Ms, qs, Ps, as) {
-         this.client.gameRecorder.onBlockDataSet(ss, Ms, qs, Ps, as)
+       onBlockDataSet(ss, Cs, ts, ks, os) {
+         this.client.gameRecorder.onBlockDataSet(ss, Cs, ts, ks, os)
```

#### 1793. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11243-L11244` → after: `L11141-L11142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11141-L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11141-L11142) · [Before (L11243-L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11243-L11244)

```diff
-         const qs = this.Wd.pE.XYs(ss);
-         return null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.lifeformType) && void 0 !== Ms ? Ms : null
+         const ts = this.mD.jF.aEs(ss);
+         return null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.lifeformType) && void 0 !== Cs ? Cs : null
```

#### 1794. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11247` → after: `L11145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11145) · [Before (L11247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11247)

```diff
-         return this.Wd.pE.JYs(ss).isAlive
+         return this.mD.jF.KEs(ss).isAlive
```

#### 1795. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11254` → after: `L11152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11152) · [Before (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11254)

```diff
-         return is.l.ez("middleScreenBarInitiate", {
+         return Ts.j.vx("middleScreenBarInitiate", {
```

#### 1796. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11256` → after: `L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11154) · [Before (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11256)

```diff
-           PY: !0,
+           lE: !0,
```

#### 1797. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11261` → after: `L11159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11159) · [Before (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11261)

```diff
-         const Ps = this.Wd.pE.getState(this.Wd.iN, "cameraShake");
+         const ks = this.mD.jF.getState(this.mD.RY, "cameraShake");
```

#### 1798. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11265` → after: `L11163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11163) · [Before (L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11265)

```diff
-         (0, Is.u)(this.Wd, ss, Ms)
+         (0, bs.r)(this.mD, ss, Cs)
```

#### 1799. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11268` → after: `L11166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11166) · [Before (L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11268)

```diff
-         (0, Is.v)(this.Wd, ss, Ms)
+         (0, bs.s)(this.mD, ss, Cs)
```

#### 1800. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11271-L11277` → after: `L11169-L11175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11169-L11175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11169-L11175) · [Before (L11271-L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11271-L11277)

```diff
-     var so = qs(2114),
-       Mo = qs(1492),
-       qo = qs(1578),
-       Po = qs(39448),
-       ao = qs(785),
-       Yo = qs(39956),
-       bo = qs(1171);
+     var kq = ts(2083),
+       oq = ts(1444),
+       Eq = ts(1544),
+       Pq = ts(39560),
+       Oq = ts(720),
+       zq = ts(40058),
+       hq = ts(1150);
```

#### 1801. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11280` → after: `L11178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11178) · [Before (L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11280)

```diff
-       ss = (0, As.e)(String(ss));
+       ss = (0, Us.b)(String(ss));
```

#### 1802. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11290` → after: `L11188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11188) · [Before (L11290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11290)

```diff
-       return Ms === ss.iN || Ms === ss.camera.Kss
+       return Cs === ss.RY || Cs === ss.camera.Zss
```

#### 1803. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11296` → after: `L11194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11194) · [Before (L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11296)

```diff
-         return null !== (Ms = dF.n[ss]) && void 0 !== Ms ? Ms : null
+         return null !== (Cs = Th.q[ss]) && void 0 !== Cs ? Cs : null
```

#### 1804. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11301-L11302` → after: `L11199-L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11199-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11199-L11200) · [Before (L11301-L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11301-L11302)

```diff
-       var as;
-       "aiState" in Ps && ss.updateEntityField(Ms, "aiState", null === (as = qs.aiState) || void 0 === as ? -1 : dF.n.indexOf(as))
+       var os;
+       "aiState" in ks && ss.updateEntityField(Cs, "aiState", null === (os = ts.aiState) || void 0 === os ? -1 : Th.q.indexOf(os))
```

#### 1805. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11313-L11316` → after: `L11211-L11214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11211-L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11211-L11214) · [Before (L11313-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11313-L11316)

```diff
-               Aa: Ms,
-               fa: qs,
-               Ra: Ps,
-               ya: as
+               OE: Cs,
+               zE: ts,
+               hE: ks,
+               pE: os
```

#### 1806. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11318` → after: `L11216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11216) · [Before (L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11318)

```diff
-             return [Ms, qs, null !== Ps && void 0 !== Ps ? Ps : null, null !== as && void 0 !== as ? as : null]
+             return [Cs, ts, null !== ks && void 0 !== ks ? ks : null, null !== os && void 0 !== os ? os : null]
```

#### 1807. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11326` → after: `L11224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11224) · [Before (L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11326)

```diff
-       const as = function(ss, Ms) {
+       const os = function(ss, Cs) {
```

#### 1808. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11331-L11333` → after: `L11229-L11231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11229-L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11229-L11231) · [Before (L11331-L11333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11331-L11333)

```diff
-         const as = Object.create(null);
-         for (const Ys of Ps) as[Ys] = qs[Ys];
-         return JSON.stringify(as)
+         const os = Object.create(null);
+         for (const Es of ks) os[Es] = ts[Es];
+         return JSON.stringify(os)
```

#### 1809. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11335` → after: `L11233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11233) · [Before (L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11335)

```diff
-       return null !== as && (qs.meshParticleSystems = as), qs
+       return null !== os && (ts.meshParticleSystems = os), ts
```

#### 1810. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11347` → after: `L11245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11245) · [Before (L11347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11347)

```diff
-       return JSON.stringify(null !== ss && void 0 !== ss ? ss : null) === JSON.stringify(null !== Ms && void 0 !== Ms ? Ms : null)
+       return JSON.stringify(null !== ss && void 0 !== ss ? ss : null) === JSON.stringify(null !== Cs && void 0 !== Cs ? Cs : null)
```

#### 1811. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11352-L11353` → after: `L11250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11250) · [Before (L11352-L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11352-L11353)

```diff
-         for (const as of
-           function(ss, Ms, qs) {
+         for (const os of function(ss, Cs, ts) {
```

#### 1812. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11355-L11356` → after: `L11252-L11253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11252-L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11252-L11253) · [Before (L11355-L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11355-L11356)

```diff
-               as = (Array.isArray(Ps) ? Ps : []).filter((ss => Array.isArray(ss) && "string" === typeof ss[0] && "string" === typeof ss[1])),
-               Ys = new Set(as.map((ss => {
+               os = (Array.isArray(ks) ? ks : []).filter((ss => Array.isArray(ss) && "string" === typeof ss[0] && "string" === typeof ss[1])),
+               Es = new Set(os.map((ss => {
```

#### 1813. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11360` → after: `L11257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11257) · [Before (L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11360)

```diff
-               bs = new Map(Ms.map((ss => [ss.Aa, ss]))),
+               Ps = new Map(Cs.map((ss => [ss.OE, ss]))),
```

#### 1814. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11363` → after: `L11260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11260) · [Before (L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11363)

```diff
-                 Aa: vs
+                 OE: zs
```

#### 1815. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11366-L11370` → after: `L11263-L11267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11263-L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11263-L11267) · [Before (L11366-L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11366-L11370)

```diff
-               la: ss,
-               Aa: vs,
-               fa: null,
-               Ra: [0, 0, 0],
-               ya: [0, 0, 0]
+               PE: ss,
+               OE: zs,
+               zE: null,
+               hE: [0, 0, 0],
+               pE: [0, 0, 0]
```

#### 1816. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11372` → after: `L11269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11269) · [Before (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11372)

```diff
-             for (const [vs, Fs, zs, Xs] of as) {
+             for (const [zs, hs, ps, xs] of os) {
```

#### 1817. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11374-L11379` → after: `L11271-L11276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11271-L11276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11271-L11276) · [Before (L11374-L11379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11374-L11379)

```diff
-               Ms && Ms.fa === Fs && Jo(Ms.Ra, zs) && Jo(Ms.ya, Xs) || gs.push({
-                 la: ss,
-                 Aa: vs,
-                 fa: Fs,
-                 Ra: null !== zs && void 0 !== zs ? zs : [0, 0, 0],
-                 ya: null !== Xs && void 0 !== Xs ? Xs : [0, 0, 0]
+               Cs && Cs.zE === hs && wq(Cs.hE, ps) && wq(Cs.pE, xs) || Os.push({
+                 PE: ss,
+                 OE: zs,
+                 zE: hs,
+                 hE: null !== ps && void 0 !== ps ? ps : [0, 0, 0],
+                 pE: null !== xs && void 0 !== xs ? xs : [0, 0, 0]
```

#### 1818. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11383` → after: `L11280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11280) · [Before (L11383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11383)

```diff
-           }(ss, Ps.heldAttachments(), Ms.meshAttachments)) Ps.attach(as);
+           }(ss, ks.heldAttachments(), Cs.meshAttachments)) ks.attach(os);
```

#### 1819. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11385` → after: `L11282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11282) · [Before (L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11385)

```diff
-         for (const [as, Ys] of
+         for (const [os, Es] of
```

#### 1820. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11392` → after: `L11289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11289) · [Before (L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11392)

```diff
-           }(Ms.meshParticleSystems)) Ps.mergeParticleSystem(as, Ys)
+           }(Cs.meshParticleSystems)) ks.mergeParticleSystem(os, Es)
```

#### 1821. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11415` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11312) · [Before (L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11415)

```diff
-       for (const [Ps, as] of Object.entries((0, ns.k)(ss))) {
+       for (const [ks, os] of Object.entries((0, Bs.e)(ss))) {
```

#### 1822. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11417-L11419` → after: `L11314-L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11314-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11314-L11316) · [Before (L11417-L11419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11417-L11419)

```diff
-         if (null !== as.itemName) Ms[Ps] = {
-           itemName: as.itemName,
-           enchantmentTier: null !== (qs = as.enchantmentTier) && void 0 !== qs ? qs : ""
+         if (null !== os.itemName) Cs[ks] = {
+           itemName: os.itemName,
+           enchantmentTier: null !== (ts = os.enchantmentTier) && void 0 !== ts ? ts : ""
```

#### 1823. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11428` → after: `L11325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11325) · [Before (L11428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11428)

```diff
-       for (const qs of Yo.y) qs in ss && (Ms[qs] = ss[qs]);
+       for (const ts of zq.x) ts in ss && (Cs[ts] = ss[ts]);
```

#### 1824. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11433` → after: `L11330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11330) · [Before (L11433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11433)

```diff
-       return ss ? "string" !== typeof ss.NY ? ss : {
+       return ss ? "string" !== typeof ss.TP ? ss : {
```

#### 1825. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11435` → after: `L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11332) · [Before (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11435)

```diff
-         NY: go(ss.NY)
+         TP: pq(ss.TP)
```

#### 1826. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11448` → after: `L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11345) · [Before (L11448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11448)

```diff
-       var Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs, ds, os, Bs, Os, is, Ds, ts, Gs, Zs;
+       var Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As;
```

#### 1827. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11460-L11467` → after: `L11357-L11364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11357-L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11357-L11364) · [Before (L11460-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11460-L11467)

```diff
-         speed: null !== (Ms = null !== (qs = null === Us || void 0 === Us ? void 0 : Us.speed) && void 0 !== qs ? qs : null === Qs || void 0 === Qs ? void 0 : Qs.speed) && void 0 !== Ms ? Ms : 0,
-         jumping: null !== (Ps = null !== (as = null === Us || void 0 === Us ? void 0 : Us.jumping) && void 0 !== as ? as : null === Qs || void 0 === Qs ? void 0 : Qs.jumping) && void 0 !== Ps && Ps,
-         crouching: null !== (Ys = null !== (bs = null === Us || void 0 === Us ? void 0 : Us.crouching) && void 0 !== bs ? bs : null === Qs || void 0 === Qs ? void 0 : Qs.crouching) && void 0 !== Ys && Ys,
-         cameraPitch: null !== (gs = null !== (vs = null === Us || void 0 === Us ? void 0 : Us.cameraPitch) && void 0 !== vs ? vs : null === Qs || void 0 === Qs ? void 0 : Qs.cameraPitch) && void 0 !== gs ? gs : 0,
-         armSwinging: null !== (Fs = null !== (zs = null === Us || void 0 === Us ? void 0 : Us.armSwinging) && void 0 !== zs ? zs : null === Qs || void 0 === Qs ? void 0 : Qs.armSwinging) && void 0 !== Fs && Fs,
-         heldItemName: null !== (Xs = null !== (ds = null === Ws || void 0 === Ws ? void 0 : Ws.heldItemName) && void 0 !== ds ? ds : null === Qs || void 0 === Qs ? void 0 : Qs.heldItemName) && void 0 !== Xs ? Xs : null,
-         heldItemEnchantmentTier: null !== (os = null !== (Bs = null === Ws || void 0 === Ws ? void 0 : Ws.heldItemEnchantmentTier) && void 0 !== Bs ? Bs : null === Qs || void 0 === Qs ? void 0 : Qs.heldItemEnchantmentTier) && void 0 !== os ? os : null,
-         pose: null !== (Os = null !== (is = null === Us || void 0 === Us ? void 0 : Us.pose) && void 0 !== is ? is : null === Qs || void 0 === Qs ? void 0 : Qs.pose) && void 0 !== Os ? Os : "standing",
+         speed: null !== (Cs = null !== (ts = null === Ss || void 0 === Ss ? void 0 : Ss.speed) && void 0 !== ts ? ts : null === us || void 0 === us ? void 0 : us.speed) && void 0 !== Cs ? Cs : 0,
+         jumping: null !== (ks = null !== (os = null === Ss || void 0 === Ss ? void 0 : Ss.jumping) && void 0 !== os ? os : null === us || void 0 === us ? void 0 : us.jumping) && void 0 !== ks && ks,
+         crouching: null !== (Es = null !== (Ps = null === Ss || void 0 === Ss ? void 0 : Ss.crouching) && void 0 !== Ps ? Ps : null === us || void 0 === us ? void 0 : us.crouching) && void 0 !== Es && Es,
+         cameraPitch: null !== (Os = null !== (zs = null === Ss || void 0 === Ss ? void 0 : Ss.cameraPitch) && void 0 !== zs ? zs : null === us || void 0 === us ? void 0 : us.cameraPitch) && void 0 !== Os ? Os : 0,
+         armSwinging: null !== (hs = null !== (ps = null === Ss || void 0 === Ss ? void 0 : Ss.armSwinging) && void 0 !== ps ? ps : null === us || void 0 === us ? void 0 : us.armSwinging) && void 0 !== hs && hs,
+         heldItemName: null !== (xs = null !== (Ds = null === ns || void 0 === ns ? void 0 : ns.heldItemName) && void 0 !== Ds ? Ds : null === us || void 0 === us ? void 0 : us.heldItemName) && void 0 !== xs ? xs : null,
+         heldItemEnchantmentTier: null !== (qs = null !== (fs = null === ns || void 0 === ns ? void 0 : ns.heldItemEnchantmentTier) && void 0 !== fs ? fs : null === us || void 0 === us ? void 0 : us.heldItemEnchantmentTier) && void 0 !== qs ? qs : null,
+         pose: null !== (Hs = null !== (Ts = null === Ss || void 0 === Ss ? void 0 : Ss.pose) && void 0 !== Ts ? Ts : null === us || void 0 === us ? void 0 : us.pose) && void 0 !== Hs ? Hs : "standing",
```

#### 1828. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11469` → after: `L11366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11366) · [Before (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11469)

```diff
-         ridingVehicleEId: null !== (Ds = null !== (ts = null === Us || void 0 === Us ? void 0 : Us.ridingVehicleEId) && void 0 !== ts ? ts : null === Qs || void 0 === Qs ? void 0 : Qs.ridingVehicleEId) && void 0 !== Ds ? Ds : null,
+         ridingVehicleEId: null !== (Ms = null !== (ws = null === Ss || void 0 === Ss ? void 0 : Ss.ridingVehicleEId) && void 0 !== ws ? ws : null === us || void 0 === us ? void 0 : us.ridingVehicleEId) && void 0 !== Ms ? Ms : null,
```

#### 1829. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11473` → after: `L11370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11370) · [Before (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11473)

```diff
-         baseRenderHeading: null !== (Gs = null !== (Zs = null === Us || void 0 === Us ? void 0 : Us.baseRenderHeading) && void 0 !== Zs ? Zs : null === Qs || void 0 === Qs ? void 0 : Qs.baseRenderHeading) && void 0 !== Gs ? Gs : 0,
+         baseRenderHeading: null !== (Xs = null !== (As = null === Ss || void 0 === Ss ? void 0 : Ss.baseRenderHeading) && void 0 !== As ? As : null === us || void 0 === us ? void 0 : us.baseRenderHeading) && void 0 !== Xs ? Xs : 0,
```

#### 1830. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11475` → after: `L11372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11372) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11475)

```diff
-         hJ: ss.hJ,
+         PM: ss.PM,
```

#### 1831. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11482` → after: `L11379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11379) · [Before (L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11482)

```diff
-       if (!qs) throw new Error(`Colyseus entity not found for entity ${Ms}`);
+       if (!ts) throw new Error(`Colyseus entity not found for entity ${Cs}`);
```

#### 1832. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11488-L11494` → after: `L11385-L11391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11385-L11391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11385-L11391) · [Before (L11488-L11494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11488-L11494)

```diff
-       return Ps = qs.toString() === Ms.iN.toString() ? function(ss, Ms) {
-           var qs, Ps, as, Ys, bs;
-           const gs = ss.pE.Vas(Ms),
-             vs = ss.pE.iYs(Ms),
-             Fs = ss.pE.nYs(Ms),
-             zs = ss.pE.getState(Ms, "movement"),
-             Xs = (0, Sd.r)(ss.bloxd.getResolvedPhysicsSettings(Ms, zs.physicsState), zs.steeringHeading, AF.c.getPlayerFacingHeading(ss));
+       return ks = ts.toString() === Cs.RY.toString() ? function(ss, Cs) {
+           var ts, ks, os, Es, Ps;
+           const Os = ss.jF.qEs(Cs),
+             zs = ss.jF.REs(Cs),
+             hs = ss.jF.eEs(Cs),
+             ps = ss.jF.getState(Cs, "movement"),
+             xs = (0, BD.r)(ss.bloxd.getResolvedPhysicsSettings(Cs, ps.physicsState), ps.steeringHeading, Zh.e.getPlayerFacingHeading(ss));
```

#### 1833. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11497-L11498` → after: `L11394-L11395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11394-L11395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11394-L11395) · [Before (L11497-L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11497-L11498)

```diff
-             name: null !== (qs = ss.bloxd.getRawEntityName(Ms)) && void 0 !== qs ? qs : "",
-             position: Do(ss.pE.wG(Ms)),
+             name: null !== (ts = ss.bloxd.getRawEntityName(Cs)) && void 0 !== ts ? ts : "",
+             position: Aq(ss.jF.cV(Cs)),
```

#### 1834. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11500-L11501` → after: `L11397-L11398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11397-L11398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11397-L11398) · [Before (L11500-L11501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11500-L11501)

```diff
-             scale: (0, ns.g)(Ms),
-             followingEId: null !== (Ps = null !== (as = null === Fs || void 0 === Fs ? void 0 : Fs.cB) && void 0 !== as ? as : null === gs || void 0 === gs ? void 0 : gs.followingEId) && void 0 !== Ps ? Ps : null,
+             scale: (0, Bs.c)(Cs),
+             followingEId: null !== (ks = null !== (os = null === hs || void 0 === hs ? void 0 : hs.Zf) && void 0 !== os ? os : null === Os || void 0 === Os ? void 0 : Os.followingEId) && void 0 !== ks ? ks : null,
```

#### 1835. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11503` → after: `L11400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11400) · [Before (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11503)

```diff
-             shouldMatchFollowingEntityRotation: null === (Ys = null === Fs || void 0 === Fs ? void 0 : Fs.IYs) || void 0 === Ys || Ys,
+             shouldMatchFollowingEntityRotation: null === (Es = null === hs || void 0 === hs ? void 0 : hs.NEs) || void 0 === Es || Es,
```

#### 1836. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11505-L11506` → after: `L11402-L11403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11402-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11402-L11403) · [Before (L11505-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11505-L11506)

```diff
-             hJ: Uo(null === (bs = ss.hJ[ss.iN]) || void 0 === bs ? void 0 : bs[Ms]),
-             playerCustomisations: Iv.e[Ms],
+             PM: vq(null === (Ps = ss.PM[ss.RY]) || void 0 === Ps ? void 0 : Ps[Cs]),
+             playerCustomisations: gz.b[Cs],
```

#### 1837. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11511-L11512` → after: `L11408-L11409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11408-L11409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11408-L11409) · [Before (L11511-L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11511-L11512)

```diff
-           const qs = ss.pE.nYs(Ms);
-           return (null === qs || void 0 === qs ? void 0 : qs.cB) === ss.iN
+           const ts = ss.jF.eEs(Cs);
+           return (null === ts || void 0 === ts ? void 0 : ts.Zf) === ss.RY
```

#### 1838. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11514` → after: `L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11411) · [Before (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11514)

```diff
-           var Ps, as, Ys, bs, gs, vs, Fs;
+           var ks, os, Es, Ps, Os, zs, hs;
```

#### 1839. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11516-L11518` → after: `L11413-L11415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11413-L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11413-L11415) · [Before (L11516-L11518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11516-L11518)

```diff
-             Xs = Ms.pE.Vas(qs),
-             ds = Ms.pE.iYs(qs),
-             os = Ms.pE.nYs(qs),
+             xs = Cs.jF.qEs(ts),
+             Ds = Cs.jF.REs(ts),
+             qs = Cs.jF.eEs(ts),
```

#### 1840. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11521` → after: `L11418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11418) · [Before (L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11521)

```diff
-           if (null !== os && void 0 !== os && os.IYs) {
+           if (null !== qs && void 0 !== qs && qs.NEs) {
```

#### 1841. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11523-L11525` → after: `L11420-L11422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11420-L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11420-L11422) · [Before (L11523-L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11523-L11525)

```diff
-             const ss = Ms.pE.Zas(Ms.iN),
-               qs = (0, Sd.r)(Ms.bloxd.getResolvedPhysicsSettings(Ms.iN, ss.physicsState), ss.steeringHeading, AF.c.getPlayerFacingHeading(Ms));
-             Os = [null !== (is = null !== (Ds = null === Bs || void 0 === Bs || null === (ts = Bs.serverSetRotation) || void 0 === ts ? void 0 : ts[0]) && void 0 !== Ds ? Ds : zs.xRotation) && void 0 !== is ? is : 0, qs, null !== (Gs = null !== (Zs = null === Bs || void 0 === Bs  … [truncated]
+             const ss = Cs.jF.Qos(Cs.RY),
+               ts = (0, BD.r)(Cs.bloxd.getResolvedPhysicsSettings(Cs.RY, ss.physicsState), ss.steeringHeading, Zh.e.getPlayerFacingHeading(Cs));
+             Hs = [null !== (Ts = null !== (Ms = null === fs || void 0 === fs || null === (ws = fs.serverSetRotation) || void 0 === ws ? void 0 : ws[0]) && void 0 !== Ms ? Ms : ps.xRotation) && void 0 !== Ts ? Ts : 0, ts, null !== (Xs = null !== (As = null === fs || void 0 === fs  … [truncated]
```

#### 1842. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11529` → after: `L11426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11426) · [Before (L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11529)

```diff
-             Os = [0, null !== (Qs = null !== (Ws = Xs.heading) && void 0 !== Ws ? Ws : zs.yRotation) && void 0 !== Qs ? Qs : 0, 0]
+             Hs = [0, null !== (us = null !== (ns = xs.heading) && void 0 !== ns ? ns : ps.yRotation) && void 0 !== us ? us : 0, 0]
```

#### 1843. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11532-L11534` → after: `L11429-L11431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11429-L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11429-L11431) · [Before (L11532-L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11532-L11534)

```diff
-             type: null !== (Ps = null !== (as = zs.type) && void 0 !== as ? as : ss.getEntityType(qs)) && void 0 !== Ps ? Ps : "Player",
-             name: null !== (Ys = null !== (bs = zs.name) && void 0 !== bs ? bs : Ms.bloxd.getRawEntityName(qs)) && void 0 !== Ys ? Ys : "",
-             position: Do(Ms.pE.wG(qs)),
+             type: null !== (ks = null !== (os = ps.type) && void 0 !== os ? os : ss.getEntityType(ts)) && void 0 !== ks ? ks : "Player",
+             name: null !== (Es = null !== (Ps = ps.name) && void 0 !== Ps ? Ps : Cs.bloxd.getRawEntityName(ts)) && void 0 !== Es ? Es : "",
+             position: Aq(Cs.jF.cV(ts)),
```

#### 1844. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11536-L11537` → after: `L11433-L11434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11433-L11434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11433-L11434) · [Before (L11536-L11537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11536-L11537)

```diff
-             scale: (0, ns.g)(qs),
-             followingEId: null !== (gs = null === os || void 0 === os ? void 0 : os.cB) && void 0 !== gs ? gs : null,
+             scale: (0, Bs.c)(ts),
+             followingEId: null !== (Os = null === qs || void 0 === qs ? void 0 : qs.Zf) && void 0 !== Os ? Os : null,
```

#### 1845. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11539` → after: `L11436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11436) · [Before (L11539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11539)

```diff
-             shouldMatchFollowingEntityRotation: null === (vs = null === os || void 0 === os ? void 0 : os.IYs) || void 0 === vs || vs,
+             shouldMatchFollowingEntityRotation: null === (zs = null === qs || void 0 === qs ? void 0 : qs.NEs) || void 0 === zs || zs,
```

#### 1846. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11541-L11542` → after: `L11438-L11439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11438-L11439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11438-L11439) · [Before (L11541-L11542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11541-L11542)

```diff
-             hJ: Uo(null === (Fs = Ms.hJ[Ms.iN]) || void 0 === Fs ? void 0 : Fs[qs]),
-             playerCustomisations: Iv.e[qs],
+             PM: vq(null === (hs = Cs.PM[Cs.RY]) || void 0 === hs ? void 0 : hs[ts]),
+             playerCustomisations: gz.b[ts],
```

#### 1847. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11549` → after: `L11446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11446) · [Before (L11549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11549)

```diff
-           var Ps, as, Ys, bs, gs, vs, Fs;
+           var ks, os, Es, Ps, Os, zs, hs;
```

#### 1848. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11552-L11553` → after: `L11449-L11450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11449-L11450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11449-L11450) · [Before (L11552-L11553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11552-L11553)

```diff
-               type: null !== (Ps = null !== (as = zs.type) && void 0 !== as ? as : ss.getEntityType(qs)) && void 0 !== Ps ? Ps : "Player",
-               name: null !== (Ys = zs.name) && void 0 !== Ys ? Ys : "",
+               type: null !== (ks = null !== (os = ps.type) && void 0 !== os ? os : ss.getEntityType(ts)) && void 0 !== ks ? ks : "Player",
+               name: null !== (Es = ps.name) && void 0 !== Es ? Es : "",
```

#### 1849. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11556-L11557` → after: `L11453-L11454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11453-L11454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11453-L11454) · [Before (L11556-L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11556-L11557)

```diff
-               scale: null !== (bs = zs.scale) && void 0 !== bs ? bs : 1,
-               followingEId: null !== (gs = zs.followingEId) && void 0 !== gs ? gs : null,
+               scale: null !== (Ps = ps.scale) && void 0 !== Ps ? Ps : 1,
+               followingEId: null !== (Os = ps.followingEId) && void 0 !== Os ? Os : null,
```

#### 1850. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11561-L11562` → after: `L11458-L11459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11458-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11458-L11459) · [Before (L11561-L11562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11561-L11562)

```diff
-               hJ: Uo(null === (Fs = Ms.hJ[Ms.iN]) || void 0 === Fs ? void 0 : Fs[qs]),
-               playerCustomisations: Iv.e[qs],
+               PM: vq(null === (hs = Cs.PM[Cs.RY]) || void 0 === hs ? void 0 : hs[ts]),
+               playerCustomisations: gz.b[ts],
```

#### 1851. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11569-L11570` → after: `L11466-L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11466-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11466-L11467) · [Before (L11569-L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11569-L11570)

```diff
-           let as = oo.get(Ms);
-           as || (as = new Map, oo.set(Ms, as));
+           let os = Hq.get(Cs);
+           os || (os = new Map, Hq.set(Cs, os));
```

#### 1852. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11572-L11574` → after: `L11469-L11471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11469-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11469-L11471) · [Before (L11572-L11574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11572-L11574)

```diff
-           if (void 0 === Ys) return void as.delete(qs);
-           let bs = as.get(qs);
-           (null === (Ps = bs) || void 0 === Ps ? void 0 : Ps.revision) !== Ys && (as.size >= 4096 && as.clear(), bs = {
+           if (void 0 === Es) return void os.delete(ts);
+           let Ps = os.get(ts);
+           (null === (ks = Ps) || void 0 === ks ? void 0 : ks.revision) !== Es && (os.size >= 4096 && os.clear(), Ps = {
```

#### 1853. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11577-L11578` → after: `L11474-L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11474-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11474-L11475) · [Before (L11577-L11578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11577-L11578)

```diff
-           }, as.set(qs, bs)), Object.assign(ss, bs.fields)
-         }(Ps, (0, fs.e)(Ms), (0, As.j)(Ms, qs)),
+           }, os.set(ts, Ps)), Object.assign(ss, Ps.fields)
+         }(ks, (0, ys.d)(Cs), (0, Us.f)(Cs, ts)),
```

#### 1854. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11584` → after: `L11481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11481) · [Before (L11584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11584)

```diff
-             ridingVehicleEId: vo(null !== (Ms = ss.ridingVehicleEId) && void 0 !== Ms ? Ms : null)
+             ridingVehicleEId: xq(null !== (Cs = ss.ridingVehicleEId) && void 0 !== Cs ? Cs : null)
```

#### 1855. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11599` → after: `L11496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11496) · [Before (L11599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11599)

```diff
-         return ss.pE.jas(ss.iN)
+         return ss.jF.HEs(ss.RY)
```

#### 1856. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11607-L11608` → after: `L11504-L11505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11504-L11505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11504-L11505) · [Before (L11607-L11608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11607-L11608)

```diff
-       const as = Ms.items[qs];
-       if (!as) return null;
+       const os = Cs.items[ts];
+       if (!os) return null;
```

#### 1857. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11610-L11612` → after: `L11507-L11509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11507-L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11507-L11509) · [Before (L11610-L11612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11610-L11612)

```diff
-         name: null !== (Ps = bd.p[as.name]) && void 0 !== Ps && Ps.keepMetaInChest ? as.name : ss.bloxd.getMetaInfo(as.name).rootName,
-         amount: as.amount,
-         attributes: po(as.attributes)
+         name: null !== (ks = pD.n[os.name]) && void 0 !== ks && ks.keepMetaInChest ? os.name : ss.bloxd.getMetaInfo(os.name).rootName,
+         amount: os.amount,
+         attributes: Bq(os.attributes)
```

#### 1858. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11621-L11622` → after: `L11518-L11519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11518-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11518-L11519) · [Before (L11621-L11622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11621-L11622)

```diff
-       for (let as = 0; as < Ts.k; as++) Ho(ss.slots[as], Ms.slots[as]) || (Ps[as] = ss.slots[as]);
-       return (0, gs.Vc)(Ps) || (qs.slots = Ps), qs
+       for (let os = 0; os < Ls.k; os++) bq(ss.slots[os], Cs.slots[os]) || (ks[os] = ss.slots[os]);
+       return (0, Os.Wc)(ks) || (ts.slots = ks), ts
```

#### 1859. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11626` → after: `L11523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11523) · [Before (L11626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11626)

```diff
-       return !!ss && (void 0 !== ss.selectedSlotIndex || void 0 !== ss.slots && !(0, gs.Vc)(ss.slots))
+       return !!ss && (void 0 !== ss.selectedSlotIndex || void 0 !== ss.slots && !(0, Os.Wc)(ss.slots))
```

#### 1860. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11644-L11645` → after: `L11541-L11542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11541-L11542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11541-L11542) · [Before (L11644-L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11644-L11645)

```diff
-         for (const as of Object.keys(Ms.slots)) {
-           const ss = Number(as),
+         for (const os of Object.keys(Cs.slots)) {
+           const ss = Number(os),
```

#### 1861. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11654` → after: `L11551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11551) · [Before (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11654)

```diff
-         selectedSlotIndex: null !== (qs = Ms.selectedSlotIndex) && void 0 !== qs ? qs : ss.selectedSlotIndex,
+         selectedSlotIndex: null !== (ts = Cs.selectedSlotIndex) && void 0 !== ts ? ts : ss.selectedSlotIndex,
```

#### 1862. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11663` → after: `L11560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11560) · [Before (L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11663)

```diff
-           const as = Ms.slots[ss];
+           const os = Cs.slots[ss];
```

#### 1863. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11665` → after: `L11562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11562) · [Before (L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11665)

```diff
-           if (as) qs.setItemSlot(ss, as.name, null !== (Ps = as.amount) && void 0 !== Ps ? Ps : 0, po(as.attributes));
+           if (os) ts.setItemSlot(ss, os.name, null !== (ks = os.amount) && void 0 !== ks ? ks : 0, Bq(os.attributes));
```

#### 1864. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11668` → after: `L11565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11565) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11668)

```diff
-         qs.getSelectedSlotIndex() !== Ms.selectedSlotIndex && (qs.setSelectedSlotIndex(Ms.selectedSlotIndex), is.l.ez("setSelectedInventorySlotI", Ms.selectedSlotIndex))
+         ts.getSelectedSlotIndex() !== Cs.selectedSlotIndex && (ts.setSelectedSlotIndex(Cs.selectedSlotIndex), Ts.j.vx("setSelectedInventorySlotI", Cs.selectedSlotIndex))
```

#### 1865. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11674` → after: `L11571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11571) · [Before (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11674)

```diff
-       for (const qs of ss) Ms[qs] = iv.d.get(qs);
+       for (const ts of ss) Cs[ts] = Sz.e.get(ts);
```

#### 1866. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11681` → after: `L11578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11578) · [Before (L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11681)

```diff
-       Object.keys(qs).length > 0 && iv.d.apply(qs)
+       Object.keys(ts).length > 0 && Sz.e.apply(ts)
```

#### 1867. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11685` → after: `L11582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11582) · [Before (L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11685)

```diff
-       Ao(Yo.s, ss)
+       Wq(zq.u, ss)
```

#### 1868. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11687` → after: `L11584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11584) · [Before (L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11687)

```diff
-     var Ro = qs(39952);
+     var rq = ts(40051);
```

#### 1869. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11699` → after: `L11596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11596) · [Before (L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11699)

```diff
-       const as = {};
+       const os = {};
```

#### 1870. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11703` → after: `L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11600) · [Before (L11703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11703)

```diff
-         null !== Ps && void 0 !== Ps && Ps.clearMissingFields && void 0 === qs ? void 0 !== bs && null !== bs && (as[Ys] = null) : Co(qs, bs) || (as[Ys] = qs)
+         null !== ks && void 0 !== ks && ks.clearMissingFields && void 0 === ts ? void 0 !== Ps && null !== Ps && (os[Es] = null) : Qq(ts, Ps) || (os[Es] = ts)
```

#### 1871. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11705` → after: `L11602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11602) · [Before (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11705)

```diff
-       return as
+       return os
```

#### 1872. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11711-L11712` → after: `L11608-L11609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11608-L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11608-L11609) · [Before (L11711-L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11711-L11712)

```diff
-         var as;
-         Ps[Ys] = eo(ss[Ys], null !== (as = Ms[Ys]) && void 0 !== as ? as : null, qs, {
+         var os;
+         ks[Es] = Jq(ss[Es], null !== (os = Cs[Es]) && void 0 !== os ? os : null, ts, {
```

#### 1873. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11724` → after: `L11621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11621) · [Before (L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11724)

```diff
-       for (let as = qs + 1; as <= Ms; as++) Ps = jo(Ps, ss.ticks[as]);
+       for (let os = ts + 1; os <= Cs; os++) ks = jq(ks, ss.ticks[os]);
```

#### 1874. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11749` → after: `L11646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11646) · [Before (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11749)

```diff
-       for (const as of Object.keys(Ms)) {
+       for (const os of Object.keys(Cs)) {
```

#### 1875. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11751` → after: `L11648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11648) · [Before (L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11751)

```diff
-         qs[as] = Vo(null !== (Ps = ss[as]) && void 0 !== Ps ? Ps : null, Ms[as])
+         ts[os] = eq(null !== (ks = ss[os]) && void 0 !== ks ? ks : null, Cs[os])
```

#### 1876. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11765` → after: `L11662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11662) · [Before (L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11765)

```diff
-         effects: null !== (Ms = ss.effects) && void 0 !== Ms ? Ms : {}
+         effects: null !== (Cs = ss.effects) && void 0 !== Cs ? Cs : {}
```

#### 1877. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11778` → after: `L11675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11675) · [Before (L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11778)

```diff
-         effects: null !== (qs = Ms.effects) && void 0 !== qs ? qs : ss.effects
+         effects: null !== (ts = Cs.effects) && void 0 !== ts ? ts : ss.effects
```

#### 1878. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11798-L11800` → after: `L11695-L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11695-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11695-L11697) · [Before (L11798-L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11798-L11800)

```diff
-       if (AF.c.isCameraDetachedFromPlayer(ss)) return !1;
-       const Ms = ss.pE.getState(ss.iN, "cameraShake").frontFacing;
-       return 0 === ss.camera.kss && !Ms
+       if (Zh.e.isCameraDetachedFromPlayer(ss)) return !1;
+       const Cs = ss.jF.getState(ss.RY, "cameraShake").frontFacing;
+       return 0 === ss.camera.Iss && !Cs
```

#### 1879. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11805` → after: `L11702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11702) · [Before (L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11805)

```diff
-       const Ps = ss.pE.DYs(ss.iN);
+       const ks = ss.jF.LEs(ss.RY);
```

#### 1880. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11812-L11813` → after: `L11709-L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11709-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11709-L11710) · [Before (L11812-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11812-L11813)

```diff
-     function PB(ss) {
-       const Ms = ss.pE.DYs(ss.iN);
+     function of(ss) {
+       const Cs = ss.jF.LEs(ss.RY);
```

#### 1881. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11818-L11819` → after: `L11715-L11716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11715-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11715-L11716) · [Before (L11818-L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11818-L11819)

```diff
-       const Ms = ss.camera.wG(),
-         qs = ss.camera.BMs();
+       const Cs = ss.camera.cV(),
+         ts = ss.camera.SCs();
```

#### 1882. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11825` → after: `L11722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11722) · [Before (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11825)

```diff
-         charging: PB(ss)
+         charging: of(ss)
```

#### 1883. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11828-L11832` → after: `L11725-L11729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11725-L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11725-L11729) · [Before (L11828-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11828-L11832)

```diff
-     var YB = qs(40781),
-       bB = qs(39930),
-       gB = qs(40776),
-       vB = qs(40047);
-     const FB = Ts.t * Ts.t * Ts.t;
+     var Pf = ts(40815),
+       Of = ts(40037),
+       zf = ts(40812),
+       hf = ts(40151);
+     const pf = Ls.y * Ls.y * Ls.y;
```

#### 1884. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11853` → after: `L11750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11750) · [Before (L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11853)

```diff
-         const [ss, as, Ys] = (0, gB.h)(qs);
+         const [ss, os, Es] = (0, zf.i)(ts);
```

#### 1885. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11855-L11856` → after: `L11752-L11753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11752-L11753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11752-L11753) · [Before (L11855-L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11855-L11856)

```diff
-           chunkPos: [ss, as, Ys],
-           rle: [...YB.encode(Ps.Vd)],
+           chunkPos: [ss, os, Es],
+           rle: [...Pf.encode(ks.Xq)],
```

#### 1886. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11866-L11867` → after: `L11763-L11764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11763-L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11763-L11764) · [Before (L11866-L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11866-L11867)

```diff
-           ss.set((0, gB.d)(qs.chunkX, qs.chunkY, qs.chunkZ), {
-             Vd: dB(qs.rle),
+           ss.set((0, zf.e)(ts.chunkX, ts.chunkY, ts.chunkZ), {
+             Xq: qf(ts.rle),
```

#### 1887. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11872` → after: `L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11769) · [Before (L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11872)

```diff
-           ss.delete((0, gB.d)(qs.chunkX, qs.chunkY, qs.chunkZ));
+           ss.delete((0, zf.e)(ts.chunkX, ts.chunkY, ts.chunkZ));
```

#### 1888. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11874` → after: `L11771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11771) · [Before (L11874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11874)

```diff
-         case "NJ":
+         case "OM":
```

#### 1889. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11883` → after: `L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11780) · [Before (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11883)

```diff
-       const [Ps, as, Ys] = Ms, bs = Math.floor(Ps / Ts.t), vs = Math.floor(as / Ts.t), Fs = Math.floor(Ys / Ts.t), zs = (0, gB.d)(bs, vs, Fs), Xs = ss.get(zs);
+       const [ks, os, Es] = Cs, Ps = Math.floor(ks / Ls.y), zs = Math.floor(os / Ls.y), hs = Math.floor(Es / Ls.y), ps = (0, zf.e)(Ps, zs, hs), xs = ss.get(ps);
```

#### 1890. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11885-L11888` → after: `L11782-L11785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11782-L11785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11782-L11785) · [Before (L11885-L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11885-L11888)

```diff
-       const ds = gs.e.mod(Ps, Ts.t),
-         os = gs.e.mod(as, Ts.t),
-         Bs = gs.e.mod(Ys, Ts.t);
-       (0, gB.g)(Xs.Vd).set(ds, os, Bs, qs)
+       const Ds = Os.d.mod(ks, Ls.y),
+         qs = Os.d.mod(os, Ls.y),
+         fs = Os.d.mod(Es, Ls.y);
+       (0, zf.f)(xs.Xq).set(Ds, qs, fs, ts)
```

#### 1891. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11892` → after: `L11789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11789) · [Before (L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11892)

```diff
-       const [Ps, as, Ys] = Ms, bs = Math.floor(Ps / Ts.t), vs = Math.floor(as / Ts.t), Fs = Math.floor(Ys / Ts.t), zs = ss.get((0, gB.d)(bs, vs, Fs));
+       const [ks, os, Es] = Cs, Ps = Math.floor(ks / Ls.y), zs = Math.floor(os / Ls.y), hs = Math.floor(Es / Ls.y), ps = ss.get((0, zf.e)(Ps, zs, hs));
```

#### 1892. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11894` → after: `L11791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11791) · [Before (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11894)

```diff
-       const Xs = [gs.e.mod(Ps, Ts.t), gs.e.mod(as, Ts.t), gs.e.mod(Ys, Ts.t)],
+       const xs = [Os.d.mod(ks, Ls.y), Os.d.mod(os, Ls.y), Os.d.mod(Es, Ls.y)],
```

#### 1893. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11904` → after: `L11801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11801) · [Before (L11904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11904)

```diff
-       for (const as of [...ss.iterateEntityIds()]) ss.disposeEntity(as);
+       for (const os of [...ss.iterateEntityIds()]) ss.disposeEntity(os);
```

#### 1894. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11906-L11911` → after: `L11803-L11808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11803-L11808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11803-L11808) · [Before (L11906-L11911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11906-L11911)

```diff
-       for (const as of Ms.pE.cV(Ms.pE.names.position)) qs.add(as.KV);
-       for (const as of Ms.pE.cV("itemState")) qs.add(as.KV);
-       for (const as of qs) Fo(Ms, as) || (Ms.pE.deleteEntity(as), (0, vB.e)(String(as)));
-       Ms.hJ[Ms.iN] && (Ms.hJ[Ms.iN] = {});
-       const Ps = Ms.pE.tYs(Ms.iN);
-       Ps && (Ps.planeEId = null), is.l.ez(`otherEntitySettingsClientifiedEId|${Ms.iN}|canSee`, !1), Ms.pE.JYs(Ms.iN).isAlive = !1
+       for (const os of Cs.jF.iN(Cs.jF.names.position)) ts.add(os.mN);
+       for (const os of Cs.jF.iN("itemState")) ts.add(os.mN);
+       for (const os of ts) Dq(Cs, os) || (Cs.jF.deleteEntity(os), (0, hf.b)(String(os)));
+       Cs.PM[Cs.RY] && (Cs.PM[Cs.RY] = {});
+       const ks = Cs.jF.gEs(Cs.RY);
+       ks && (ks.planeEId = null), Ts.j.vx(`otherEntitySettingsClientifiedEId|${Cs.RY}|canSee`, !1), Cs.jF.KEs(Cs.RY).isAlive = !1
```

#### 1895. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11915` → after: `L11812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11812) · [Before (L11915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11915)

```diff
-       ss.ZX.kYs(), ss.ZX.gYs.empty(), ss.ZX.xYs = !0;
+       ss.OD.mEs(), ss.OD.vEs.empty(), ss.OD.jEs = !0;
```

#### 1896. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11917-L11918` → after: `L11814-L11815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11814-L11815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11814-L11815) · [Before (L11917-L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11917-L11918)

```diff
-         const [Ms, Ps, as] = qs.chunkPos;
-         tB(ss, Ms, Ps, as, qs.rle, qs.sharedBlockData)
+         const [Cs, ks, os] = ts.chunkPos;
+         Af(ss, Cs, ks, os, ts.rle, ts.sharedBlockData)
```

#### 1897. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11922-L11928` → after: `L11819-L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11819-L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11819-L11825) · [Before (L11922-L11928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11922-L11928)

```diff
-     function tB(ss, Ms, qs, Ps, as, Ys) {
-       ss.ZX.LYs(Ms * Ts.t, qs * Ts.t, Ps * Ts.t);
-       const bs = `${Ms}|${qs}|${Ps}|${ss.kPs}`,
-         gs = new Uint16Array(Ts.t * Ts.t * Ts.t);
-       YB.decode(as, gs);
-       const vs = (0, gB.g)(gs);
-       ss.ZX.UH(bs, vs, null), ss.bloxd.chunkAdded(Ms, qs, Ps, vs, XB(Ys))
+     function Af(ss, Cs, ts, ks, os, Es) {
+       ss.OD.sPs(Cs * Ls.y, ts * Ls.y, ks * Ls.y);
+       const Ps = `${Cs}|${ts}|${ks}|${ss.eks}`,
+         Os = new Uint16Array(Ls.y * Ls.y * Ls.y);
+       Pf.decode(os, Os);
+       const zs = (0, zf.f)(Os);
+       ss.OD.lK(Ps, zs, null), ss.bloxd.chunkAdded(Cs, ts, ks, zs, Df(Es))
```

#### 1898. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11933-L11936` → after: `L11830-L11833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11830-L11833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11830-L11833) · [Before (L11933-L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11933-L11936)

```diff
-       for (const qs of Object.keys(ss.ZX.HO.hash)) {
-         const Ps = ss.ZX.HO.hash[Number(qs)];
-         Ms.set((0, gB.d)(Ps.i, Ps.j, Ps.k), {
-           Vd: new Uint16Array(Ps.Vd.data),
+       for (const ts of Object.keys(ss.OD.IH.hash)) {
+         const ks = ss.OD.IH.hash[Number(ts)];
+         Cs.set((0, zf.e)(ks.i, ks.j, ks.k), {
+           Xq: new Uint16Array(ks.Xq.data),
```

#### 1899. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11942-L11944` → after: `L11839-L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11839-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11839-L11841) · [Before (L11942-L11944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11942-L11944)

```diff
-     var ZB = qs(39474),
-       UB = qs(36407),
-       QB = qs(10933);
+     var uf = ts(39584),
+       nf = ts(36484),
+       vf = ts(11169);
```

#### 1900. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11947` → after: `L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11844) · [Before (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11947)

```diff
-         this.client = ss, this.Wd = Ms, this.isRecording = !1, this.isClipping = !1, this.clippingWanted = !1, this.sessionAllowsClipping = !1, this.maxClipTicks = bo.c * Bs.f.clientTicksPerSecond, this.windowStartChunks = new Map, this.state = {
+         this.client = ss, this.mD = Cs, this.isRecording = !1, this.isClipping = !1, this.clippingWanted = !1, this.sessionAllowsClipping = !1, this.maxClipTicks = hq.e * fs.f.clientTicksPerSecond, this.windowStartChunks = new Map, this.state = {
```

#### 1901. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11949` → after: `L11846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11846) · [Before (L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11949)

```diff
-             formatVersion: Yo.f,
+             formatVersion: zq.h,
```

#### 1902. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11951-L11952` → after: `L11848-L11849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11848-L11849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11848-L11849) · [Before (L11951-L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11951-L11952)

```diff
-             uJ: Bs.f.clientTicksPerSecond,
-             keyframeIntervalTicks: Yo.c,
+             zM: fs.f.clientTicksPerSecond,
+             keyframeIntervalTicks: zq.e,
```

#### 1903. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11957` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11854) · [Before (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11957)

```diff
-             lobbyType: ao.c.STANDARD,
+             lobbyType: Oq.b.STANDARD,
```

#### 1904. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11975` → after: `L11872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11872) · [Before (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11975)

```diff
-         }, this.pendingStructuralEvents = [], this.pendingEphemeralEvents = [], this.effectTracker = new Ro.b;
+         }, this.pendingStructuralEvents = [], this.pendingEphemeralEvents = [], this.effectTracker = new rq.e;
```

#### 1905. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11979-L11980` → after: `L11876-L11877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11876-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11876-L11877) · [Before (L11979-L11980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11979-L11980)

```diff
-         this.Wd.on("iX", qs);
-         const Ps = is.l.subscribe("EffectUpdate", (ss => {
+         this.mD.on("kD", ts);
+         const ks = Ts.j.subscribe("EffectUpdate", (ss => {
```

#### 1906. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11983` → after: `L11880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11880) · [Before (L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11983)

```diff
-               Is: go(ss.Is)
+               Ks: pq(ss.Ks)
```

#### 1907. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11986-L11987` → after: `L11883-L11884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11883-L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11883-L11884) · [Before (L11986-L11987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11986-L11987)

```diff
-           as = is.l.subscribe("RemoveEffect", (ss => {
-             this.isCapturing() && this.effectTracker.handleRemove(go(ss.Is), ss.name)
+           os = Ts.j.subscribe("RemoveEffect", (ss => {
+             this.isCapturing() && this.effectTracker.handleRemove(pq(ss.Ks), ss.name)
```

#### 1908. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11990` → after: `L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11887) · [Before (L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11990)

```diff
-           this.Wd.off("iX", qs), is.l.unsubscribe(Ps), is.l.unsubscribe(as)
+           this.mD.off("kD", ts), Ts.j.unsubscribe(ks), Ts.j.unsubscribe(os)
```

#### 1909. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11992` → after: `L11889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11889) · [Before (L11992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11992)

```diff
-         const Ys = Nb.d.get("clientEscMenuOptions");
+         const Es = NP.c.get("clientEscMenuOptions");
```

#### 1910. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L11997` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11894) · [Before (L11997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L11997)

```diff
-         const ss = iv.d.subscribe("canRecordReplays", (ss => {
+         const ss = Sz.e.subscribe("canRecordReplays", (ss => {
```

#### 1911. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12015` → after: `L11912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11912) · [Before (L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12015)

```diff
-         return this.state.ticks.length / this.state.meta.uJ
+         return this.state.ticks.length / this.state.meta.zM
```

#### 1912. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12021` → after: `L11918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11918) · [Before (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12021)

```diff
-         this.maxClipTicks = gs.e.clamp(ss, bo.k, bo.g) * Bs.f.clientTicksPerSecond, this.isClipping && this.maybeEvictClipWindow(), is.l.ez("gameRecorder|clipSettingsChanged")
+         this.maxClipTicks = Os.d.clamp(ss, hq.j, hq.f) * fs.f.clientTicksPerSecond, this.isClipping && this.maybeEvictClipWindow(), Ts.j.vx("gameRecorder|clipSettingsChanged")
```

#### 1913. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12024` → after: `L11921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11921) · [Before (L12024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12024)

```diff
-         this.gameAllowsReplays() ? (0, UB.j)() ? this.isClipping ? 0 !== this.state.ticks.length ? (this.saveCapture(QB.b.clipSaved), this.beginCaptureSession()) : (0, QB.i)(QB.b.clipEmpty) : (0, QB.i)(QB.b.clippingNotOn) : (0, QB.i)(QB.b.appCantSave) : this.showReplaysDisabledMe … [truncated]
+         this.gameAllowsReplays() ? (0, nf.g)() ? this.isClipping ? 0 !== this.state.ticks.length ? (this.saveCapture(vf.b.clipSaved), this.beginCaptureSession()) : (0, vf.g)(vf.b.clipEmpty) : (0, vf.g)(vf.b.clippingNotOn) : (0, vf.g)(vf.b.appCantSave) : this.showReplaysDisabledMe … [truncated]
```

#### 1914. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12027` → after: `L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11924) · [Before (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12027)

```diff
-         this.isClipping && (this.isClipping = !1, this.clearCaptureBuffers(), is.l.ez("gameRecorder|setClipping", !1))
+         this.isClipping && (this.isClipping = !1, this.clearCaptureBuffers(), Ts.j.vx("gameRecorder|setClipping", !1))
```

#### 1915. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12049` → after: `L11946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11946) · [Before (L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12049)

```diff
-             Hs: Ms,
+             bs: Cs,
```

#### 1916. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12051` → after: `L11948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11948) · [Before (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12051)

```diff
-             Ks: Ps
+             cs: ks
```

#### 1917. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12059` → after: `L11956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11956) · [Before (L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12059)

```diff
-             yY: ss,
+             DP: ss,
```

#### 1918. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12062` → after: `L11959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11959) · [Before (L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12062)

```diff
-             hY: Qo(Ps)
+             HP: lq(ks)
```

#### 1919. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12066` → after: `L11963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11963) · [Before (L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12066)

```diff
-       recordAnimateEntity(ss, Ms, qs, Ps, as) {
+       recordAnimateEntity(ss, Cs, ts, ks, os) {
```

#### 1920. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12071` → after: `L11968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11968) · [Before (L12071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12071)

```diff
-             Ms: Ms,
+             Cs: Cs,
```

#### 1921. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12073-L12074` → after: `L11970-L11971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11970-L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11970-L11971) · [Before (L12073-L12074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12073-L12074)

```diff
-             qs: Ps,
-             Ps: as
+             ks: ks,
+             os: os
```

#### 1922. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12082` → after: `L11979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11979) · [Before (L12082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12082)

```diff
-             Ua: go(ss),
+             ro: pq(ss),
```

#### 1923. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12089` → after: `L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11986) · [Before (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12089)

```diff
-           const as = XB(this.Wd.bloxd.blockDataOwner.getSharedBlockArr(ss, Ms, qs));
+           const os = Df(this.mD.bloxd.blockDataOwner.getSharedBlockArr(ss, Cs, ts));
```

#### 1924. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12096` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11993) · [Before (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12096)

```diff
-             sharedBlockData: as
+             sharedBlockData: os
```

#### 1925. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12102-L12103` → after: `L11999-L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L11999-L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L11999-L12000) · [Before (L12102-L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12102-L12103)

```diff
-           var Ps, as;
-           const Ys = null === (Ps = this.Wd.ZX.HO.KO(ss, Ms, qs)) || void 0 === Ps || null === (as = Ps.Vd) || void 0 === as ? void 0 : as.data,
+           var ks, os;
+           const Es = null === (ks = this.mD.OD.IH.YH(ss, Cs, ts)) || void 0 === ks || null === (os = ks.Xq) || void 0 === os ? void 0 : os.data,
```

#### 1926. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12105` → after: `L12002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12002) · [Before (L12105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12105)

```diff
-             gs = XB(this.Wd.bloxd.blockDataOwner.getSharedBlockArr(ss, Ms, qs));
+             Os = Df(this.mD.bloxd.blockDataOwner.getSharedBlockArr(ss, Cs, ts));
```

#### 1927. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12116` → after: `L12013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12013) · [Before (L12116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12116)

```diff
-       onBlockPlaced(ss, Ms, qs, Ps, as) {
+       onBlockPlaced(ss, Cs, ts, ks, os) {
```

#### 1928. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12119-L12120` → after: `L12016-L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12016-L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12016-L12017) · [Before (L12119-L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12119-L12120)

```diff
-           const bs = zB(null !== (Ys = this.Wd.bloxd.blockDataOwner.getSharedDataForBlock(ss, Ms, qs)) && void 0 !== Ys ? Ys : null),
-             gs = this.Wd.bloxd.getMetaInfo(Ps).rootId !== this.Wd.bloxd.getMetaInfo(as).rootId ? null : zB(bs);
+           const Ps = xf(null !== (Es = this.mD.bloxd.blockDataOwner.getSharedDataForBlock(ss, Cs, ts)) && void 0 !== Es ? Es : null),
+             Os = this.mD.bloxd.getMetaInfo(ks).rootId !== this.mD.bloxd.getMetaInfo(os).rootId ? null : xf(Ps);
```

#### 1929. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12122` → after: `L12019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12019) · [Before (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12122)

```diff
-             type: "NJ",
+             type: "OM",
```

#### 1930. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12125` → after: `L12022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12022) · [Before (L12125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12125)

```diff
-             toBlockId: as,
+             toBlockId: os,
```

#### 1931. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12131` → after: `L12028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12028) · [Before (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12131)

```diff
-       onBlockDataSet(ss, Ms, qs, Ps, as) {
+       onBlockDataSet(ss, Cs, ts, ks, os) {
```

#### 1932. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12134` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12031) · [Before (L12134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12134)

```diff
-             bs = this.sharedBlockDataForReplay(ss, Ms, qs, as);
+             Ps = this.sharedBlockDataForReplay(ss, Cs, ts, os);
```

#### 1933. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L12144-L12145` → after: `L12041-L12042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R12041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab...build/bloxd.io/g2svyd.62c6887b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L12041-L12042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/g2svyd.62c6887b/bundles/bloxd.io/chunks/js/119.js#L12041-L12042) · [Before (L12144-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/aef8b044d8e8d0a54ab11fd07a24fc79ed3acaab/bundles/bloxd.io/chunks/js/119.js#L12144-L12145)

```diff
-         var as;
-         return null === Ps || void 0 === Ps ? null : zB(null !== (as = this.Wd.bloxd.blockDataOwner.getSharedDataForBlock(ss, Ms, qs, Ps)) && void 0 !== as ? as : null)
+         var os;
+         return null === ks || void 0 === ks ? null : xf(null !== (os = this.mD.bloxd.blockDataOwner.getSharedDataForBlock(ss, Cs, ts, ks)) && void 0 !== os ? os : null)
```
