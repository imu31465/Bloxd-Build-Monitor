# Changed — Bundle Modifications Report (Part 012 / 171)

- **Updated at**: `2026-12-01T05:29 JST`
- **Part**: `12 / 171` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (u1vbvt.471173eb → qj933q.ae719458 · continued)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (4185 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 618. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4965` → after: `L4965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4965) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4965)

```diff
-             this.Br("Error in noa tickloop", lC)
+             this.nA("Error in noa tickloop", fs)
```

#### 619. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4973-L4974` → after: `L4973-L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4973-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4973-L4974) · [Before (L4973-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4973-L4974)

```diff
-           if ((0, gP.m)(), this.QJ = performance.now(), this.QG("renderTickBegin", CC), CC *= this.ClC || 1, this.YDC = DC, this.uc) return void(this.Zc.FlC && this.Zc.render());
-           QA("start"), this.QG("beforeInputs", CC), this.camera.U_(), this.QG("afterInputs", CC), QA("init"), this.Zc.render(), QA("meshing"), this.camera.W4(CC), this.entities.render(CC), this.camera.o9(CC), kA("entities"), this.QG("beforeRender", CC), QA("before render"), this. … [truncated]
+           if ((0, oD.l)(), this.kp = performance.now(), this.hY("renderTickBegin", ss), ss *= this.yfs || 1, this.Afs = Qs, this.CH) return void(this.tH.wTs && this.tH.render());
+           yK("start"), this.hY("beforeInputs", ss), this.camera.Y5(), this.hY("afterInputs", ss), yK("init"), this.tH.render(), yK("meshing"), this.camera.I9(ss), this.entities.render(ss), this.camera.o9(ss), MK("entities"), this.hY("beforeRender", ss), yK("before render"), this. … [truncated]
```

#### 620. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4976` → after: `L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4976) · [Before (L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4976)

```diff
-           this.Br("Error in noa renderloop", lC)
+           this.nA("Error in noa renderloop", fs)
```

#### 621. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4981` → after: `L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4981) · [Before (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4981)

```diff
-         this.uc = !!CC, CC || (this.camera.mN.dx = this.camera.mN.dy = 0)
+         this.CH = !!ss, ss || (this.camera.T_.dx = this.camera.T_.dy = 0)
```

#### 622. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4986` → after: `L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4986) · [Before (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4986)

```diff
-         return CC.length ? this.Zc.zN(CC[0], CC[1], CC[2]) : this.Zc.zN(CC, DC, lC)
+         return ss.length ? this.tH.l_(ss[0], ss[1], ss[2]) : this.tH.l_(ss, Qs, fs)
```

#### 623. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4991` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4991) · [Before (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4991)

```diff
-         return lC = DC.length ? this.Zc.JY(CC, DC[0], DC[1], DC[2]) : this.Zc.JY(CC, DC, oC, aC), this.vlC(), lC
+         return fs = Qs.length ? this.tH.uR(ss, Qs[0], Qs[1], Qs[2]) : this.tH.uR(ss, Qs, Ts, ws), this.hfs(), fs
```

#### 624. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4993` → after: `L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4993) · [Before (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4993)

```diff
-       flC(CC, DC) {
+       aTs(ss, Qs) {
```

#### 625. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4997-L4998` → after: `L4997-L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4997-L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L4997-L4998) · [Before (L4997-L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L4997-L4998)

```diff
-           if (this.entities.GlC(DC[0], DC[1], DC[2])) return;
-           return this.Zc.JY(CC, DC[0], DC[1], DC[2]), CC
+           if (this.entities.BTs(Qs[0], Qs[1], Qs[2])) return;
+           return this.tH.uR(ss, Qs[0], Qs[1], Qs[2]), ss
```

#### 626. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5000` → after: `L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5000) · [Before (L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5000)

```diff
-         if (!this.entities.GlC(DC, lC, oC)) return this.Zc.JY(CC, DC, lC, oC), CC
+         if (!this.entities.BTs(Qs, fs, Ts)) return this.tH.uR(ss, Qs, fs, Ts), ss
```

#### 627. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5002-L5003` → after: `L5002-L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5002-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5002-L5003) · [Before (L5002-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5002-L5003)

```diff
-       glC(CC, DC, lC) {
-         var oC = this.fh;
+       OTs(ss, Qs, fs) {
+         var Ts = this.za;
```

#### 628. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5015` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5015) · [Before (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5015)

```diff
-         var oC = this.fh;
+         var Ts = this.za;
```

#### 629. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5031-L5032` → after: `L5031-L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5031-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5031-L5032) · [Before (L5031-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5031-L5032)

```diff
-         var aC = this.dlC;
-         return CC && (this.glC(CC, null, aC), CC = aC), this.rY(CC, DC, lC, oC)
+         var ws = this.ofs;
+         return ss && (this.OTs(ss, null, ws), ss = ws), this.BX(ss, Qs, fs, Ts)
```

#### 630. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5039` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5039) · [Before (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5039)

```diff
-           aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.MlC;
+           ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : this.Sfs;
```

#### 631. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5041-L5042` → after: `L5041-L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5041-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5041-L5042) · [Before (L5041-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5041-L5042)

```diff
-         CC || (CC = this.camera.e_()), DC = DC || this.camera.Z5(), lC = lC || -1, lC < 0 && (lC = this.Ei);
-         var PC, AC = aC.IlC,
+         ss || (ss = this.camera.f4()), Qs = Qs || this.camera.W8(), fs = fs || -1, fs < 0 && (fs = this.ly);
+         var Ds, Ks = ws.sTs,
```

#### 632. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5045` → after: `L5045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5045) · [Before (L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5045)

```diff
-           vC = this.fh;
+           vs = this.za;
```

#### 633. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5047-L5048` → after: `L5047-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5047-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5047-L5048) · [Before (L5047-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5047-L5048)

```diff
-           var bC = null === vA.engine ? vA : LA();
-           bC.engine = this, bC.test = oC, bC.origin = CC, bC.direction = DC, bC.maxDistance = lC, bC.offset = vC, bC.iG = AC, bC.xG = KC, bC.wG = aC.elC;
+           var Us = null === aK.engine ? aK : HK();
+           Us.engine = this, Us.test = Ts, Us.origin = ss, Us.direction = Qs, Us.maxDistance = fs, Us.offset = vs, Us.pY = Ks, Us.mY = ls, Us.EY = ws.QTs;
```

#### 634. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5050` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5050) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5050)

```diff
-             PC = LC.yk(bC)
+             Ds = Fs.aB(Us)
```

#### 635. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5054-L5055` → after: `L5054-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5054-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5054-L5055) · [Before (L5054-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5054-L5055)

```diff
-         } else PC = bA(this, oC, CC, DC, lC, AC, KC, aC.elC);
-         return PC ? (XC().add(aC.elC, aC.elC, vC), XC().ek(AC, AC, KC, .01), this.Y_(AC, aC.position), aC) : null
+         } else Ds = BK(this, Ts, ss, Qs, fs, Ks, ls, ws.QTs);
+         return Ds ? (es().add(ws.QTs, ws.QTs, vs), es().pa(Ks, Ks, ls, .01), this.N7(Ks, ws.position), ws) : null
```

#### 636. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5063` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5063) · [Before (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5063)

```diff
-             ACC: 0,
+             nss: 0,
```

#### 637. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5066-L5067` → after: `L5066-L5067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5066-L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5066-L5067) · [Before (L5066-L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5066-L5067)

```diff
-             Ry: [],
-             iG: []
+             wM: [],
+             pY: []
```

#### 638. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5069` → after: `L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5069) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5069)

```diff
-           PC = this.yk(CC, DC, lC, oC);
+           Ds = this.aB(ss, Qs, fs, Ts);
```

#### 639. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5072` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5072) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5072)

```diff
-       blC() {
+       Zfs() {
```

#### 640. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5074-L5078` → after: `L5074-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5074-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5074-L5078) · [Before (L5074-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5074-L5078)

```diff
-         this.LlC = !1;
-         var DC = this.AlC || this.Kc.pN;
-         let lC = this.wlC,
-           oC = this.ulC;
-         var aC = this.rY(lC, oC, null, DC);
+         this.kfs = !1;
+         var Qs = this.jfs || this.FH.F_;
+         let fs = this.Vfs,
+           Ts = this.Efs;
+         var ws = this.BX(fs, Ts, null, Qs);
```

#### 641. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5080-L5093` → after: `L5080-L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5080-L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5080-L5093) · [Before (L5080-L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5080-L5093)

```diff
-           var PC = this.slC;
-           hA(this, aC, PC), this.KlC = PC
-         } else this.KlC = null;
-         const AC = this.zlC(),
-           KC = this.KlC;
-         if (KC && !AC(KC.ACC, KC.position[0], KC.position[1], KC.position[2]) && (aC = this.rY(lC, oC, null, AC)), aC) {
-           const CC = this.UlC;
-           hA(this, aC, CC), this.hlC = CC
-         } else this.hlC = null;
-         (cA(this.ZlC, this.KlC) || CC) && this.emit("targetBlockChanged", this.KlC), (cA(this.TlC, this.hlC) || CC) && this.emit("miningTargetBlockChanged", this.hlC)
-       }
-       vlC() {
-         if (this.slC.ACC = this.Zc.zN(this.slC.position[0], this.slC.position[1], this.slC.position[2]), 0 === this.slC.ACC && (this.KlC = null, this.LlC = !0), this.hlC) {
-           const CC = this.hlC,
+           var Ds = this.Wfs;
+           AK(this, ws, Ds), this.Cfs = Ds
+         } else this.Cfs = null;
+         const Ks = this.ATs(),
+           ls = this.Cfs;
+         if (ls && !Ks(ls.nss, ls.position[0], ls.position[1], ls.position[2]) && (ws = this.BX(fs, Ts, null, Ks)), ws) {
+           const ss = this.Rfs;
+           AK(this, ws, ss), this.Lfs = ss
+         } else this.Lfs = null;
+         (OK(this.Xfs, this.Cfs) || ss) && this.emit("targetBlockChanged", this.Cfs), (OK(this.Pfs, this.Lfs) || ss) && this.emit("miningTargetBlockChanged", this.Lfs)
+       }
+       hfs() {
+         if (this.Wfs.nss = this.tH.l_(this.Wfs.position[0], this.Wfs.position[1], this.Wfs.position[2]), 0 === this.Wfs.nss && (this.Cfs = null, this.kfs = !0), this.Lfs) {
+           const ss = this.Lfs,
```

#### 642. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5095-L5096` → after: `L5095-L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5095-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5095-L5096) · [Before (L5095-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5095-L5096)

```diff
-           CC.ACC = this.Zc.zN(DC[0], DC[1], DC[2]);
-           this.zlC()(CC.ACC, DC[0], DC[1], DC[2]) || (this.hlC = null)
+           ss.nss = this.tH.l_(Qs[0], Qs[1], Qs[2]);
+           this.ATs()(ss.nss, Qs[0], Qs[1], Qs[2]) || (this.Lfs = null)
```

#### 643. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5099-L5100` → after: `L5099-L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5099-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5099-L5100) · [Before (L5099-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5099-L5100)

```diff
-       QlC(CC) {
-         this.rlC = CC, this.XlC(this.hlC)
+       tfs(ss) {
+         this.Jfs = ss, this.Ifs(this.Lfs)
```

#### 644. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5102-L5103` → after: `L5102-L5103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5102-L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5102-L5103) · [Before (L5102-L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5102-L5103)

```diff
-       ylC(CC) {
-         this.ilC = CC, this.XlC?.(this.hlC)
+       rfs(ss) {
+         this.ufs = ss, this.Ifs?.(this.Lfs)
```

#### 645. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5105-L5106` → after: `L5105-L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5105-L5106) · [Before (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5105-L5106)

```diff
-       zlC() {
-         return this.klC || this.AlC || this.Kc.pN
+       ATs() {
+         return this.dfs || this.jfs || this.FH.F_
```

#### 646. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5118-L5121` → after: `L5118-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5118-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5118-L5121) · [Before (L5118-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5118-L5121)

```diff
-         iG: null,
-         xG: null,
-         wG: null,
-         vY: () => bA(CC.engine, CC.test, CC.origin, CC.direction, CC.maxDistance, CC.iG, CC.xG, CC.wG)
+         pY: null,
+         mY: null,
+         EY: null,
+         pW: () => BK(ss.engine, ss.test, ss.origin, ss.direction, ss.maxDistance, ss.pY, ss.mY, ss.EY)
```

#### 647. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5128-L5129` → after: `L5128-L5129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5128-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5128-L5129) · [Before (L5128-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5128-L5129)

```diff
-       var LC = CC.Zc,
-         vC = CC.fh,
+       var Fs = ss.tH,
+         vs = ss.za,
```

#### 648. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5131-L5132` → after: `L5131-L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5131-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5131-L5132) · [Before (L5131-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5131-L5132)

```diff
-           var PC = LC.zN(lC + vC[0], oC + vC[1], aC + vC[2]);
-           return DC(PC, lC + vC[0], oC + vC[1], aC + vC[2]) && (CC.Kc.bY(PC) ?? !0)
+           var Ds = Fs.l_(fs + vs[0], Ts + vs[1], ws + vs[2]);
+           return Qs(Ds, fs + vs[0], Ts + vs[1], ws + vs[2]) && (ss.FH.iW(Ds) ?? !0)
```

#### 649. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5134-L5135` → after: `L5134-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5134-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5134-L5135) · [Before (L5134-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5134-L5135)

```diff
-           var aC = LC.zN(DC + vC[0], lC + vC[1], oC + vC[2]);
-           return CC.Kc.jk(aC)
+           var ws = Fs.l_(Qs + vs[0], fs + vs[1], Ts + vs[2]);
+           return ss.FH.GB(ws)
```

#### 650. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5162` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5162) · [Before (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5162)

```diff
-                 const hC = (vC - DC[oC]) / LC[oC],
+                 const as = (vs - Qs[Ts]) / Fs[Ts],
```

#### 651. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5164-L5165` → after: `L5164-L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5164-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5164-L5165) · [Before (L5164-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5164-L5165)

```diff
-                   QC = Math.min(hC, kC);
-                 QC > aC && (aC = QC, AC = oC), PC = Math.min(PC, Math.max(hC, kC))
+                   Os = Math.min(as, Bs);
+                 Os > ws && (ws = Os, Ks = Ts), Ds = Math.min(Ds, Math.max(as, Bs))
```

#### 652. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5167-L5168` → after: `L5167-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5167-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5167-L5168) · [Before (L5167-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5167-L5168)

```diff
-               const hC = Math.max(0, aC);
-               PC >= hC && (PC > 0 || cC) && hC <= oC && hC < vC && (vC = hC, bC = aC < 0 ? -1 : AC)
+               const as = Math.max(0, ws);
+               Ds >= as && (Ds > 0 || Hs) && as <= Ts && as < vs && (vs = as, Us = ws < 0 ? -1 : Ks)
```

#### 653. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5175)

```diff
-           for (let hC = 0; hC < 3; hC++) aC[hC] = DC[hC] + vC * LC[hC], PC[hC] = hC === bC ? LC[hC] > 0 ? -1 : 1 : 0;
+           for (let as = 0; as < 3; as++) ws[as] = Qs[as] + vs * Fs[as], Ds[as] = as === Us ? Fs[as] > 0 ? -1 : 1 : 0;
```

#### 654. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5188-L5189` → after: `L5188-L5189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5188-L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5188-L5189) · [Before (L5188-L5189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5188-L5189)

```diff
-       } = DC, aC = 1 !== CC[0] || CC[1] !== lC[0] || CC[2] !== lC[1] || CC[3] !== lC[2] || CC[4] !== DC.ACC || CC[5] !== oC[0] || CC[6] !== oC[1] || CC[7] !== oC[2];
-       return CC[0] = 1, CC[1] = lC[0], CC[2] = lC[1], CC[3] = lC[2], CC[4] = DC.ACC, CC[5] = oC[0], CC[6] = oC[1], CC[7] = oC[2], aC
+       } = Qs, ws = 1 !== ss[0] || ss[1] !== fs[0] || ss[2] !== fs[1] || ss[3] !== fs[2] || ss[4] !== Qs.nss || ss[5] !== Ts[0] || ss[6] !== Ts[1] || ss[7] !== Ts[2];
+       return ss[0] = 1, ss[1] = fs[0], ss[2] = fs[1], ss[3] = fs[2], ss[4] = Qs.nss, ss[5] = Ts[0], ss[6] = Ts[1], ss[7] = Ts[2], ws
```

#### 655. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5193)

```diff
-       XC().copy(lC.position, DC.elC), XC().copy(lC.normal, DC.normal), XC().add(lC.Ry, lC.position, lC.normal), XC().copy(lC.iG, DC.position), lC.ACC = CC.Zc.zN(lC.position[0], lC.position[1], lC.position[2])
+       es().copy(fs.position, Qs.QTs), es().copy(fs.normal, Qs.normal), es().add(fs.wM, fs.position, fs.normal), es().copy(fs.pY, Qs.position), fs.nss = ss.tH.l_(fs.position[0], fs.position[1], fs.position[2])
```

#### 656. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5197-L5215` → after: `L5197-L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5197-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5197-L5215) · [Before (L5197-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5197-L5215)

```diff
-       rA = lC(2567),
-       yA = lC(40863),
-       iA = lC(38019),
-       XA = lC(38010),
-       RA = lC(2571),
-       EA = lC(2586),
-       xA = lC(38001),
-       nA = lC(37992),
-       wA = lC(2598),
-       uA = lC(5801),
-       jA = lC(37975),
-       SA = lC(2558),
-       BA = lC(4194),
-       sA = lC(2033),
-       ZA = lC(35644),
-       UA = lC(732),
- ... (3 more removed lines; see GitHub link above)
+       eK = fs(2454),
+       nK = fs(40808),
+       NK = fs(37948),
+       cK = fs(37939),
+       GK = fs(2457),
+       jK = fs(2471),
+       CK = fs(37927),
+       kK = fs(37918),
+       hK = fs(2484),
+       ZK = fs(5802),
+       LK = fs(37896),
+       dK = fs(2449),
+       tK = fs(4195),
+       JK = fs(1949),
+       rK = fs(35538),
+       uK = fs(685),
+ ... (3 more added lines; see GitHub link above)
```

#### 657. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5222` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5222) · [Before (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5222)

```diff
-           } = await Promise.all([lC.e(627), lC.e(253)]).then((() => lC(54496)));
+           } = await Promise.all([fs.e(627), fs.e(253)]).then((() => fs(54486)));
```

#### 658. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5234-L5235` → after: `L5234-L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5234-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5234-L5235) · [Before (L5234-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5234-L5235)

```diff
-                 fR: DC,
-                 ar: CC,
+                 FN: Qs,
+                 oO: ss,
```

#### 659. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5245)

```diff
-                   (0, dA.t)(CC.gpuDevice);
+                   (0, pK.s)(ss.gpuDevice);
```

#### 660. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5258) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5258)

```diff
-                   CC.gpuDevice && (0, dA.c)(CC.gpuDevice)
+                   ss.gpuDevice && (0, pK.b)(ss.gpuDevice)
```

#### 661. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5279-L5280` → after: `L5279-L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5279-L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5279-L5280) · [Before (L5279-L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5279-L5280)

```diff
-           AC = null !== (aC = null !== oC && void 0 !== oC ? oC : null === lC || void 0 === lC ? void 0 : lC.message) && void 0 !== aC ? aC : String(lC);
-         (0, MA.c)("Lite pipeline failed", new Error(`${CC}${PC?` ${PC}`:""}: ${AC} [${DC}]`))
+           Ks = null !== (ws = null !== Ts && void 0 !== Ts ? Ts : null === fs || void 0 === fs ? void 0 : fs.message) && void 0 !== ws ? ws : String(fs);
+         (0, xK.c)("Lite pipeline failed", new Error(`${ss}${Ds?` ${Ds}`:""}: ${Ks} [${Qs}]`))
```

#### 662. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5284-L5299` → after: `L5284-L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5284-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5284-L5299) · [Before (L5284-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5284-L5299)

```diff
-     var FA = lC(378),
-       JA = lC(40886),
-       OA = lC(22),
-       VA = lC(4114),
-       HA = lC(5434),
-       WA = lC(361),
-       mA = lC(35722),
-       fA = lC(157),
-       GA = lC(5302),
-       gA = lC(1980),
-       zA = lC(5442),
-       YA = lC(5430),
-       NA = lC(4048),
-       pA = lC(4156),
-       CK = lC(38221),
-       DK = lC(4057);
+     var EK = fs(349),
+       zK = fs(40821),
+       YK = fs(20),
+       gK = fs(4093),
+       bK = fs(5436),
+       WK = fs(338),
+       XK = fs(35618),
+       RK = fs(128),
+       PK = fs(5296),
+       oK = fs(1896),
+       SK = fs(5439),
+       sl = fs(5427),
+       Ql = fs(4028),
+       fl = fs(4160),
+       Tl = fs(38164),
+       wl = fs(4037);
```

#### 663. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5310` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5310) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5310)

```diff
-               } = (0, UA.n)(), AC = null === (CC = (0, GC.e)()) || void 0 === CC ? void 0 : CC.wc, KC = null === AC || void 0 === AC ? void 0 : AC.engine, LC = KC ? (0, pA.e)(KC) : null, vC = (0, WA.f)();
+               } = (0, uK.m)(), Ks = null === (ss = (0, Rs.h)()) || void 0 === ss ? void 0 : ss.jH, ls = null === Ks || void 0 === Ks ? void 0 : Ks.engine, Fs = ls ? (0, fl.f)(ls) : null, vs = (0, WK.f)();
```

#### 664. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5315-L5320` → after: `L5315-L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5315-L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5315-L5320) · [Before (L5315-L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5315-L5320)

```diff
-                 budgetBasis: (0, CK.j)(),
-                 renderBackend: AC && KC ? (0, DK.c)(AC) : null,
-                 antiAliasing: (0, pA.b)(NA.b.getRendererMsaa(), !1),
-                 pixelScale: (0, pA.r)(),
-                 canvasSizeLargest: null !== (DC = null === LC || void 0 === LC ? void 0 : LC.largest) && void 0 !== DC ? DC : null,
-                 canvasSizeSmallest: null !== (lC = null === LC || void 0 === LC ? void 0 : LC.smallest) && void 0 !== lC ? lC : null,
+                 budgetBasis: (0, Tl.f)(),
+                 renderBackend: Ks && ls ? (0, wl.b)(Ks) : null,
+                 antiAliasing: (0, fl.e)(Ql.d.getRendererMsaa(), !1),
+                 pixelScale: (0, fl.q)(),
+                 canvasSizeLargest: null !== (Qs = null === Fs || void 0 === Fs ? void 0 : Fs.largest) && void 0 !== Qs ? Qs : null,
+                 canvasSizeSmallest: null !== (fs = null === Fs || void 0 === Fs ? void 0 : Fs.smallest) && void 0 !== fs ? fs : null,
```

#### 665. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5332` → after: `L5332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5332) · [Before (L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5332)

```diff
-       (0, zA.c)(CC, DC, lC, (0, YA.c)(oC), aC)
+       (0, SK.d)(ss, Qs, fs, (0, sl.b)(Ts), ws)
```

#### 666. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5338-L5339` → after: `L5338-L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5338-L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5338-L5339) · [Before (L5338-L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5338-L5339)

```diff
-       const DC = iD.m.getItem(aK);
-       return !("number" === typeof DC && Date.now() - DC < 3e5) && CC.canRejoin() && iD.m.setItem(aK, Date.now())
+       const Qs = nQ.o.getItem(ll);
+       return !("number" === typeof Qs && Date.now() - Qs < 3e5) && ss.canRejoin() && nQ.o.setItem(ll, Date.now())
```

#### 667. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5342` → after: `L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5342) · [Before (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5342)

```diff
-       Pc(CC, DC) {
+       KH(ss, Qs) {
```

#### 668. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5351` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5351) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5351)

```diff
-         return !0 === (null === (CC = (0, GC.d)()) || void 0 === CC ? void 0 : CC.client.isConnectedToServer())
+         return !0 === (null === (ss = (0, Rs.e)()) || void 0 === ss ? void 0 : ss.client.isConnectedToServer())
```

#### 669. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5355` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5355) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5355)

```diff
-         return !0 === (null === (CC = (0, GC.d)()) || void 0 === CC ? void 0 : CC.client.isReplayMode())
+         return !0 === (null === (ss = (0, Rs.e)()) || void 0 === ss ? void 0 : ss.client.isReplayMode())
```

#### 670. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5359` → after: `L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5359) · [Before (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5359)

```diff
-         return !(0, fA.isDiscordClient)() && null !== (null !== (CC = null === (DC = (0, GC.d)().client.getConnectionInfo()) || void 0 === DC ? void 0 : DC.lobbyName) && void 0 !== CC ? CC : null)
+         return !(0, RK.isDiscordClient)() && null !== (null !== (ss = null === (Qs = (0, Rs.e)().client.getConnectionInfo()) || void 0 === Qs ? void 0 : Qs.lobbyName) && void 0 !== ss ? ss : null)
```

#### 671. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5362` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5362) · [Before (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5362)

```diff
-         (0, GA.e)(), (0, GC.d)().client.leaveGameUnwanted({
+         (0, PK.g)(), (0, Rs.e)().client.leaveGameUnwanted({
```

#### 672. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5383` → after: `L5383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5383) · [Before (L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5383)

```diff
-         return (0, gA.l)(CC)
+         return (0, oK.t)(ss)
```

#### 673. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5406)

```diff
-         this.actions.Pc(`webgl_restored_${DC}_${(0,HA.o)(CC-this.lostAt)}`, `WebGL${this.webGlVersion} context restored (${DC})`), this.lostAt = null, this.restoredAt = CC, this.clearTimers()
+         this.actions.KH(`webgl_restored_${Qs}_${(0,bK.m)(ss-this.lostAt)}`, `WebGL${this.webGlVersion} context restored (${Qs})`), this.lostAt = null, this.restoredAt = ss, this.clearTimers()
```

#### 674. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5417-L5418` → after: `L5417-L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5417-L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5417-L5418) · [Before (L5417-L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5417-L5418)

```diff
-         } = (0, HA.C)("webgl_lost", this.startedAt, CC), aC = `webgl${this.webGlVersion} ${lC} up${(0,HA.h)(CC-this.startedAt)}: ${DC}`;
-         (0, MA.c)(HA.d.WebGL2, new Error(aC)), this.actions.reportLoss(oC, `WebGL${this.webGlVersion} context lost: ${aC}`)
+         } = (0, bK.C)("webgl_lost", this.startedAt, ss), ws = `webgl${this.webGlVersion} ${fs} up${(0,bK.g)(ss-this.startedAt)}: ${Qs}`;
+         (0, xK.c)(bK.e.WebGL2, new Error(ws)), this.actions.reportLoss(Ts, `WebGL${this.webGlVersion} context lost: ${ws}`)
```

#### 675. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5448)

```diff
-         if (!this.actions.inGame()) return this.waiting || (this.waiting = !0, this.actions.Pc(`webgl_waiting_${DC}`, `WebGL${this.webGlVersion} context not restored: waiting for a game`)), this.restoreDidNotHold = !1, void this.armTimers(CC);
+         if (!this.actions.inGame()) return this.waiting || (this.waiting = !0, this.actions.KH(`webgl_waiting_${Qs}`, `WebGL${this.webGlVersion} context not restored: waiting for a game`)), this.restoreDidNotHold = !1, void this.armTimers(ss);
```

#### 676. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5450-L5452` → after: `L5450-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5450-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5450-L5452) · [Before (L5450-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5450-L5452)

```diff
-         const lC = (0, HA.o)(performance.now() - CC);
-         if (PK(this.actions)) return this.actions.Pc(`webgl_rejoin_${DC}_${lC}`, `WebGL${this.webGlVersion} context not restored: rejoining`), void this.actions.rejoin();
-         this.actions.Pc(`webgl_end_${DC}_${lC}`, `WebGL${this.webGlVersion} context not restored: game ended`), this.actions.end()
+         const fs = (0, bK.m)(performance.now() - ss);
+         if (Fl(this.actions)) return this.actions.KH(`webgl_rejoin_${Qs}_${fs}`, `WebGL${this.webGlVersion} context not restored: rejoining`), void this.actions.rejoin();
+         this.actions.KH(`webgl_end_${Qs}_${fs}`, `WebGL${this.webGlVersion} context not restored: game ended`), this.actions.end()
```

#### 677. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5460-L5462` → after: `L5460-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5460-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5460-L5462) · [Before (L5460-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5460-L5462)

```diff
-     var vK = lC(1907),
-       bK = lC(4101),
-       cK = lC(5571);
+     var al = fs(1814),
+       Bl = fs(4071),
+       Ol = fs(5572);
```

#### 678. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5474` → after: `L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5474) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5474)

```diff
-       } = CC.ar;
+       } = ss.oO;
```

#### 679. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5476-L5477` → after: `L5476-L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5476-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5476-L5477) · [Before (L5476-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5476-L5477)

```diff
-         (0, dA.d)(lC) || ((0, mA.g)(), (0, bK.s)("webgpuloss") && (0, cK.b)((CC => {
-           CC.noteWebGpuLoss("js", !0 === oC.framesRefused ? `${oC.reason} frames refused` : oC.reason, oC.message)
+         (0, pK.d)(fs) || ((0, XK.g)(), (0, Bl.o)("webgpuloss") && (0, Ol.c)((ss => {
+           ss.noteWebGpuLoss("js", !0 === Ts.framesRefused ? `${Ts.reason} frames refused` : Ts.reason, Ts.message)
```

#### 680. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5482` → after: `L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5482) · [Before (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5482)

```diff
-             AC = (0, HA.t)(!0 === lC.framesRefused, lC.message, "destroyed" === lC.reason),
+             Ks = (0, bK.q)(!0 === fs.framesRefused, fs.message, "destroyed" === fs.reason),
```

#### 681. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5487)

```diff
-           OA.e.turnOffWebGpuAfterDeviceLoss(void 0, !1, (0, FA.p)(!0 === lC.framesRefused ? "frames_refused" : lC.reason, lC.message)), LC || (kK.gaveUp = !0);
+           YK.d.turnOffWebGpuAfterDeviceLoss(void 0, !1, (0, EK.u)(!0 === fs.framesRefused ? "frames_refused" : fs.reason, fs.message)), Fs || (Ml.gaveUp = !0);
```

#### 682. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5497` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5497) · [Before (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5497)

```diff
-               detail: `${lC} ${PC} up${(0,HA.h)(aC-oC)} ${(0,HA.q)(CC.adapterInfo)}: ${DC}`,
+               detail: `${fs} ${Ds} up${(0,bK.g)(ws-Ts)} ${(0,bK.n)(ss.adapterInfo)}: ${Qs}`,
```

#### 683. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5501` → after: `L5501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5501) · [Before (L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5501)

```diff
-           if ((0, MA.c)(HA.d.WebGPU, cC), lK(cC, bC), LC) return kK.restores++, void
+           if ((0, xK.c)(bK.e.WebGPU, Hs), Dl(Hs, Us), Fs) return Ml.restores++, void
```

#### 684. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5504` → after: `L5504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5504) · [Before (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5504)

```diff
-               "no_adapter" === (0, JA.e)(DC) ? (console.warn("Lite could not be built again: no WebGPU adapter"), CC.Pc(`${oC}_restore_no_adapter`, "WebGPU device lost to the browser: no adapter to restore on", !0)) : DC instanceof vK.f ? (console.warn(DC.message), CC.Pc(`${oC}_r … [truncated]
+               "no_adapter" === (0, zK.e)(Qs) ? (console.warn("Lite could not be built again: no WebGPU adapter"), ss.KH(`${Ts}_restore_no_adapter`, "WebGPU device lost to the browser: no adapter to restore on", !0)) : Qs instanceof al.h ? (console.warn(Qs.message), ss.KH(`${Ts}_r … [truncated]
```

#### 685. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5507` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5507) · [Before (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5507)

```diff
-               (0, vK.j)(lC(), hK, "Lite was not built again in 15 s", (CC => {
+               (0, al.l)(fs(), Al, "Lite was not built again in 15 s", (ss => {
```

#### 686. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5523)

```diff
-                   CC.Pc(`${oC}_restored_${(0,HA.o)(KC-aC)}_t${(0,HA.o)(DC-KC)}`, "WebGPU device lost to the browser: restored")
+                   ss.KH(`${Ts}_restored_${(0,bK.m)(ls-ws)}_t${(0,bK.m)(Qs-ls)}`, "WebGPU device lost to the browser: restored")
```

#### 687. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5541) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5541)

```diff
-         if (!aC && !CC.replaying()) return oC || CC.Pc(`${DC}_waiting`, "WebGPU device lost to the browser: waiting for a game", !0), void setTimeout((() => {
+         if (!ws && !ss.replaying()) return Ts || ss.KH(`${Qs}_waiting`, "WebGPU device lost to the browser: waiting for a game", !0), void setTimeout((() => {
```

#### 688. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5544-L5546` → after: `L5544-L5546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5544-L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5544-L5546) · [Before (L5544-L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5544-L5546)

```diff
-         const PC = (0, HA.o)(performance.now() - lC);
-         if (aC && PK(CC)) return CC.Pc(`${DC}_rejoin_${PC}`, "WebGPU device lost to the browser: rejoining", !0), void CC.rejoin();
-         CC.Pc(`${DC}_end_${PC}`, "WebGPU device lost to the browser: game ended", !0), CC.end()
+         const Ds = (0, bK.m)(performance.now() - fs);
+         if (ws && Fl(ss)) return ss.KH(`${Qs}_rejoin_${Ds}`, "WebGPU device lost to the browser: rejoining", !0), void ss.rejoin();
+         ss.KH(`${Qs}_end_${Ds}`, "WebGPU device lost to the browser: game ended", !0), ss.end()
```

#### 689. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5570` → after: `L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5570) · [Before (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5570)

```diff
-       const DC = null === (CC = (0, GC.d)()) || void 0 === CC ? void 0 : CC.client;
+       const Qs = null === (ss = (0, Rs.e)()) || void 0 === ss ? void 0 : ss.client;
```

#### 690. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5581` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5581) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5581)

```diff
-       yC.h.zb("unrecoverableError", XK)
+       Ms.k.oU("unrecoverableError", cl)
```

#### 691. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5583-L5584` → after: `L5583-L5584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5583-L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5583-L5584) · [Before (L5583-L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5583-L5584)

```diff
-     var nK = lC(40513),
-       wK = lC(38541);
+     var kl = fs(40450),
+       hl = fs(38494);
```

#### 692. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5616)

```diff
-         bZ: function(DC, lC) {
+         zC: function(Qs, fs) {
```

#### 693. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5621` → after: `L5621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5621) · [Before (L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5621)

```diff
-                 lC.pose = DC, oC && XC().set(lC.meshOffset, oC[0], oC[1], oC[2]), aC && CC.bloxd.removeFromEyeHeightCache(lC.UH)
+                 fs.pose = Qs, Ts && es().set(fs.meshOffset, Ts[0], Ts[1], Ts[2]), ws && ss.bloxd.removeFromEyeHeightCache(fs.tV)
```

#### 694. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5624` → after: `L5624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5624) · [Before (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5624)

```diff
-                 XC().set(lC.meshOffset, DC, oC, aC), PC && CC.bloxd.removeFromEyeHeightCache(lC.UH)
+                 es().set(fs.meshOffset, Qs, Ts, ws), Ds && ss.bloxd.removeFromEyeHeightCache(fs.tV)
```

#### 695. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5626` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5626) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5626)

```diff
-                 lC.crouching !== DC && (lC.crouching = DC, CC.bloxd.removeFromEyeHeightCache(lC.UH))
+                 fs.crouching !== Qs && (fs.crouching = Qs, ss.bloxd.removeFromEyeHeightCache(fs.tV))
```

#### 696. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5628` → after: `L5628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5628) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5628)

```diff
-                 DC === CC.GV && (lC.armSwinging = !0, lC._armSwungLastTick = !0, lC._renderTickSinceSwing = !1, lC._tickSinceSwing = !1)
+                 Qs === ss.qm && (fs.armSwinging = !0, fs._armSwungLastTick = !0, fs._renderTickSinceSwing = !1, fs._tickSinceSwing = !1)
```

#### 697. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5632` → after: `L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5632) · [Before (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5632)

```diff
-         VJ: null,
+         Bx: null,
```

#### 698. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5634` → after: `L5634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5634) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5634)

```diff
-           for (const oC of lC) oC.UH === CC.GV && (!oC._armSwungLastTick && oC._tickSinceSwing && oC._renderTickSinceSwing && (oC.armSwinging = !1), oC._tickSinceSwing = !0, oC._armSwungLastTick = !1, oC.hitInPrevTick = !1)
+           for (const Ts of fs) Ts.tV === ss.qm && (!Ts._armSwungLastTick && Ts._tickSinceSwing && Ts._renderTickSinceSwing && (Ts.armSwinging = !1), Ts._tickSinceSwing = !0, Ts._armSwungLastTick = !1, Ts.hitInPrevTick = !1)
```

#### 699. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5636-L5637` → after: `L5636-L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5636-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5636-L5637) · [Before (L5636-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5636-L5637)

```diff
-         xZ: function(DC, lC) {
-           for (const oC of lC) oC.UH === CC.GV && (oC._renderTickSinceSwing = !0)
+         gC: function(Qs, fs) {
+           for (const Ts of fs) Ts.tV === ss.qm && (Ts._renderTickSinceSwing = !0)
```

#### 700. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5641-L5642` → after: `L5641-L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5641-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5641-L5642) · [Before (L5641-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5641-L5642)

```diff
-     var jK = lC(40268),
-       SK = lC(40084);
+     var Ll = fs(40214),
+       dl = fs(40008);
```

#### 701. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5655-L5656` → after: `L5655-L5656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5655-L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5655-L5656) · [Before (L5655-L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5655-L5656)

```diff
-         bZ: function(DC, lC) {
-           if (lC.inventory || (lC.inventory = new SK.d(CC, lC, eC.u)), !lC.opWrapper) {
+         zC: function(Qs, fs) {
+           if (fs.inventory || (fs.inventory = new dl.d(ss, fs, qs.w)), !fs.opWrapper) {
```

#### 702. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5660` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5660) · [Before (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5660)

```diff
-             lC.opWrapper = new jK.e(CC, lC.inventory, {
+             fs.opWrapper = new Ll.d(ss, fs.inventory, {
```

#### 703. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5665` → after: `L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5665) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5665)

```diff
-         VJ: null,
+         Bx: null,
```

#### 704. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5679` → after: `L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5679) · [Before (L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5679)

```diff
-           uD: !1,
+           JQ: !1,
```

#### 705. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5685-L5688` → after: `L5685-L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5685-L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5685-L5688) · [Before (L5685-L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5685-L5688)

```diff
-     var ZK = lC(4159),
-       UK = lC(40882),
-       TK = lC(152),
-       dK = lC(326);
+     var rl = fs(4169),
+       ul = fs(40817),
+       Il = fs(125),
+       pl = fs(295);
```

#### 706. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5803-L5804` → after: `L5803-L5804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5803-L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5803-L5804) · [Before (L5803-L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5803-L5804)

```diff
-         let hC = function(CC, DC) {
-           return !0 === (null === CC || void 0 === CC ? void 0 : CC[GP.i]) ? "terrain" : !0 === (null === CC || void 0 === CC ? void 0 : CC[So.q]) ? "objectBlocks" : !0 === (null === CC || void 0 === CC ? void 0 : CC[So.y]) ? "textPlanes" : -1 === DC ? "sky" : "other"
+         let as = function(ss, Qs) {
+           return !0 === (null === ss || void 0 === ss ? void 0 : ss[PD.o]) ? "terrain" : !0 === (null === ss || void 0 === ss ? void 0 : ss[dT.w]) ? "objectBlocks" : !0 === (null === ss || void 0 === ss ? void 0 : ss[dT.F]) ? "textPlanes" : -1 === Qs ? "sky" : "other"
```

#### 707. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5806` → after: `L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5806) · [Before (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5806)

```diff
-         "other" === hC && cC.boC && (hC = "entityParts");
+         "other" === as && Hs.dTs && (as = "entityParts");
```

#### 708. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5808` → after: `L5808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5808) · [Before (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5808)

```diff
-             return "terrain" === CC ? lC ? `${null===oC||void 0===oC?void 0:oC[GP.d]}:${null===oC||void 0===oC?void 0:oC[GP.e]}` : "(all)" : "textPlanes" === CC ? "(all)" : "objectBlocks" === CC || "entityParts" === CC ? DC : (aC = DC).split(/[|:#]/)[0].replace(/\d+$/, "") || aC;
+             return "terrain" === ss ? fs ? `${null===Ts||void 0===Ts?void 0:Ts[PD.g]}:${null===Ts||void 0===Ts?void 0:Ts[PD.k]}` : "(all)" : "textPlanes" === ss ? "(all)" : "objectBlocks" === ss || "entityParts" === ss ? Qs : (ws = Qs).split(/[|:#]/)[0].replace(/\d+$/, "") || ws;
```

#### 709. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5810-L5811` → after: `L5810-L5811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5810-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5810-L5811) · [Before (L5810-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5810-L5811)

```diff
-           }(hC, CC.name, DC, bC),
-           QC = `${hC}\0${kC}`;
+           }(as, ss.name, Qs, Us),
+           Os = `${as}\0${Bs}`;
```

#### 710. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5814` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5814) · [Before (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5814)

```diff
-           category: hC,
+           category: as,
```

#### 711. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5822-L5825` → after: `L5822-L5825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5822-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5822-L5825) · [Before (L5822-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5822-L5825)

```diff
-         const yC = null !== (aC = cC.ADC) && void 0 !== aC ? aC : 0;
-         if (rC.draws++, rC.instances += yC, AC[hC].draws++, AC[hC].instances += yC, "depthOnly" !== lC && rC[lC]++, "terrain" === hC) {
-           vC++, KC.add(`${null===bC||void 0===bC?void 0:bC[GP.d]}:${null===bC||void 0===bC?void 0:bC[GP.e]}`);
-           const CC = null === bC || void 0 === bC ? void 0 : bC[So.r];
+         const Ms = null !== (ws = Hs.CQs) && void 0 !== ws ? ws : 0;
+         if (As.draws++, As.instances += Ms, Ks[as].draws++, Ks[as].instances += Ms, "depthOnly" !== fs && As[fs]++, "terrain" === as) {
+           vs++, ls.add(`${null===Us||void 0===Us?void 0:Us[PD.g]}:${null===Us||void 0===Us?void 0:Us[PD.k]}`);
+           const ss = null === Us || void 0 === Us ? void 0 : Us[dT.x];
```

#### 712. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5827` → after: `L5827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5827) · [Before (L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5827)

```diff
-           if (CC) LC.set(CC, (null !== (iC = LC.get(CC)) && void 0 !== iC ? iC : 0) + 1)
+           if (ss) Fs.set(ss, (null !== (ys = Fs.get(ss)) && void 0 !== ys ? ys : 0) + 1)
```

#### 713. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5844` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5844) · [Before (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5844)

```diff
-       return (0, DK.i)(CC.wc).backendName
+       return (0, wl.f)(ss.jH).backendName
```

#### 714. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5871` → after: `L5871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5871) · [Before (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5871)

```diff
-       return null !== (DC = null === (lC = CC.wc.ar) || void 0 === lC ? void 0 : lC.CDC) && void 0 !== DC ? DC : null
+       return null !== (Qs = null === (fs = ss.jH.oO) || void 0 === fs ? void 0 : fs.eQs) && void 0 !== Qs ? Qs : null
```

#### 715. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5876` → after: `L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5876) · [Before (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5876)

```diff
-       return null !== (DC = null === (lC = CC.wc.ar) || void 0 === lC ? void 0 : lC.modelMeshes) && void 0 !== DC ? DC : null
+       return null !== (Qs = null === (fs = ss.jH.oO) || void 0 === fs ? void 0 : fs.modelMeshes) && void 0 !== Qs ? Qs : null
```

#### 716. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5881` → after: `L5881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5881) · [Before (L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5881)

```diff
-       return CC.wc.YV().getActiveMeshes().length + (null !== (DC = null === (lC = HK(CC)) || void 0 === lC ? void 0 : lC.drawStats().selected) && void 0 !== DC ? DC : 0) + (null !== (oC = null === (aC = WK(CC)) || void 0 === aC ? void 0 : aC.selectedCount) && void 0 !== oC ? oC : … [truncated]
+       return ss.jH.Rm().getActiveMeshes().length + (null !== (Qs = null === (fs = bl(ss)) || void 0 === fs ? void 0 : fs.drawStats().selected) && void 0 !== Qs ? Qs : 0) + (null !== (Ts = null === (ws = Wl(ss)) || void 0 === ws ? void 0 : ws.selectedCount) && void 0 !== Ts ? Ts : … [truncated]
```

#### 717. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5885-L5886` → after: `L5885-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5885-L5886) · [Before (L5885-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5885-L5886)

```diff
-       const DC = CC.wc.YV(),
-         lC = IK(CC.wc.engine),
+       const Qs = ss.jH.Rm(),
+         fs = ql(ss.jH.engine),
```

#### 718. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5900` → after: `L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5900) · [Before (L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5900)

```diff
-         return null !== (CC = (0, TA.t)(JK)) && void 0 !== CC && CC
+         return null !== (ss = (0, IK.r)(zl)) && void 0 !== ss && ss
```

#### 719. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5902` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5902) · [Before (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5902)

```diff
-       DC && !CC.wc.ar && function(CC) {
+       Qs && !ss.jH.oO && function(ss) {
```

#### 720. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5931` → after: `L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5931) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5931)

```diff
-       }(CC.wc.engine);
+       }(ss.jH.engine);
```

#### 721. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5936` → after: `L5936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5936) · [Before (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5936)

```diff
-         const aC = FK(CC.wc.YV(), null !== (DC = oC.terrainByChunk) && void 0 !== DC && DC, HK(CC), WK(CC));
+         const ws = El(ss.jH.Rm(), null !== (Qs = Ts.terrainByChunk) && void 0 !== Qs && Qs, bl(ss), Wl(ss));
```

#### 722. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5941-L5943` → after: `L5941-L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5941-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5941-L5943) · [Before (L5941-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5941-L5943)

```diff
-           } = DC, AC = null === lC.residual ? "not counted (?drawcalls=1)" : `${lC.residual>=0?"+":""}${lC.residual}`;
-           console.info(`${lC.backend} \xb7 ${DC.dispatched.total} dispatched \xb7 ${lC.activeMeshes} active meshes \xb7 residual ${AC}`), console.table(DC.rows.slice(0, oC));
-           const KC = CC.er.TDC.length,
+           } = Qs, Ks = null === fs.residual ? "not counted (?drawcalls=1)" : `${fs.residual>=0?"+":""}${fs.residual}`;
+           console.info(`${fs.backend} \xb7 ${Qs.dispatched.total} dispatched \xb7 ${fs.activeMeshes} active meshes \xb7 residual ${Ks}`), console.table(Qs.rows.slice(0, Ts));
+           const ls = ss.LA.RQs.length,
```

#### 723. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5945-L5946` → after: `L5945-L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5945-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5945-L5946) · [Before (L5945-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5945-L5946)

```diff
-           console.info([`terrain      ${aC.meshes} meshes \xb7 ${aC.chunkColumns} chunk columns \xb7 ${aC.octreeBlocks} octree blocks \xb7 max ${aC.maxMeshesPerOctreeBlock}/block \xb7 ${LC} meshes/block`, `objectBlocks ${PC.objectBlocks.draws} of ${KC} base meshes drawn \xb7 ${PC … [truncated]
-         }(CC, aC, fK(CC), null !== (lC = oC.limit) && void 0 !== lC ? lC : 20), aC
+           console.info([`terrain      ${ws.meshes} meshes \xb7 ${ws.chunkColumns} chunk columns \xb7 ${ws.octreeBlocks} octree blocks \xb7 max ${ws.maxMeshesPerOctreeBlock}/block \xb7 ${Fs} meshes/block`, `objectBlocks ${Ds.objectBlocks.draws} of ${ls} base meshes drawn \xb7 ${Ds … [truncated]
+         }(ss, ws, Rl(ss), null !== (fs = Ts.limit) && void 0 !== fs ? fs : 20), ws
```

#### 724. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5955` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5955) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5955)

```diff
-             vC = null !== (oC = null === (aC = IK(CC.wc.engine)) || void 0 === aC ? void 0 : aC.draws) && void 0 !== oC ? oC : 0;
+             vs = null !== (Ts = null === (ws = ql(ss.jH.engine)) || void 0 === ws ? void 0 : ws.draws) && void 0 !== Ts ? Ts : 0;
```

#### 725. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5957-L5958` → after: `L5957-L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5957-L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5957-L5958) · [Before (L5957-L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5957-L5958)

```diff
-             LC++, PC.add(tK(CC.wc.YV(), HK(CC), WK(CC)).total), KC.add(mK(CC));
-             const DC = IK(CC.wc.engine);
+             Fs++, Ds.add(Vl(ss.jH.Rm(), bl(ss), Wl(ss)).total), ls.add(Xl(ss));
+             const Qs = ql(ss.jH.engine);
```

#### 726. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5970` → after: `L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5970) · [Before (L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5970)

```diff
-             0 === oC.frames && console.warn(`drawCalls.watch(${DC}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${DC}) over ${oC.frames} frames on ${oC.backend}`, oC), lC(oC)
+             0 === Ts.frames && console.warn(`drawCalls.watch(${Qs}) saw no frames - the tab was hidden or noa was paused. Nothing measured.`), console.info(`drawCalls.watch(${Qs}) over ${Ts.frames} frames on ${Ts.backend}`, Ts), fs(Ts)
```

#### 727. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5973` → after: `L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5973) · [Before (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5973)

```diff
-       }, window.drawCalls = lC, GC.g.drawCallDebugEntries = () => function(CC) {
+       }, window.drawCalls = fs, Rs.j.drawCallDebugEntries = () => function(ss) {
```

#### 728. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5979` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5979) · [Before (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5979)

```diff
-         } = FK(CC.wc.YV(), !1, HK(CC), WK(CC)), {
+         } = El(ss.jH.Rm(), !1, bl(ss), Wl(ss)), {
```

#### 729. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5984` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5984) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5984)

```diff
-         } = fK(CC), cC = null === (DC = CC.wc.ar) || void 0 === DC || null === (lC = DC.terrain) || void 0 === lC ? void 0 : lC.drawStats(), hC = null === (oC = HK(CC)) || void 0 === oC ? void 0 : oC.drawStats(), kC = Object.entries(aC.byGroup).map((CC => {
+         } = Rl(ss), Hs = null === (Qs = ss.jH.oO) || void 0 === Qs || null === (fs = Qs.terrain) || void 0 === fs ? void 0 : fs.drawStats(), as = null === (Ts = bl(ss)) || void 0 === Ts ? void 0 : Ts.drawStats(), Bs = Object.entries(ws.byGroup).map((ss => {
```

#### 730. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5986` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5986) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5986)

```diff
-           return `${DC}:${lC.total}`
+           return `${Qs}:${fs.total}`
```

#### 731. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5993` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5993) · [Before (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5993)

```diff
-           value: `${aC.total}`
+           value: `${ws.total}`
```

#### 732. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L5996` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L5996) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L5996)

```diff
-           value: `${aC.opaque} / ${aC.alphaTest} / ${aC.transparent}`
+           value: `${ws.opaque} / ${ws.alphaTest} / ${ws.transparent}`
```

#### 733. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6002` → after: `L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6002) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6002)

```diff
-           value: `${cC.drawn} of ${cC.loaded} meshes (${KC})`
+           value: `${Hs.drawn} of ${Hs.loaded} meshes (${ls})`
```

#### 734. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6005` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6005) · [Before (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6005)

```diff
-           value: `${PC.meshes} (${PC.chunkColumns} chunks, ${PC.octreeBlocks} blocks, max ${PC.maxMeshesPerOctreeBlock})`
+           value: `${Ds.meshes} (${Ds.chunkColumns} chunks, ${Ds.octreeBlocks} blocks, max ${Ds.maxMeshesPerOctreeBlock})`
```

#### 735. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6008` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6008) · [Before (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6008)

```diff
-           value: `${AC.objectBlocks.draws} (${AC.objectBlocks.instances} inst)`
+           value: `${Ks.objectBlocks.draws} (${Ks.objectBlocks.instances} inst)`
```

#### 736. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6011-L6012` → after: `L6011-L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6011-L6012) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6011-L6012)

```diff
-           value: `${AC.entityParts.draws} / ${AC.textPlanes.draws}`
-         }, ...hC ? [{
+           value: `${Ks.entityParts.draws} / ${Ks.textPlanes.draws}`
+         }, ...as ? [{
```

#### 737. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6014` → after: `L6014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6014) · [Before (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6014)

```diff
-           value: `${hC.drawn} draws of ${hC.eK} meshes (${KC})`
+           value: `${as.drawn} draws of ${as.Vl} meshes (${ls})`
```

#### 738. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6017)

```diff
-           value: `${AC.sky.draws} / ${AC.other.draws}`
+           value: `${Ks.sky.draws} / ${Ks.other.draws}`
```

#### 739. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6020` → after: `L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6020) · [Before (L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6020)

```diff
-           value: `${LC}`
+           value: `${Fs}`
```

#### 740. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6023` → after: `L6023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6023) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6023)

```diff
-           value: vC ? `${vC.lastFrameDraws} (${bC} residual)` : "- (?drawcalls=1)"
+           value: vs ? `${vs.lastFrameDraws} (${Us} residual)` : "- (?drawcalls=1)"
```

#### 741. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6025-L6036` → after: `L6025-L6036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6025-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6025-L6036) · [Before (L6025-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6025-L6036)

```diff
-       }(CC), DC && console.info(`Draw call counting on via ?${JK}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
-     }
-     var gK = lC(39707),
-       zK = lC(40459),
-       YK = lC(39840),
-       NK = lC(40898),
-       pK = lC(40903),
-       CL = lC(39845),
-       DL = lC(40905),
-       lL = lC(40913),
-       oL = lC(39126);
-     var aL = lC(2656);
+       }(ss), Qs && console.info(`Draw call counting on via ?${zl}=1; call drawCalls(), drawCalls.why() or drawCalls.watch(10).`)
+     }
+     var ol = fs(39640),
+       Sl = fs(40397),
+       sF = fs(39754),
+       QF = fs(40843),
+       fF = fs(40852),
+       TF = fs(39756),
+       wF = fs(40860),
+       DF = fs(40864),
+       KF = fs(39036);
+     var lF = fs(2536);
```

#### 742. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6038` → after: `L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6038) · [Before (L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6038)

```diff
-     var AL = lC(40938);
+     var vF = fs(40888);
```

#### 743. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6041` → after: `L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6041) · [Before (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6041)

```diff
-       const DC = CC.wc.YV();
+       const Qs = ss.jH.Rm();
```

#### 744. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6045-L6046` → after: `L6045-L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6045-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6045-L6046) · [Before (L6045-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6045-L6046)

```diff
-             iZ: lC
-           } = CC, oC = lC.ZH(lC.names.pB), aC = lC.ZH("lineToEntity");
+             YC: fs
+           } = ss, Ts = fs.hV(fs.names.mC), ws = fs.hV("lineToEntity");
```

#### 745. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6048-L6050` → after: `L6048-L6050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6048-L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6048-L6050) · [Before (L6048-L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6048-L6050)

```diff
-             if (!(0, CL.chainSkipsSmoothing)(CC, PC.XQ)) continue;
-             const oC = lC.YlC(PC.UH);
-             null === (null === oC || void 0 === oC ? void 0 : oC.iH) && (0, CL.meshOnScreen)(oC.mesh, DC) && (0, CL.catchUpSkippedSmoothing)(CC, PC.XQ)
+             if (!(0, TF.chainSkipsSmoothing)(ss, Ds.aO)) continue;
+             const Ts = fs.MTs(Ds.tV);
+             null === (null === Ts || void 0 === Ts ? void 0 : Ts.lV) && (0, TF.meshOnScreen)(Ts.mesh, Qs) && (0, TF.catchUpSkippedSmoothing)(ss, Ds.aO)
```

#### 746. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6052` → after: `L6052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6052) · [Before (L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6052)

```diff
-           for (const PC of aC)((0, CL.chainSkipsSmoothing)(CC, PC.UH) || (0, CL.chainSkipsSmoothing)(CC, PC._targetEId)) && (0, CL.meshOnScreen)(PC._line, DC) && ((0, CL.catchUpSkippedSmoothing)(CC, PC.UH), (0, CL.catchUpSkippedSmoothing)(CC, PC._targetEId), (0, AL.updateLineTran … [truncated]
+           for (const Ds of ws)((0, TF.chainSkipsSmoothing)(ss, Ds.tV) || (0, TF.chainSkipsSmoothing)(ss, Ds._targetEId)) && (0, TF.meshOnScreen)(Ds._line, Qs) && ((0, TF.catchUpSkippedSmoothing)(ss, Ds.tV), (0, TF.catchUpSkippedSmoothing)(ss, Ds._targetEId), (0, vF.updateLineTran … [truncated]
```

#### 747. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6056-L6060` → after: `L6056-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6056-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6056-L6060) · [Before (L6056-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6056-L6060)

```diff
-     var LL = lC(39893),
-       vL = lC(1920),
-       bL = lC(39776),
-       cL = lC(2238),
-       hL = lC(35755);
+     var HF = fs(39795),
+       aF = fs(1826),
+       BF = fs(39702),
+       OF = fs(2169),
+       AF = fs(35648);
```

#### 748. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6064` → after: `L6064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6064) · [Before (L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6064)

```diff
-       CC.wc.EoC = CC => {
+       ss.jH.ETs = ss => {
```

#### 749. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6066) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6066)

```diff
-         DC && (0, nC.Q)(CC), (0, VC.d)(CC), DC && (0, nC.l)(CC)
+         Qs && (0, Gs.G)(ss), (0, Ys.d)(ss), Qs && (0, Gs.p)(ss)
```

#### 750. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6068` → after: `L6068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6068) · [Before (L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6068)

```diff
-         vx: cL.d.values
+         aG: OF.b.values
```

#### 751. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6070-L6073` → after: `L6070-L6073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6070-L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6070-L6073) · [Before (L6070-L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6070-L6073)

```diff
-       let oC = CC.Ei;
-       cL.d.subscribe("blockReach", (() => {
-           const DC = CC.bloxd.getBlockReach(CC.GV);
-           CC.Ei === oC && (CC.Ei = DC), oC = DC
+       let Ts = ss.ly;
+       OF.b.subscribe("blockReach", (() => {
+           const Qs = ss.bloxd.getBlockReach(ss.qm);
+           ss.ly === Ts && (ss.ly = Qs), Ts = Qs
```

#### 752. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6076-L6078` → after: `L6076-L6078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6076-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6076-L6078) · [Before (L6076-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6076-L6078)

```diff
-           for (const lC of [nK.e, uK, BK, sK]) {
-             const DC = CC.iZ.noC(lC(CC));
-             CC.iZ.names[DC] = DC
+           for (const fs of [kl.d, Zl, tl, Jl]) {
+             const Qs = ss.YC.YTs(fs(ss));
+             ss.YC.names[Qs] = Qs
```

#### 753. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6082-L6084` → after: `L6082-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6082-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6082-L6084) · [Before (L6082-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6082-L6084)

```diff
-             const DC = null !== (CC = yC.h.BX.playerKilled > 1 ? 1 : void 0) && void 0 !== CC ? CC : 5;
-             (0, qC.sendColyMessage)(aL.Jg, {
-               JA: DC
+             const Qs = null !== (ss = Ms.k.jy.playerKilled > 1 ? 1 : void 0) && void 0 !== ss ? ss : 5;
+             (0, ms.sendColyMessage)(lF.eg, {
+               gK: Qs
```

#### 754. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6087` → after: `L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6087) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6087)

```diff
-           const DC = lC(40945);
+           const Qs = fs(40895);
```

#### 755. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6090)

```diff
-             if (oC.default && (oC = oC.default), "function" !== typeof oC) throw new Error(`components/${lC.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
+             if (Ts.default && (Ts = Ts.default), "function" !== typeof Ts) throw new Error(`components/${fs.replace(/^\.\//,"")} is under components/ but does not export a component factory - move it elsewhere`);
```

#### 756. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6092-L6093` → after: `L6092-L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6092-L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6092-L6093) · [Before (L6092-L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6092-L6093)

```diff
-               PC = CC.iZ.noC(aC);
-             CC.iZ.names[PC] = PC
+               Ds = ss.YC.YTs(ws);
+             ss.YC.names[Ds] = Ds
```

#### 757. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6096` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6096) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6096)

```diff
-             iZ: oC
+             YC: Ts
```

#### 758. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6098-L6100` → after: `L6098-L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6098-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6098-L6100) · [Before (L6098-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6098-L6100)

```diff
-           oC.XoC = oC.loC("genericLifeform"), oC.woC = oC.loC("genericLifeformState");
-           const aC = oC.loC("qB");
-           oC.uoC = aC, oC.joC = CC => {
+           Ts.mTs = Ts.cTs("genericLifeform"), Ts.gTs = Ts.cTs("genericLifeformState");
+           const ws = Ts.cTs("uC");
+           Ts.bTs = ws, Ts.WTs = ss => {
```

#### 759. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6102-L6105` → after: `L6102-L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6102-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6102-L6105) · [Before (L6102-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6102-L6105)

```diff
-             return null === (DC = aC(CC)) || void 0 === DC ? void 0 : DC.qB
-           }, oC.SoC = oC.loC("entityName"), oC.BoC = oC.loC("humanoidMesh"), oC.soC = oC.loC("fourLeggedMesh"), oC.ZoC = oC.loC("proximityFade");
-           const PC = oC.loC("movementInputs");
-           oC.UoC = () => PC(CC.GV)
+             return null === (Qs = ws(ss)) || void 0 === Qs ? void 0 : Qs.uC
+           }, Ts.XTs = Ts.cTs("entityName"), Ts.RTs = Ts.cTs("humanoidMesh"), Ts.PTs = Ts.cTs("fourLeggedMesh"), Ts.oTs = Ts.cTs("proximityFade");
+           const Ds = Ts.cTs("movementInputs");
+           Ts.STs = () => Ds(ss.qm)
```

#### 760. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6108` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6108) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6108)

```diff
-           CC.wc.kH.onCatchUpCulled = (DC, lC) => {
+           ss.jH.KV.onCatchUpCulled = (Qs, fs) => {
```

#### 761. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6111-L6113` → after: `L6111-L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6111-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6111-L6113) · [Before (L6111-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6111-L6113)

```diff
-               if ((0, CL.catchUpSkippedSmoothing)(CC, DC), (null === (oC = CC.iZ.getState(DC, CC.iZ.names.Bc)) || void 0 === oC ? void 0 : oC._thinObjectId) === lC) return;
-               (0, DL.catchUpAutoRotate)(CC, DC, lC), (0, gK.getCaughtUpMeshRotation)(CC, DC), (0, YK.catchUpWalkingState)(CC, DC), (0, NK.catchUpHumanoidPose)(CC, DC), (0, pK.catchUpFourLeggedPose)(CC, DC), null === (aC = CC.iZ.getState(DC, "animator")) || void 0 === aC || aC.cat … [truncated]
-               const PC = CC.iZ.XoC(DC);
+               if ((0, TF.catchUpSkippedSmoothing)(ss, Qs), (null === (Ts = ss.YC.getState(Qs, ss.YC.names.ZH)) || void 0 === Ts ? void 0 : Ts._thinObjectId) === fs) return;
+               (0, wF.catchUpAutoRotate)(ss, Qs, fs), (0, ol.getCaughtUpMeshRotation)(ss, Qs), (0, sF.catchUpWalkingState)(ss, Qs), (0, QF.catchUpHumanoidPose)(ss, Qs), (0, fF.catchUpFourLeggedPose)(ss, Qs), null === (ws = ss.YC.getState(Qs, "animator")) || void 0 === ws || ws.cat … [truncated]
+               const Ds = ss.YC.mTs(Qs);
```

#### 762. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6119` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6119) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6119)

```diff
-           CC.AlC = DC => 0 !== DC && !CC.Kc.nCC(DC), (0, mD.f)(CC.AlC);
+           ss.jfs = Qs => 0 !== Qs && !ss.FH.mss(Qs), (0, WQ.c)(ss.jfs);
```

#### 763. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6121)

```diff
-             iZ: DC
+             YC: Qs
```

#### 764. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6123-L6125` → after: `L6123-L6125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6123-L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6123-L6125) · [Before (L6123-L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6123-L6125)

```diff
-           DC.qlC = DC.loC("movement"), DC.ooC = DC.loC("moveState");
-           const lC = DC.loC("inventory");
-           DC.aoC = lC, DC.PoC = CC => {
+           Qs.fTs = Qs.cTs("movement"), Qs.GTs = Qs.cTs("moveState");
+           const fs = Qs.cTs("inventory");
+           Qs.jTs = fs, Qs.CTs = ss => {
```

#### 765. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6128-L6129` → after: `L6128-L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6128-L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6128-L6129) · [Before (L6128-L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6128-L6129)

```diff
-           }, DC.AoC = CC => lC(CC).opWrapper, DC.KoC = DC.LoC("inventory")
-         }(CC), CC.klC = (DC, lC, oC, aC) => CC.AlC(DC) && (CC.Kc.pN(DC) || CC.Zc.ElC(lC, oC, aC)),
+           }, Qs.kTs = ss => fs(ss).opWrapper, Qs.hTs = Qs.ZTs("inventory")
+         }(ss), ss.dfs = (Qs, fs, Ts, ws) => ss.jfs(Qs) && (ss.FH.F_(Qs) || ss.tH.xfs(fs, Ts, ws)),
```

#### 766. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6134-L6137` → after: `L6134-L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6134-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6134-L6137) · [Before (L6134-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6134-L6137)

```diff
-             } = CC.wc,
-             oC = (0, UK.f)(DC),
-             aC = new ZK.c(oC, (() => {
-               CC.wc.resize()
+             } = ss.jH,
+             Ts = (0, ul.e)(Qs),
+             ws = new rl.b(Ts, (() => {
+               ss.jH.resize()
```

#### 767. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6143-L6144` → after: `L6143-L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6143-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6143-L6144) · [Before (L6143-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6143-L6144)

```diff
-             } = OA.e.get("clientEscMenuOptions");
-             DC.style.imageRendering = (0, ZK.K)((0, ZK.w)(PC));
+             } = YK.d.get("clientEscMenuOptions");
+             Qs.style.imageRendering = (0, rl.Q)((0, rl.w)(Ds));
```

#### 768. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6146` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6146) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6146)

```diff
-               const CC = (0, UK.b)(oC, aC);
+               const ss = (0, ul.c)(Ts, ws);
```

#### 769. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6150` → after: `L6150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6150) · [Before (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6150)

```diff
-                   DC.style.width = `${CC.width}px`, DC.style.height = `${CC.height}px`
+                   Qs.style.width = `${ss.width}px`, Qs.style.height = `${ss.height}px`
```

#### 770. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6155` → after: `L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6155) · [Before (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6155)

```diff
-             CC.wc.resize = AC, CC.container.eZ.aE = AC, AC()
+             ss.jH.resize = Ks, ss.container.Fk.hN = Ks, Ks()
```

#### 771. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6158-L6161` → after: `L6158-L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6158-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6158-L6161) · [Before (L6158-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6158-L6161)

```diff
-             CC.wc.resize()
-           })), (0, dK.k)((() => {
-             CC.wc.resize()
-           })), PC(), yC.h.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
+             ss.jH.resize()
+           })), (0, pl.n)((() => {
+             ss.jH.resize()
+           })), Ds(), Ms.k.subscribe("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 772. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6164-L6174` → after: `L6164-L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6164-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6164-L6174) · [Before (L6164-L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6164-L6174)

```diff
-         }(CC), (0, vL.o)(CC.inputs);
-       const aC = CC.wc.engine.getInfo();
-       (0, MC.seedGpuVendor)(aC.vendor), "webgl2" === (0, DK.e)() && (0, TK.H)(aC.vendor, aC.renderer), GK(CC), (0, LL.B)(CC), null === (DC = bL.b.noaReady) || void 0 === DC || DC.call(bL.b, CC)
-     }
-     var QL = lC(5733),
-       rL = lC(39785),
-       yL = lC(39782),
-       iL = lC(41082),
-       XL = lC(39772),
-       RL = lC(39790),
-       EL = lC(41175);
+         }(ss), (0, aF.k)(ss.inputs);
+       const ws = ss.jH.engine.getInfo();
+       (0, ps.seedGpuVendor)(ws.vendor), "webgl2" === (0, wl.c)() && (0, Il.E)(ws.vendor, ws.renderer), Pl(ss), (0, HF.K)(ss), null === (Qs = BF.d.noaReady) || void 0 === Qs || Qs.call(BF.d, ss)
+     }
+     var yF = fs(5750),
+       eF = fs(39716),
+       nF = fs(39710),
+       NF = fs(41044),
+       cF = fs(39700),
+       GF = fs(39722),
+       jF = fs(41138);
```

#### 773. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6176-L6177` → after: `L6176-L6177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6176-L6177) · [Before (L6176-L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6176-L6177)

```diff
-     yC.h.subscribe("noaTick", (() => {
-       Date.now() - xL > 9200 && ((0, qC.sendColyMessage)(aL.Pg, (0, tC.f)(), !0), xL = Date.now())
+     Ms.k.subscribe("noaTick", (() => {
+       Date.now() - CF > 9200 && ((0, ms.sendColyMessage)(lF.qg, (0, is.d)(), !0), CF = Date.now())
```

#### 774. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6179-L6187` → after: `L6179-L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6179-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6179-L6187) · [Before (L6179-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6179-L6187)

```diff
-     var nL = lC(41214),
-       wL = lC(789),
-       uL = lC(38471),
-       jL = lC(4249),
-       SL = lC(40196),
-       BL = lC(39235),
-       sL = lC(40261),
-       ZL = lC(39683),
-       UL = lC(41217);
+     var kF = fs(41186),
+       hF = fs(742),
+       ZF = fs(38428),
+       LF = fs(4248),
+       dF = fs(40130),
+       tF = fs(39139),
+       JF = fs(40211),
+       rF = fs(39604),
+       uF = fs(41192);
```

#### 775. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6190` → after: `L6190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6190) · [Before (L6190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6190)

```diff
-         this.Zc = CC, this.seen = new WeakMap, this.lastToken = 0
+         this.tH = ss, this.seen = new WeakMap, this.lastToken = 0
```

#### 776. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6193` → after: `L6193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6193) · [Before (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6193)

```diff
-         const oC = this.Zc.wr.ur(CC, DC, lC);
+         const Ts = this.tH.AA.MA(ss, Qs, fs);
```

#### 777. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6199` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6199) · [Before (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6199)

```diff
-             voxelVersion: oC.pQ,
+             voxelVersion: Ts.WO,
```

#### 778. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6203` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6203) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6203)

```diff
-         return aC.voxelVersion !== oC.pQ && (aC.voxelVersion = oC.pQ, aC.token = ++this.lastToken), aC.token
+         return ws.voxelVersion !== Ts.WO && (ws.voxelVersion = Ts.WO, ws.token = ++this.lastToken), ws.token
```

#### 779. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6206-L6207` → after: `L6206-L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6206-L6207) · [Before (L6206-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6206-L6207)

```diff
-         const vC = this.Zc.wr;
-         (0, UL.c)(((CC, DC, lC) => vC.ur(CC, DC, lC)), 65535, CC, DC, lC, oC, aC, PC, AC, KC, LC)
+         const vs = this.tH.AA;
+         (0, uF.d)(((ss, Qs, fs) => vs.MA(ss, Qs, fs)), 65535, ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs)
```

#### 780. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6210-L6211` → after: `L6210-L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6210-L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6210-L6211) · [Before (L6210-L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6210-L6211)

```diff
-         const LC = QC.c.kc,
-           vC = this.Zc.wr;
+         const Fs = Os.i.BH,
+           vs = this.tH.AA;
```

#### 781. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6214-L6215` → after: `L6214-L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6214-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6214-L6215) · [Before (L6214-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6214-L6215)

```diff
-           const hC = cC * LC,
-             kC = Math.min(aC - hC, LC);
+           const as = Hs * Fs,
+             Bs = Math.min(ws - as, Fs);
```

#### 782. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6220) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6220)

```diff
-               const yC = vC.ur(aC, cC, oC);
+               const Ms = vs.MA(ws, Hs, Ts);
```

#### 783. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6226-L6227` → after: `L6226-L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6226-L6227) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6226-L6227)

```diff
-                 xC = yC.Gk,
-                 nC = yC.Yh,
+                 cs = Ms.EB,
+                 Gs = Ms.Wa,
```

#### 784. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6229` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6229) · [Before (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6229)

```diff
-               for (let lC = Math.max(DC - hC, 0); lC < kC; lC++) {
+               for (let fs = Math.max(Qs - as, 0); fs < Bs; fs++) {
```

#### 785. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6238` → after: `L6238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6238) · [Before (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6238)

```diff
-                         0 !== AC[aC] && KC.push(QC + DC, hC + lC, iC + oC, aC)
+                         0 !== Ks[ws] && ls.push(Os + Qs, as + fs, ys + Ts, ws)
```

#### 786. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6242` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6242) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6242)

```diff
-                           0 !== AC[aC] && KC.push(QC + DC, hC + lC, iC + oC, aC)
+                           0 !== Ks[ws] && ls.push(Os + Qs, as + fs, ys + Ts, ws)
```

#### 787. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6253-L6254` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6253-L6254) · [Before (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6253-L6254)

```diff
-     var dL = lC(38783),
-       ML = lC(35772);
+     var pF = fs(38704),
+       xF = fs(35667);
```

#### 788. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6257` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6257) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6257)

```diff
-         this.sh = CC, this.bloxd = DC, this.userContext = lC, this.output = oC, this.sounds = aC, this.chunks = void 0, this.actionRay = {
+         this.Ca = ss, this.bloxd = Qs, this.userContext = fs, this.output = Ts, this.sounds = ws, this.chunks = void 0, this.actionRay = {
```

#### 789. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6260` → after: `L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6260) · [Before (L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6260)

```diff
-         }, this.chunks = new TL(CC.Zc)
+         }, this.chunks = new IF(ss.tH)
```

#### 790. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6267-L6268` → after: `L6267-L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6267-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6267-L6268) · [Before (L6267-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6267-L6268)

```diff
-         const lC = null === (DC = this.sh.iZ.v_(this.toLocalId(CC))) || void 0 === DC ? void 0 : DC.position;
-         if (!lC) throw new Error(`Entity ${CC} has no replicated position`);
+         const fs = null === (Qs = this.Ca.YC.E_(this.toLocalId(ss))) || void 0 === Qs ? void 0 : Qs.position;
+         if (!fs) throw new Error(`Entity ${ss} has no replicated position`);
```

#### 791. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6272` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6272) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6272)

```diff
-         return !!this.bloxd.client.isClientGameSessionActive() && (null === CC || void 0 === CC || Boolean(this.sh.iZ.v_(this.toLocalId(CC))))
+         return !!this.bloxd.client.isClientGameSessionActive() && (null === ss || void 0 === ss || Boolean(this.Ca.YC.E_(this.toLocalId(ss))))
```

#### 792. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6276` → after: `L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6276) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6276)

```diff
-         return !1 !== (null === (DC = this.sh.iZ.woC(this.toLocalId(CC))) || void 0 === DC ? void 0 : DC.isAlive)
+         return !1 !== (null === (Qs = this.Ca.YC.gTs(this.toLocalId(ss))) || void 0 === Qs ? void 0 : Qs.isAlive)
```

#### 793. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6280` → after: `L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6280) · [Before (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6280)

```diff
-         return null === oC || oC !== this.sh.GV && "Player" !== this.getEntityType(oC) ? this.bloxd.getDefaultItemStat(DC, lC) : this.bloxd.getItemStat(oC, DC, lC)
+         return null === Ts || Ts !== this.Ca.qm && "Player" !== this.getEntityType(Ts) ? this.bloxd.getDefaultItemStat(Qs, fs) : this.bloxd.getItemStat(Ts, Qs, fs)
```

#### 794. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6283` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6283) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6283)

```diff
-         if (CC !== this.sh.GV && CC !== this.sh.HV) throw new Error("Attempted to get a client option for a player that is not the local player");
+         if (ss !== this.Ca.qm && ss !== this.Ca.Jm) throw new Error("Attempted to get a client option for a player that is not the local player");
```

#### 795. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6289` → after: `L6289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6289) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6289)

```diff
-         this.assertLocalPlayer(CC, "open shop"), yC.h.zb("showShopFromServer", {
+         this.assertLocalPlayer(ss, "open shop"), Ms.k.oU("showShopFromServer", {
```

#### 796. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6291` → after: `L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6291) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6291)

```diff
-           pP: lC
+           TK: fs
```

#### 797. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6300` → after: `L6300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6300) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6300)

```diff
-         }]), yC.h.zb("chat", {
+         }]), Ms.k.oU("chat", {
```

#### 798. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6326` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6326) · [Before (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6326)

```diff
-         this.assertLocalPlayer(CC, "set an other-entity setting"), (0, BL.g)(DC), (0, BL.e)(DC, lC, oC)
+         this.assertLocalPlayer(ss, "set an other-entity setting"), (0, tF.f)(Qs), (0, tF.e)(Qs, fs, Ts)
```

#### 799. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6329` → after: `L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6329) · [Before (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6329)

```diff
-         return this.sh.iZ.ZE(CC)
+         return this.Ca.YC.oN(ss)
```

#### 800. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6333` → after: `L6333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6333) · [Before (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6333)

```diff
-         const oC = null === (lC = this.sh.iZ.v_(this.toLocalId(CC))) || void 0 === lC ? void 0 : lC.q_;
+         const Ts = null === (fs = this.Ca.YC.E_(this.toLocalId(ss))) || void 0 === fs ? void 0 : fs.K4;
```

#### 801. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6335` → after: `L6335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6335) · [Before (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6335)

```diff
-         const aC = this.sh.fh;
+         const ws = this.Ca.za;
```

#### 802. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6342` → after: `L6342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6342) · [Before (L6342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6342)

```diff
-         return this.sh.iZ.v_(oC) && null !== (DC = null === (lC = (0, gK.getCaughtUpMeshRotation)(this.sh, oC)) || void 0 === lC ? void 0 : lC.renderRotation[1]) && void 0 !== DC ? DC : null
+         return this.Ca.YC.E_(Ts) && null !== (Qs = null === (fs = (0, ol.getCaughtUpMeshRotation)(this.Ca, Ts)) || void 0 === fs ? void 0 : fs.renderRotation[1]) && void 0 !== Qs ? Qs : null
```

#### 803. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6346` → after: `L6346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6346) · [Before (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6346)

```diff
-         return this.sh.iZ.woC(DC) && this.sh.iZ.v_(DC) ? this.bloxd.getLifeformEyeHeight(DC) : null
+         return this.Ca.YC.gTs(Qs) && this.Ca.YC.E_(Qs) ? this.bloxd.getLifeformEyeHeight(Qs) : null
```

#### 804. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6351-L6352` → after: `L6351-L6352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6351-L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6351-L6352) · [Before (L6351-L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6351-L6352)

```diff
-           PC = this.sh.iZ.woC(aC);
-         return !(!PC || !1 === (null === (DC = PC.meshEnabledCombinator) || void 0 === DC ? void 0 : DC._getTotalBooleanVal()) || PC.drawnHidden) && !0 !== (null === (lC = this.sh.gy[this.sh.GV]) || void 0 === lC || null === (oC = lC[aC]) || void 0 === oC ? void 0 : oC._invisible … [truncated]
+           Ds = this.Ca.YC.gTs(ws);
+         return !(!Ds || !1 === (null === (Qs = Ds.meshEnabledCombinator) || void 0 === Qs ? void 0 : Qs._getTotalBooleanVal()) || Ds.drawnHidden) && !0 !== (null === (fs = this.Ca.pM[this.Ca.qm]) || void 0 === fs || null === (Ts = fs[ws]) || void 0 === Ts ? void 0 : Ts._invisible … [truncated]
```

#### 805. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6359` → after: `L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6359) · [Before (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6359)

```diff
-         return null !== (DC = SL.e[CC]) && void 0 !== DC ? DC : null
+         return null !== (Qs = dF.c[ss]) && void 0 !== Qs ? Qs : null
```

#### 806. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6363` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6363) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6363)

```diff
-         const DC = this.sh.iZ.qlC(this.sh.GV);
+         const Qs = this.Ca.YC.fTs(this.Ca.qm);
```

#### 807. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6366) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6366)

```diff
-           jumpHeld: !0 === (null === (CC = this.sh.iZ.ooC(this.sh.GV)) || void 0 === CC ? void 0 : CC.jumping)
+           jumpHeld: !0 === (null === (ss = this.Ca.YC.GTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.jumping)
```

#### 808. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6370-L6371` → after: `L6370-L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6370-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6370-L6371) · [Before (L6370-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6370-L6371)

```diff
-         const CC = this.sh.iZ.qlC(this.sh.GV);
-         return !!CC && (0, YC.x)(CC.physicsState.type)
+         const ss = this.Ca.YC.fTs(this.Ca.qm);
+         return !!ss && (0, Ss.u)(ss.physicsState.type)
```

#### 809. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6373` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6373) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6373)

```diff
-       joC(CC) {
+       WTs(ss) {
```

#### 810. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6375` → after: `L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6375) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6375)

```diff
-         return this.isLocalPlayer(CC) && null !== (DC = null === (lC = this.sh.iZ.aoC(this.sh.GV)) || void 0 === lC ? void 0 : lC.selectedItem) && void 0 !== DC ? DC : null
+         return this.isLocalPlayer(ss) && null !== (Qs = null === (fs = this.Ca.YC.jTs(this.Ca.qm)) || void 0 === fs ? void 0 : fs.selectedItem) && void 0 !== Qs ? Qs : null
```

#### 811. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6378) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6378)

```diff
-         return this.sh.iZ.PoC(this.sh.GV).getItems()
+         return this.Ca.YC.CTs(this.Ca.qm).getItems()
```

#### 812. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6382-L6383` → after: `L6382-L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6382-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6382-L6383) · [Before (L6382-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6382-L6383)

```diff
-         const oC = null === (CC = this.sh.iZ.uoC(this.sh.GV)) || void 0 === CC ? void 0 : CC.qB;
-         return null !== oC && void 0 !== oC && oC.isGun() ? null !== (DC = null === (lC = oC.inaccuracyCalculator) || void 0 === lC ? void 0 : lC.getInaccuracy()) && void 0 !== DC ? DC : 0 : null
+         const Ts = null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.uC;
+         return null !== Ts && void 0 !== Ts && Ts.isGun() ? null !== (Qs = null === (fs = Ts.inaccuracyCalculator) || void 0 === fs ? void 0 : fs.getInaccuracy()) && void 0 !== Qs ? Qs : 0 : null
```

#### 813. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6387) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6387)

```diff
-         const oC = (0, dL.e)(OA.e.get("crosshairGameView"), OA.e.get("crosshairShownOverride"));
+         const Ts = (0, pF.d)(YK.d.get("crosshairGameView"), YK.d.get("crosshairShownOverride"));
```

#### 814. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6389-L6390` → after: `L6389-L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6389-L6390) · [Before (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6389-L6390)

```diff
-         const aC = null === (CC = this.sh.iZ.uoC(this.sh.GV)) || void 0 === CC ? void 0 : CC.qB,
-           PC = this.bloxd.getClientPredictedOption(this.sh.GV, "gunshotOrigin"),
+         const ws = null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.uC,
+           Ds = this.bloxd.getClientPredictedOption(this.Ca.qm, "gunshotOrigin"),
```

#### 815. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6393` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6393) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6393)

```diff
-         return (0, dL.j)({
+         return (0, pF.i)({
```

#### 816. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6396` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6396) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6396)

```diff
-         }, this.sh.camera.b_ > 1, (0, ML.b)(), PC)
+         }, this.Ca.camera.Y_ > 1, (0, xF.b)(), Ds)
```

#### 817. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6399` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6399) · [Before (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6399)

```diff
-         OA.e.set({
+         YK.d.set({
```

#### 818. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6404` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6404) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6404)

```diff
-         return this.isLocalPlayer(CC) ? this.sh.iZ.PoC(this.sh.GV).getFreeSlotCount() : null
+         return this.isLocalPlayer(ss) ? this.Ca.YC.CTs(this.Ca.qm).getFreeSlotCount() : null
```

#### 819. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6407` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6407) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6407)

```diff
-         return this.isLocalPlayer(CC) ? this.sh.iZ.PoC(this.sh.GV).getSelectedSlotIndex() : null
+         return this.isLocalPlayer(ss) ? this.Ca.YC.CTs(this.Ca.qm).getSelectedSlotIndex() : null
```

#### 820. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6410) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6410)

```diff
-         return this.isLocalPlayer(CC) ? this.sh.iZ.AoC(this.sh.GV).getItemAtIdx(DC) : null
+         return this.isLocalPlayer(ss) ? this.Ca.YC.kTs(this.Ca.qm).getItemAtIdx(Qs) : null
```

#### 821. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6413` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6413) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6413)

```diff
-         return sL.c.swapPosClient(this.sh.iZ.AoC(this.sh.GV), CC, DC)
+         return JF.d.swapPosClient(this.Ca.YC.kTs(this.Ca.qm), ss, Qs)
```

#### 822. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6416` → after: `L6416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6416) · [Before (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6416)

```diff
-         return this.sh.iZ.ooC(this.toLocalId(CC)).crouching
+         return this.Ca.YC.GTs(this.toLocalId(ss)).crouching
```

#### 823. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6420` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6420) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6420)

```diff
-         const DC = null === (CC = this.sh.iZ.uoC(this.sh.GV)) || void 0 === CC ? void 0 : CC.fistItem;
+         const Qs = null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss ? void 0 : ss.fistItem;
```

#### 824. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6425` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6425) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6425)

```diff
-         return !0 === (null === (CC = this.sh.iZ.uoC(this.sh.GV)) || void 0 === CC || null === (DC = CC.fistItem) || void 0 === DC ? void 0 : DC.attemptingToBreak)
+         return !0 === (null === (ss = this.Ca.YC.bTs(this.Ca.qm)) || void 0 === ss || null === (Qs = ss.fistItem) || void 0 === Qs ? void 0 : Qs.attemptingToBreak)
```

#### 825. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6428` → after: `L6428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6428) · [Before (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6428)

```diff
-         return this.sh.KlC
+         return this.Ca.Cfs
```

#### 826. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6432-L6433` → after: `L6432-L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6432-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6432-L6433) · [Before (L6432-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6432-L6433)

```diff
-         this.sh.Y_(null !== (CC = this.sh.wlC) && void 0 !== CC ? CC : this.sh.camera.e_(), this.actionRay.origin);
-         const lC = null !== (DC = this.sh.ulC) && void 0 !== DC ? DC : this.sh.camera.Z5();
+         this.Ca.N7(null !== (ss = this.Ca.Vfs) && void 0 !== ss ? ss : this.Ca.camera.f4(), this.actionRay.origin);
+         const fs = null !== (Qs = this.Ca.Efs) && void 0 !== Qs ? Qs : this.Ca.camera.W8();
```

#### 827. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6438` → after: `L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6438) · [Before (L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6438)

```diff
-         return this.bloxd.posSatisfiesModifyConstraints(this.sh.GV, CC, DC, lC)
+         return this.bloxd.posSatisfiesModifyConstraints(this.Ca.qm, ss, Qs, fs)
```

#### 828. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6441` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6441) · [Before (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6441)

```diff
-         return this.sh.Kc.pN(CC) && !this.sh.Zc.hY.has(CC)
+         return this.Ca.FH.F_(ss) && !this.Ca.tH.EW.has(ss)
```

#### 829. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6445` → after: `L6445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6445) · [Before (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6445)

```diff
-         return (0, bC.m)(CC, DC)
+         return (0, Us.l)(ss, Qs)
```

#### 830. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6448` → after: `L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6448) · [Before (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6448)

```diff
-         return (0, bC.h)(CC)
+         return (0, Us.g)(ss)
```

#### 831. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6450-L6451` → after: `L6450-L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6450-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6450-L6451) · [Before (L6450-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6450-L6451)

```diff
-       GlC(CC, DC, lC, oC, aC) {
-         return this.sh.iZ.GlC(CC, DC, lC, this.sh.Kc.bY(oC), aC)
+       BTs(ss, Qs, fs, Ts, ws) {
+         return this.Ca.YC.BTs(ss, Qs, fs, this.Ca.FH.iW(Ts), ws)
```

#### 832. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6463` → after: `L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6463) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6463)

```diff
-         return this.bloxd.Qp(CC, DC, lC)
+         return this.bloxd.U_(ss, Qs, fs)
```

#### 833. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6466` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6466) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6466)

```diff
-         return this.bloxd.XE(CC, DC, lC)
+         return this.bloxd.pN(ss, Qs, fs)
```

#### 834. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6471-L6472` → after: `L6471-L6472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6471-L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6471-L6472) · [Before (L6471-L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6471-L6472)

```diff
-         const AC = this.sounds.play(DC, lC, null === aC || void 0 === aC ? void 0 : aC.FC, null === aC || void 0 === aC ? void 0 : aC.maxHearDist, null === aC || void 0 === aC ? void 0 : aC.refDistance, PC);
-         return 1 === oC ? AC : AC.rate(oC)
+         const Ks = this.sounds.play(Qs, fs, null === ws || void 0 === ws ? void 0 : ws.bs, null === ws || void 0 === ws ? void 0 : ws.maxHearDist, null === ws || void 0 === ws ? void 0 : ws.refDistance, Ds);
+         return 1 === Ts ? Ks : Ks.rate(Ts)
```

#### 835. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6478` → after: `L6478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6478) · [Before (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6478)

```diff
-         this.bloxd.zy(CC, DC, lC, oC)
+         this.bloxd.xM(ss, Qs, fs, Ts)
```

#### 836. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6532` → after: `L6532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6532) · [Before (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6532)

```diff
-         return (0, ZL.g)(CC)
+         return (0, rF.d)(ss)
```

#### 837. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6535` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6535) · [Before (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6535)

```diff
-         return null !== CC && void 0 !== CC && this.toLocalId(CC) === this.sh.GV
+         return null !== ss && void 0 !== ss && this.toLocalId(ss) === this.Ca.qm
```

#### 838. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6539-L6540` → after: `L6539-L6540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6539-L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6539-L6540) · [Before (L6539-L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6539-L6540)

```diff
-         const lC = this.sh.iZ.getState(CC, "lineToEntity");
-         return null !== (DC = null === lC || void 0 === lC ? void 0 : lC.lineToEId) && void 0 !== DC ? DC : null
+         const fs = this.Ca.YC.getState(ss, "lineToEntity");
+         return null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.lineToEId) && void 0 !== Qs ? Qs : null
```

#### 839. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6543` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6543) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6543)

```diff
-         return this.sh.camera.ZE()
+         return this.Ca.camera.oN()
```

#### 840. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6546` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6546) · [Before (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6546)

```diff
-         return this.sh.wc.K9().far
+         return this.Ca.jH.sss().far
```

#### 841. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6555` → after: `L6555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6555) · [Before (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6555)

```diff
-         const DC = this.sh.iZ.getState(CC, "itemState");
+         const Qs = this.Ca.YC.getState(ss, "itemState");
```

#### 842. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6559-L6561` → after: `L6559-L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6559-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6559-L6561) · [Before (L6559-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6559-L6561)

```diff
-         (0, qC.sendColyMessage)(aL.Ng, {
-           IA: `/${CC}`,
-           eA: null
+         (0, ms.sendColyMessage)(lF.pg, {
+           iK: `/${ss}`,
+           VK: null
```

#### 843. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6565` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6565) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6565)

```diff
-         return CC === this.sh.HV ? this.sh.GV : CC
+         return ss === this.Ca.Jm ? this.Ca.qm : ss
```

#### 844. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6568` → after: `L6568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6568) · [Before (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6568)

```diff
-         if (CC !== this.sh.GV) throw new Error(`Attempted to ${DC} for a player that is not the local player`)
+         if (ss !== this.Ca.qm) throw new Error(`Attempted to ${Qs} for a player that is not the local player`)
```

#### 845. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6571` → after: `L6571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6571) · [Before (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6571)

```diff
-     var eL = lC(41226);
+     var mF = fs(41196);
```

#### 846. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6576` → after: `L6576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6576) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6576)

```diff
-         const DC = (0, nC.i)(CC, "groundArrowPathTex", {
+         const Qs = (0, Gs.m)(ss, "groundArrowPathTex", {
```

#### 847. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6580` → after: `L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6580) · [Before (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6580)

```diff
-             samplingMode: EC.f.nearestNearestMipLinear,
+             samplingMode: Ns.h.nearestNearestMipLinear,
```

#### 848. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6582` → after: `L6582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6582) · [Before (L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6582)

```diff
-             wrap: EC.c.wrap
+             wrap: Ns.b.wrap
```

#### 849. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6584` → after: `L6584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6584) · [Before (L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6584)

```diff
-           lC = (0, nC.g)(DC),
+           fs = (0, Gs.k)(Qs),
```

#### 850. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6597` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6597) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6597)

```diff
-         return (0, nC.T)(DC, !0, !1), DC
+         return (0, Gs.I)(Qs, !0, !1), Qs
```

#### 851. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6599` → after: `L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6599) · [Before (L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6599)

```diff
-       return (0, WC.e)({
+       return (0, bs.c)({
```

#### 852. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6601` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6601) · [Before (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6601)

```diff
-         mr: CC,
+         qA: ss,
```

#### 853. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6606` → after: `L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6606) · [Before (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6606)

```diff
-           emissiveColor: (0, eL.b)(DC),
+           emissiveColor: (0, mF.d)(Qs),
```

#### 854. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6621-L6622` → after: `L6621-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6621-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6621-L6622) · [Before (L6621-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6621-L6622)

```diff
-       JL = null !== CC && void 0 !== CC ? CC : FL;
-       for (const DC of OL)(0, WC.i)(DC, {
+       zF = null !== ss && void 0 !== ss ? ss : EF;
+       for (const Qs of YF)(0, bs.g)(Qs, {
```

#### 855. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6629` → after: `L6629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6629) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6629)

```diff
-         this.sh = CC, this.buffers = DC, this.positions = void 0, this.uvs = void 0, this.cachedIndices = void 0, this.edgeResult = {
+         this.Ca = ss, this.buffers = Qs, this.positions = void 0, this.uvs = void 0, this.cachedIndices = void 0, this.edgeResult = {
```

#### 856. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6636-L6637` → after: `L6636-L6637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6636-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6636-L6637) · [Before (L6636-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6636-L6637)

```diff
-           (0, WC.i)(CC, {
-             emissiveColor: (0, eL.b)(DC)
+           (0, bs.g)(ss, {
+             emissiveColor: (0, mF.d)(Qs)
```

#### 857. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6642) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6642)

```diff
-         this.uvOffset = (this.uvOffset + DC / 1e3 * .55) % 3, this.material && (0, nC.H)(this.material, -this.uvOffset);
+         this.uvOffset = (this.uvOffset + Qs / 1e3 * .55) % 3, this.material && (0, Gs.A)(this.material, -this.uvOffset);
```

#### 858. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6648` → after: `L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6648) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6648)

```diff
-         null === (CC = this.mesh) || void 0 === CC || CC.fn(!1)
+         null === (ss = this.mesh) || void 0 === ss || ss.JG(!1)
```

#### 859. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6661` → after: `L6661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6661) · [Before (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6661)

```diff
-         } = this.buffers, [KC, LC] = PC, [vC, bC] = AC, cC = this.positions, hC = this.uvs;
+         } = this.buffers, [ls, Fs] = Ds, [vs, Us] = Ks, Hs = this.positions, as = this.uvs;
```

#### 860. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6664` → after: `L6664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6664) · [Before (L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6664)

```diff
-         kC = this.writeStripVerts(cC, hC, kC, DC[0], lC[0] + HL, oC[0], KC, LC, QC);
+         Bs = this.writeStripVerts(Hs, as, Bs, Qs[0], fs[0] + bF, Ts[0], ls, Fs, Os);
```

#### 861. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6671` → after: `L6671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6671) · [Before (L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6671)

```diff
-             const DC = this.buildWallClimb(cC, hC, kC, QC, rC, CC, PC, AC, KC, LC, vC, bC);
+             const Qs = this.buildWallClimb(Hs, as, Bs, Os, As, ss, Ds, Ks, ls, Fs, vs, Us);
```

#### 862. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6678` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6678) · [Before (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6678)

```diff
-           kC = this.writeStripVerts(cC, hC, kC, DC[rC], PC + HL, oC[rC], KC, LC, QC)
+           Bs = this.writeStripVerts(Hs, as, Bs, Qs[As], Ds + bF, Ts[As], ls, Fs, Os)
```

#### 863. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6687-L6688` → after: `L6687-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6687-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6687-L6688) · [Before (L6687-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6687-L6688)

```diff
-           hC = LC / 3;
-         return DC[cC] = 0, DC[cC + 1] = hC, DC[cC + 2] = 1, DC[cC + 3] = hC, lC + 6
+           as = Fs / 3;
+         return Qs[Hs] = 0, Qs[Hs + 1] = as, Qs[Hs + 2] = 1, Qs[Hs + 3] = as, fs + 6
```

#### 864. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6692` → after: `L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6692) · [Before (L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6692)

```diff
-           sampleX: hC,
+           sampleX: as,
```

#### 865. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6694` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6694) · [Before (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6694)

```diff
-         } = this.buffers, QC = this.findBlockEdge(hC[aC - 1], kC[aC - 1], hC[aC], kC[aC]);
+         } = this.buffers, Os = this.findBlockEdge(as[ws - 1], Bs[ws - 1], as[ws], Bs[ws]);
```

#### 866. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6704` → after: `L6704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6704) · [Before (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6704)

```diff
-         const RC = QC.pos[0] - hC[aC - 1],
+         const ns = Os.pos[0] - as[ws - 1],
```

#### 867. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6707` → after: `L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6707) · [Before (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6707)

```diff
-         const xC = hC[aC] - QC.pos[0],
+         const cs = as[ws] - Os.pos[0],
```

#### 868. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6719` → after: `L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6719) · [Before (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6719)

```diff
-         this.material || (this.material = tL(this.sh.wc.YV(), this.colour, JL.alpha), OL.add(this.material));
+         this.material || (this.material = VF(this.Ca.jH.Rm(), this.colour, zF.alpha), YF.add(this.material));
```

#### 869. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6739` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6739) · [Before (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6739)

```diff
-           this.mesh ? (0, RC.d)(this.mesh, oC) : (this.mesh = (0, RC.r)(this.sh.wc, "groundArrowPath", oC), this.mesh.material = this.material, this.mesh.zr = !1, this.mesh.receiveShadows = !1, this.mesh.qQ = !0, this.sh.wc.Nr(this.mesh, !1, this.sh.fh))
+           this.mesh ? (0, ns.c)(this.mesh, Ts) : (this.mesh = (0, ns.n)(this.Ca.jH, "groundArrowPath", Ts), this.mesh.material = this.material, this.mesh.iA = !1, this.mesh.receiveShadows = !1, this.mesh.JO = !0, this.Ca.jH.EA(this.mesh, !1, this.Ca.za))
```

#### 870. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6741` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6741) · [Before (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6741)

```diff
-         (0, ZC.n)(this.mesh, 0, 0, 0), this.mesh.fn(!0)
+         (0, ts.t)(this.mesh, 0, 0, 0), this.mesh.JG(!0)
```

#### 871. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6751` → after: `L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6751) · [Before (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6751)

```diff
-       const PC = ((lC > 0 ? aC : oC) - CC) / lC;
+       const Ds = ((fs > 0 ? ws : Ts) - ss) / fs;
```

#### 872. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6754` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6754) · [Before (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6754)

```diff
-     var fL = lC(40988);
+     var RF = fs(40947);
```

#### 873. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6760` → after: `L6760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6760) · [Before (L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6760)

```diff
-       const oC = null !== lC && void 0 !== lC ? lC : CC.childrenNodeParams,
+       const Ts = null !== fs && void 0 !== fs ? fs : ss.childrenNodeParams,
```

#### 874. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6769` → after: `L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6769) · [Before (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6769)

```diff
-         this.sh = CC, this.nametagBases = new WeakMap, this.nametags = new Map, this.rotations = new Set
+         this.Ca = ss, this.nametagBases = new WeakMap, this.nametags = new Map, this.rotations = new Set
```

#### 875. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6772` → after: `L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6772) · [Before (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6772)

```diff
-         const lC = this.sh.iZ.SoC(CC);
+         const fs = this.Ca.YC.XTs(ss);
```

#### 876. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6777` → after: `L6777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6777) · [Before (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6777)

```diff
-         const PC = (null !== aC && void 0 !== aC ? aC : fL.d) + DC;
+         const Ds = (null !== ws && void 0 !== ws ? ws : RF.b) + Qs;
```

#### 877. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6790) · [Before (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6790)

```diff
-           lC && this.sh.iZ.SoC(CC) === DC && DC.nameYOffset === lC.written && (DC.nameYOffset = lC.base), this.nametagBases.delete(DC)
+           fs && this.Ca.YC.XTs(ss) === Qs && Qs.nameYOffset === fs.written && (Qs.nameYOffset = fs.base), this.nametagBases.delete(Qs)
```

#### 878. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6801` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6801) · [Before (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6801)

```diff
-         return null !== (DC = this.sh.iZ.getState(CC, "meshRotation")) && void 0 !== DC ? DC : null
+         return null !== (Qs = this.Ca.YC.getState(ss, "meshRotation")) && void 0 !== Qs ? Qs : null
```

#### 879. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6804` → after: `L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6804) · [Before (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6804)

```diff
-     var YL = lC(40585);
+     var sv = fs(40526);
```

#### 880. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6807` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6807) · [Before (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6807)

```diff
-         this.sh = CC, this.meshes = new Map, this.materials = new Map, this.nextKey = 1
+         this.Ca = ss, this.meshes = new Map, this.materials = new Map, this.nextKey = 1
```

#### 881. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6811-L6812` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6811-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6811-L6812) · [Before (L6811-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6811-L6812)

```diff
-           aC = this.sh.wc,
-           PC = (0, RC.m)(aC, `gameMesh${oC}`, {
+           ws = this.Ca.jH,
+           Ds = (0, ns.k)(ws, `gameMesh${Ts}`, {
```

#### 882. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6820` → after: `L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6820) · [Before (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6820)

```diff
-         return PC.material = AC, PC.zr = !1, PC.receiveShadows = !1, PC.qQ = !0, aC.Nr(PC, !1, lC), this.meshes.set(oC, {
+         return Ds.material = Ks, Ds.iA = !1, Ds.receiveShadows = !1, Ds.JO = !0, ws.EA(Ds, !1, fs), this.meshes.set(Ts, {
```

#### 883. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6823` → after: `L6823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6823) · [Before (L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6823)

```diff
-           scrolls: (0, YL.h)(DC)
+           scrolls: (0, sv.g)(Qs)
```

#### 884. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6835` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6835) · [Before (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6835)

```diff
-         KC && (lC && KC.node.position.Nb(this.sh.glC(lC, null, [])), void 0 !== oC && KC.node.fn(oC), aC && KC.scrolls && (0, nC.H)(KC.material, aC[1]), void 0 !== PC && (KC.node.visibility = PC), AC && KC.node.xc.set(AC[0], AC[1], AC[2]))
+         ls && (fs && ls.node.position.sH(this.Ca.OTs(fs, null, [])), void 0 !== Ts && ls.node.JG(Ts), ws && ls.scrolls && (0, Gs.A)(ls.material, ws[1]), void 0 !== Ds && (ls.node.visibility = Ds), Ks && ls.node.cH.set(Ks[0], Ks[1], Ks[2]))
```

#### 885. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6855` → after: `L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6855) · [Before (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6855)

```diff
-               return CC.opaque ? `flat ${CC.rgb.join(" ")} opaque` : `flat ${CC.rgb.join(" ")} ${CC.alpha}${CC.onTop?" onTop":""}`;
+               return ss.opaque ? `flat ${ss.rgb.join(" ")} opaque` : `flat ${ss.rgb.join(" ")} ${ss.alpha}${ss.onTop?" onTop":""}`;
```

#### 886. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6857` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6857) · [Before (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6857)

```diff
-               return `chevrons ${CC.colour} ${CC.alpha}`;
+               return `chevrons ${ss.colour} ${ss.alpha}`;
```

#### 887. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6879` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6879) · [Before (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6879)

```diff
-             const DC = tL(this.sh.wc.YV(), CC.colour, CC.alpha);
+             const Qs = VF(this.Ca.jH.Rm(), ss.colour, ss.alpha);
```

#### 888. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6900` → after: `L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6900) · [Before (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6900)

```diff
-         const DC = this.sh.wc.YV(),
+         const Qs = this.Ca.jH.Rm(),
```

#### 889. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6902-L6903` → after: `L6902-L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6902-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6902-L6903) · [Before (L6902-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6902-L6903)

```diff
-             wrapU: EC.c.clamp,
-             wrapV: EC.c.clamp,
+             wrapU: Ns.b.clamp,
+             wrapV: Ns.b.clamp,
```

#### 890. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6906` → after: `L6906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6906) · [Before (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6906)

```diff
-           oC = (0, EC.w)(DC, {
+           Ts = (0, Ns.x)(Qs, {
```

#### 891. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6910` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6910) · [Before (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6910)

```diff
-             samplingMode: EC.f.nearest,
+             samplingMode: Ns.h.nearest,
```

#### 892. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6913` → after: `L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6913) · [Before (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6913)

```diff
-         return null === (CC = this.sh.wc.ar) || void 0 === CC || CC.prepareTexture(oC), (0, WC.e)({
+         return null === (ss = this.Ca.jH.oO) || void 0 === ss || ss.prepareTexture(Ts), (0, bs.c)({
```

#### 893. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6915` → after: `L6915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6915) · [Before (L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6915)

```diff
-           mr: DC,
+           qA: Qs,
```

#### 894. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6917-L6918` → after: `L6917-L6918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6917-L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6917-L6918) · [Before (L6917-L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6917-L6918)

```diff
-             ...nC.b,
-             transparencyMode: SC.p.alphaTest,
+             ...Gs.d,
+             transparencyMode: Zs.n.alphaTest,
```

#### 895. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6930)

```diff
-           transparencyMode: SC.p.alphaBlend,
+           transparencyMode: Zs.n.alphaBlend,
```

#### 896. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6932` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6932) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6932)

```diff
-           depthFunction: oC ? SC.g.always : 0
+           depthFunction: Ts ? Zs.j.always : 0
```

#### 897. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6934` → after: `L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6934) · [Before (L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6934)

```diff
-         return (0, WC.e)({
+         return (0, bs.c)({
```

#### 898. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6936` → after: `L6936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6936) · [Before (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6936)

```diff
-           mr: this.sh.wc.YV(),
+           qA: this.Ca.jH.Rm(),
```

#### 899. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6949` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6949) · [Before (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6949)

```diff
-     var pL = lC(41230);
+     var fv = fs(41199);
```

#### 900. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6953` → after: `L6953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6953) · [Before (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6953)

```diff
-         this.sh = CC, this.pools = new Set, this.ctx = {
+         this.Ca = ss, this.pools = new Set, this.ctx = {
```

#### 901. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6961` → after: `L6961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6961) · [Before (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6961)

```diff
-           CC.budget = 24, CC.frame++, CC.lit = this.sh.wc.Jr;
+           ss.budget = 24, ss.frame++, ss.lit = this.Ca.jH.rA;
```

#### 902. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6966` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6966) · [Before (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6966)

```diff
-         const lC = GC.g.itemsClient[CC.item];
+         const fs = Rs.j.itemsClient[ss.item];
```

#### 903. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6968` → after: `L6968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6968) · [Before (L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6968)

```diff
-         const oC = new lv(this.sh, lC, CC, DC, (CC => {
+         const Ts = new Dv(this.Ca, fs, ss, Qs, (ss => {
```

#### 904. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6971` → after: `L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6971) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6971)

```diff
-         return 0 === this.pools.size && this.sh.on("beforeRender", this.onBeforeRender), this.pools.add(oC), oC
+         return 0 === this.pools.size && this.Ca.on("beforeRender", this.onBeforeRender), this.pools.add(Ts), Ts
```

#### 905. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6977) · [Before (L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6977)

```diff
-         this.pools.delete(CC) && 0 === this.pools.size && this.sh.off("beforeRender", this.onBeforeRender)
+         this.pools.delete(ss) && 0 === this.pools.size && this.Ca.off("beforeRender", this.onBeforeRender)
```

#### 906. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6982-L6983` → after: `L6982-L6983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6982-L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6982-L6983) · [Before (L6982-L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6982-L6983)

```diff
-         this.sh = CC, this.type = DC, this.model = lC, this.onDispose = aC, this.mc = void 0, this.records = void 0, this.count = 0, this.origin = [0, 0, 0], this.placedOffset = [0, 0, 0], this.wasLit = !1, this.dirtyList = [], this.isDirty = void 0, this.dirtyAll = !1, this.ids  … [truncated]
-         const PC = CC.fh;
+         this.Ca = ss, this.type = Qs, this.model = fs, this.onDispose = ws, this.gH = void 0, this.records = void 0, this.count = 0, this.origin = [0, 0, 0], this.placedOffset = [0, 0, 0], this.wasLit = !1, this.dirtyList = [], this.isDirty = void 0, this.dirtyAll = !1, this.ids  … [truncated]
+         const Ds = ss.za;
```

#### 907. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6993` → after: `L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6993) · [Before (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6993)

```diff
-         !this.uQ && CC >= 0 && CC < this.mc && this.HQ(CC, CC + 1)
+         !this.nO && ss >= 0 && ss < this.gH && this.qO(ss, ss + 1)
```

#### 908. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6996` → after: `L6996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6996) · [Before (L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6996)

```diff
-         this.uQ || (CC = Math.min(Math.max(CC, 0), this.mc)) !== this.count && (this.HQ(Math.min(CC, this.count), Math.max(CC, this.count)), this.count = CC)
+         this.nO || (ss = Math.min(Math.max(ss, 0), this.gH)) !== this.count && (this.qO(Math.min(ss, this.count), Math.max(ss, this.count)), this.count = ss)
```

#### 909. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L6999` → after: `L6999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L6999) · [Before (L6999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L6999)

```diff
-         (CC = Math.ceil(CC)) <= this.mc || this.uQ || (this.records = (0, pL.c)(this.records, new Float32Array(CC * YL.b)), this.ids = (0, pL.c)(this.ids, new Int32Array(CC)), this.isDirty = (0, pL.c)(this.isDirty, new Uint8Array(CC)), this.state = (0, pL.c)(this.state, new Uint8 … [truncated]
+         (ss = Math.ceil(ss)) <= this.gH || this.nO || (this.records = (0, fv.d)(this.records, new Float32Array(ss * sv.c)), this.ids = (0, fv.d)(this.ids, new Int32Array(ss)), this.isDirty = (0, fv.d)(this.isDirty, new Uint8Array(ss)), this.state = (0, fv.d)(this.state, new Uint8 … [truncated]
```

#### 910. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7002-L7003` → after: `L7002-L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7002-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7002-L7003) · [Before (L7002-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7002-L7003)

```diff
-         if (!this.uQ) {
-           this.uQ = !0;
+         if (!this.nO) {
+           this.nO = !0;
```

#### 911. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7006-L7007` → after: `L7006-L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7006-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7006-L7007) · [Before (L7006-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7006-L7007)

```diff
-             for (let DC = 0; DC < this.mc; DC++) 3 === this.state[DC] && CC.push(this.ids[DC]);
-             CC.length > 0 && this.sh.wc.kH.delete(...CC)
+             for (let Qs = 0; Qs < this.gH; Qs++) 3 === this.state[Qs] && ss.push(this.ids[Qs]);
+             ss.length > 0 && this.Ca.jH.KV.delete(...ss)
```

#### 912. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7014-L7015` → after: `L7014-L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7014-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7014-L7015) · [Before (L7014-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7014-L7015)

```diff
-         if (this.uQ) return;
-         const DC = this.sh.fh,
+         if (this.nO) return;
+         const Qs = this.Ca.za,
```

#### 913. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7037` → after: `L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7037) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7037)

```diff
-         return CC < this.count && 0 === this.records[CC * YL.b + YL.e]
+         return ss < this.count && 0 === this.records[ss * sv.c + sv.d]
```

#### 914. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7040-L7041` → after: `L7040-L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7040-L7041) · [Before (L7040-L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7040-L7041)

```diff
-         const lC = this.sh.wc.kH;
-         if (!this.visible(CC)) return void(this.shown[CC] && (lC.fn(this.ids[CC], !1), this.shown[CC] = 0));
+         const fs = this.Ca.jH.KV;
+         if (!this.visible(ss)) return void(this.shown[ss] && (fs.JG(this.ids[ss], !1), this.shown[ss] = 0));
```

#### 915. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7045` → after: `L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7045) · [Before (L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7045)

```diff
-           PC = CC * YL.b,
+           Ds = ss * sv.c,
```

#### 916. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7055` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7055) · [Before (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7055)

```diff
-         const hC = 0 === this.shown[CC];
+         const as = 0 === this.shown[ss];
```

#### 917. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7064` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7064) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7064)

```diff
-           (hC || AC[PC] !== lC || AC[PC + 1] !== oC || AC[PC + 2] !== aC) && (AC[PC] = lC, AC[PC + 1] = oC, AC[PC + 2] = aC, this.relight(CC, DC.frame, hC))
+           (as || Ks[Ds] !== fs || Ks[Ds + 1] !== Ts || Ks[Ds + 2] !== ws) && (Ks[Ds] = fs, Ks[Ds + 1] = Ts, Ks[Ds + 2] = ws, this.relight(ss, Qs.frame, as))
```

#### 918. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7066` → after: `L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7066) · [Before (L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7066)

```diff
-         hC && (lC.fn(aC, !0), this.shown[CC] = 1)
+         as && (fs.JG(ws, !0), this.shown[ss] = 1)
```

#### 919. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7071` → after: `L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7071) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7071)

```diff
-         const aC = (0, NC.g)(this.sh, Cv),
+         const ws = (0, sQ.g)(this.Ca, Tv),
```

#### 920. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7081` → after: `L7081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7081) · [Before (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7081)

```diff
-         this.litFrame[CC] = DC, KC && this.sh.wc.kH.set(this.ids[CC], "aLightLevels", PC[AC], PC[AC + 1], PC[AC + 2], PC[AC + 3])
+         this.litFrame[ss] = Qs, ls && this.Ca.jH.KV.set(this.ids[ss], "aLightLevels", Ds[Ks], Ds[Ks + 1], Ds[Ks + 2], Ds[Ks + 3])
```

#### 921. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7106-L7107` → after: `L7106-L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7106-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7106-L7107) · [Before (L7106-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7106-L7107)

```diff
-         const oC = this.sh.wc.kH;
-         if (this.uQ) return void oC.delete(DC);
+         const Ts = this.Ca.jH.KV;
+         if (this.nO) return void Ts.delete(Qs);
```

#### 922. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7115` → after: `L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7115) · [Before (L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7115)

```diff
-           lit: this.sh.wc.Jr
+           lit: this.Ca.jH.rA
```

#### 923. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7131` → after: `L7131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7131) · [Before (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7131)

```diff
-         this.sh = CC, this.gameFar = null, this.engineFar = 0
+         this.Ca = ss, this.gameFar = null, this.engineFar = 0
```

#### 924. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7134` → after: `L7134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7134) · [Before (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7134)

```diff
-         const DC = this.sh.wc.K9(),
+         const Qs = this.Ca.jH.sss(),
```

#### 925. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7137` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7137) · [Before (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7137)

```diff
-         null !== CC ? !Number.isFinite(CC) || CC <= DC.near || (lC || (this.engineFar = DC.far), this.gameFar = CC, DC.far !== CC && (DC.far = CC, null === (oC = (aC = this.sh.wc).ToC) || void 0 === oC || oC.call(aC))) : (lC && (DC.far = this.engineFar, null === (PC = (AC = this. … [truncated]
+         null !== ss ? !Number.isFinite(ss) || ss <= Qs.near || (fs || (this.engineFar = Qs.far), this.gameFar = ss, Qs.far !== ss && (Qs.far = ss, null === (Ts = (ws = this.Ca.jH).sws) || void 0 === Ts || Ts.call(ws))) : (fs && (Qs.far = this.engineFar, null === (Ds = (Ks = this. … [truncated]
```

#### 926. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7140-L7144` → after: `L7140-L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7140-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7140-L7144) · [Before (L7140-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7140-L7144)

```diff
-     var av = lC(693),
-       Pv = lC(40535),
-       Av = lC(39370),
-       Kv = lC(41239),
-       Lv = lC(39614);
+     var lv = fs(636),
+       Fv = fs(40474),
+       vv = fs(39279),
+       Uv = fs(41205),
+       Hv = fs(39539);
```

#### 927. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7146-L7147` → after: `L7146-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7146-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7146-L7147) · [Before (L7146-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7146-L7147)

```diff
-       bv = new zC.tQ,
-       cv = new zC.tQ,
+       Bv = new os.rO,
+       Ov = new os.rO,
```

#### 928. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7149` → after: `L7149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7149) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7149)

```diff
-       kv = new zC.tQ;
+       Mv = new os.rO;
```

#### 929. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7152` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7152) · [Before (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7152)

```diff
-         this.sh = CC, this.modelId = DC, this.toLocalId = lC, this.drawnPos = new zC.tQ, this.drawnRotation = new zC.Quaternion, this.drawn = !1, this.perch = null, this.easeFromMs = -1 / 0, this.easing = !1, this.fromPos = new zC.tQ, this.fromRotation = new zC.Quaternion
+         this.Ca = ss, this.modelId = Qs, this.toLocalId = fs, this.drawnPos = new os.rO, this.drawnRotation = new os.Quaternion, this.drawn = !1, this.perch = null, this.easeFromMs = -1 / 0, this.easing = !1, this.fromPos = new os.rO, this.fromRotation = new os.Quaternion
```

#### 930. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7156` → after: `L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7156) · [Before (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7156)

```diff
-         (null === CC || void 0 === CC ? void 0 : CC.hP) !== (null === (DC = this.perch) || void 0 === DC ? void 0 : DC.hP) && this.drawn && (this.fromPos.mF(this.drawnPos), this.fromRotation.mF(this.drawnRotation), this.easeFromMs = this.sh.QJ, this.easing = !0), this.perch = CC
+         (null === ss || void 0 === ss ? void 0 : ss.MD) !== (null === (Qs = this.perch) || void 0 === Qs ? void 0 : Qs.MD) && this.drawn && (this.fromPos.RJ(this.drawnPos), this.fromRotation.RJ(this.drawnRotation), this.easeFromMs = this.Ca.kp, this.easing = !0), this.perch = ss
```

#### 931. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7166` → after: `L7166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7166) · [Before (L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7166)

```diff
-         const oC = (this.sh.QJ - this.easeFromMs) / 250;
+         const Ts = (this.Ca.kp - this.easeFromMs) / 250;
```

#### 932. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7169` → after: `L7169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7169) · [Before (L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7169)

```diff
-           zC.tQ.LerpToRef(this.fromPos, this.drawnPos, CC, this.drawnPos), zC.Quaternion.SlerpToRef(this.fromRotation, this.drawnRotation, CC, this.drawnRotation)
+           os.rO.LerpToRef(this.fromPos, this.drawnPos, ss, this.drawnPos), os.Quaternion.SlerpToRef(this.fromRotation, this.drawnRotation, ss, this.drawnRotation)
```

#### 933. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7175-L7177` → after: `L7175-L7177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7175-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7175-L7177) · [Before (L7175-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7175-L7177)

```diff
-         const aC = this.toLocalId(CC.hP),
-           PC = null !== (lC = null === (oC = this.sh.iZ.YlC(aC)) || void 0 === oC ? void 0 : oC.iH) && void 0 !== lC ? lC : null,
-           AC = this.sh.wc.kH;
+         const ws = this.toLocalId(ss.MD),
+           Ds = null !== (fs = null === (Ts = this.Ca.YC.MTs(ws)) || void 0 === Ts ? void 0 : Ts.lV) && void 0 !== fs ? fs : null,
+           Ks = this.Ca.jH.KV;
```

#### 934. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7182-L7183` → after: `L7182-L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7182-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7182-L7183) · [Before (L7182-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7182-L7183)

```diff
-         zC.tQ.TransformNormalFromFloatsToRef(0, 1, 0, LC, bv), zC.tQ.TransformNormalFromFloatsToRef(0, 0, -1, LC, cv), zC.Quaternion.FromLookDirectionLHToRef(cv.normalize(), bv.normalize(), vv), zC.tQ.TransformCoordinatesFromFloatsToRef(0, .5625, 0, LC, this.drawnPos), kv.set(CC. … [truncated]
-         const [vC, bC, cC] = this.sh.fh;
+         os.rO.TransformNormalFromFloatsToRef(0, 1, 0, Fs, Bv), os.rO.TransformNormalFromFloatsToRef(0, 0, -1, Fs, Ov), os.Quaternion.FromLookDirectionLHToRef(Ov.normalize(), Bv.normalize(), av), os.rO.TransformCoordinatesFromFloatsToRef(0, .5625, 0, Fs, this.drawnPos), Mv.set(ss. … [truncated]
+         const [vs, Us, Hs] = this.Ca.za;
```

#### 935. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7189` → after: `L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7189) · [Before (L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7189)

```diff
-         this.sh = CC, this.models = new Set, this.cosmeticLoads = new Set, this.brokenCosmetics = new Set, this.typeClips = new Map, this.ctx = {
+         this.Ca = ss, this.models = new Set, this.cosmeticLoads = new Set, this.brokenCosmetics = new Set, this.typeClips = new Map, this.ctx = {
```

#### 936. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7198` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7198) · [Before (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7198)

```diff
-           CC.frame++, CC.lit = this.sh.wc.Jr, CC.offset = this.sh.fh, CC.timeS = this.sh.QJ / 1e3;
+           ss.frame++, ss.lit = this.Ca.jH.rA, ss.offset = this.Ca.za, ss.timeS = this.Ca.kp / 1e3;
```

#### 937. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7204` → after: `L7204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7204) · [Before (L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7204)

```diff
-           of Object.values(Kv.l)) this.loadCosmetic(DC)
+           of Object.values(Uv.o)) this.loadCosmetic(Qs)
```

#### 938. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7208-L7209` → after: `L7208-L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7208-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7208-L7209) · [Before (L7208-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7208-L7209)

```diff
-         const oC = this.sh.wc.kH;
-         if (aC = CC, !av.m.includes(aC) || !oC.hasType(CC)) return null;
+         const Ts = this.Ca.jH.KV;
+         if (ws = ss, !lv.l.includes(ws) || !Ts.hasType(ss)) return null;
```

#### 939. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7211` → after: `L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7211) · [Before (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7211)

```diff
-         const PC = (0, UC.i)(CC, DC, !1),
+         const Ds = (0, rs.l)(ss, Qs, !1),
```

#### 940. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7214` → after: `L7214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7214) · [Before (L7214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7214)

```diff
-           } = UC.c[CC];
+           } = rs.d[ss];
```

#### 941. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7216` → after: `L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7216) · [Before (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7216)

```diff
-         const KC = null !== (lC = Pv.b[CC].meshMetadata.modelYRotationOffset) && void 0 !== lC ? lC : 0;
+         const ls = null !== (fs = Fv.d[ss].meshMetadata.modelYRotationOffset) && void 0 !== fs ? fs : 0;
```

#### 942. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7223` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7223) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7223)

```diff
-         const oC = (0, Av.d)(CC, void 0);
+         const Ts = (0, vv.h)(ss, void 0);
```

#### 943. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7225-L7226` → after: `L7225-L7226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7225-L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7225-L7226) · [Before (L7225-L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7225-L7226)

```diff
-         const aC = this.sh.wc.kH,
-           PC = `${CC}|${Kv.d}`;
+         const ws = this.Ca.jH.KV,
+           Ds = `${ss}|${Uv.e}`;
```

#### 944. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7228-L7230` → after: `L7228-L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7228-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7228-L7230) · [Before (L7228-L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7228-L7230)

```diff
-             const oC = [lC, ...lC.getChildTransformNodes()].find((CC => CC.name === Kv.d));
-             if (!oC) return console.error(`Cosmetic model ${DC} has no ${Kv.d} node`), !1;
-             const aC = CC.wc.kH;
+             const Ts = [fs, ...fs.getChildTransformNodes()].find((ss => ss.name === Uv.e));
+             if (!Ts) return console.error(`Cosmetic model ${Qs} has no ${Uv.e} node`), !1;
+             const ws = ss.jH.KV;
```

#### 945. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7232` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7232) · [Before (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7232)

```diff
-               mc: 4,
+               gH: 4,
```

#### 946. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7242` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7242) · [Before (L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7242)

```diff
-             for (const PC of oC.getChildMeshes()) PC.material && CC.wc.sH(PC);
+             for (const Ds of Ts.getChildMeshes()) Ds.material && ss.jH.GV(Ds);
```

#### 947. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7244` → after: `L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7244) · [Before (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7244)

```diff
-           }(this.sh, PC, oC)) return this.brokenCosmetics.add(CC), null;
+           }(this.Ca, Ds, Ts)) return this.brokenCosmetics.add(ss), null;
```

#### 948. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7247` → after: `L7247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7247) · [Before (L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7247)

```diff
-         KC || (KC = new Lv.g(aC, PC, (0, Lv.o)(aC, AC)), this.typeClips.set(PC, KC)), aC.setScale(AC, DC, DC, DC), aC.set(AC, "aOpacity", 1), aC.set(AC, "aOverlayColour", 0, 0, 0, 0), aC.set(AC, "aHueColour", 0, 0, 0, 0), aC.set(AC, "aLightLevels", NC.c), aC.setPickable(AC, !1),  … [truncated]
+         ls || (ls = new Hv.g(ws, Ds, (0, Hv.p)(ws, Ks)), this.typeClips.set(Ds, ls)), ws.setScale(Ks, Qs, Qs, Qs), ws.set(Ks, "aOpacity", 1), ws.set(Ks, "aOverlayColour", 0, 0, 0, 0), ws.set(Ks, "aHueColour", 0, 0, 0, 0), ws.set(Ks, "aLightLevels", sQ.c), ws.setPickable(Ks, !1),  … [truncated]
```

#### 949. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7250` → after: `L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7250) · [Before (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7250)

```diff
-           perch: new Qv(this.sh, AC, lC)
+           perch: new yv(this.Ca, Ks, fs)
```

#### 950. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7257` → after: `L7257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7257) · [Before (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7257)

```diff
-         this.cosmeticLoads.has(CC) || (this.cosmeticLoads.add(CC), (0, Av.c)(this.sh, CC, void 0, {
+         this.cosmeticLoads.has(ss) || (this.cosmeticLoads.add(ss), (0, vv.d)(this.Ca, ss, void 0, {
```

#### 951. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7261` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7261) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7261)

```diff
-           this.brokenCosmetics.add(CC), console.error(`Failed to load cosmetic model ${CC}:`, DC)
+           this.brokenCosmetics.add(ss), console.error(`Failed to load cosmetic model ${ss}:`, Qs)
```

#### 952. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7265` → after: `L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7265) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7265)

```diff
-         const aC = new yv(this.sh, CC, DC, lC, oC, (CC => {
+         const ws = new nv(this.Ca, ss, Qs, fs, Ts, (ss => {
```

#### 953. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7268` → after: `L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7268) · [Before (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7268)

```diff
-         return 0 === this.models.size && this.sh.on("beforeRender", this.onBeforeRender), this.models.add(aC), aC
+         return 0 === this.models.size && this.Ca.on("beforeRender", this.onBeforeRender), this.models.add(ws), ws
```

#### 954. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7274` → after: `L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7274) · [Before (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7274)

```diff
-         this.models.delete(CC) && 0 === this.models.size && this.sh.off("beforeRender", this.onBeforeRender)
+         this.models.delete(ss) && 0 === this.models.size && this.Ca.off("beforeRender", this.onBeforeRender)
```

#### 955. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7279` → after: `L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7279) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7279)

```diff
-         this.sh = CC, this.id = DC, this.yawOffset = lC, this.cosmetic = oC, this.writeLight = aC, this.onDispose = PC, this.pos = [0, 0, 0], this.yaw = 0, this.posed = !1, this.visible = !1, this.needsPlace = !1, this.needsRelight = !1, this.placedOffset = [NaN, NaN, NaN], this. … [truncated]
+         this.Ca = ss, this.id = Qs, this.yawOffset = fs, this.cosmetic = Ts, this.writeLight = ws, this.onDispose = Ds, this.pos = [0, 0, 0], this.yaw = 0, this.posed = !1, this.visible = !1, this.needsPlace = !1, this.needsRelight = !1, this.placedOffset = [NaN, NaN, NaN], this. … [truncated]
```

#### 956. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7282)

```diff
-         this.uQ || (this.posed && CC[0] === this.pos[0] && CC[1] === this.pos[1] && CC[2] === this.pos[2] || (this.pos[0] = CC[0], this.pos[1] = CC[1], this.pos[2] = CC[2], this.needsRelight = !0), this.yaw = DC, this.posed = !0, this.needsPlace = !0)
+         this.nO || (this.posed && ss[0] === this.pos[0] && ss[1] === this.pos[1] && ss[2] === this.pos[2] || (this.pos[0] = ss[0], this.pos[1] = ss[1], this.pos[2] = ss[2], this.needsRelight = !0), this.yaw = Qs, this.posed = !0, this.needsPlace = !0)
```

#### 957. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7285` → after: `L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7285) · [Before (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7285)

```diff
-         if (!this.uQ && CC !== this.visible) {
+         if (!this.nO && ss !== this.visible) {
```

#### 958. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7293-L7295` → after: `L7293-L7295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7293-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7293-L7295) · [Before (L7293-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7293-L7295)

```diff
-         if (this.uQ || CC === this.clip) return;
-         const aC = this.sh.wc.kH;
-         null === (DC = this.playing) || void 0 === DC || DC.writeRest(aC, this.id), this.clip = CC, this.playing = null === CC ? null : null !== (lC = null === (oC = this.cosmetic) || void 0 === oC ? void 0 : oC.clips.get(CC)) && void 0 !== lC ? lC : null
+         if (this.nO || ss === this.clip) return;
+         const ws = this.Ca.jH.KV;
+         null === (Qs = this.playing) || void 0 === Qs || Qs.writeRest(ws, this.id), this.clip = ss, this.playing = null === ss ? null : null !== (fs = null === (Ts = this.cosmetic) || void 0 === Ts ? void 0 : Ts.clips.get(ss)) && void 0 !== fs ? fs : null
```

#### 959. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7299` → after: `L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7299) · [Before (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7299)

```diff
-         this.uQ || (null === (DC = this.cosmetic) || void 0 === DC || DC.perch.set(CC), this.needsPlace = !0)
+         this.nO || (null === (Qs = this.cosmetic) || void 0 === Qs || Qs.perch.set(ss), this.needsPlace = !0)
```

#### 960. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7302` → after: `L7302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7302) · [Before (L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7302)

```diff
-         this.uQ || (this.uQ = !0, this.sh.wc.kH.delete(this.id), this.onDispose(this))
+         this.nO || (this.nO = !0, this.Ca.jH.KV.delete(this.id), this.onDispose(this))
```

#### 961. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7306-L7307` → after: `L7306-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7306-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7306-L7307) · [Before (L7306-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7306-L7307)

```diff
-         const lC = this.sh.wc.kH;
-         if (!(this.visible && this.posed)) return void(this.needsPlace && (lC.fn(this.id, !1), this.needsPlace = !1));
+         const fs = this.Ca.jH.KV;
+         if (!(this.visible && this.posed)) return void(this.needsPlace && (fs.JG(this.id, !1), this.needsPlace = !1));
```

#### 962. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7325` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7325) · [Before (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7325)

```diff
-           lC.fn(this.id, !0), this.needsPlace = !1
+           fs.JG(this.id, !0), this.needsPlace = !1
```

#### 963. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7330)

```diff
-         const [CC, DC, lC] = this.pos, oC = (0, NC.g)(this.sh, [CC, DC + .25, lC]), {
+         const [ss, Qs, fs] = this.pos, Ts = (0, sQ.g)(this.Ca, [ss, Qs + .25, fs]), {
```

#### 964. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7341` → after: `L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7341) · [Before (L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7341)

```diff
-     var iv = lC(40851);
+     var Nv = fs(40791);
```

#### 965. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7344` → after: `L7344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7344) · [Before (L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7344)

```diff
-     class Ev extends iv.b {
+     class jv extends Nv.c {
```

#### 966. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7346` → after: `L7346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7346) · [Before (L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7346)

```diff
-         super(), this.mc = CC, this.queue = void 0, this.length = 0, this.cursor = 0, this.speed = 0, this.queue = new Float32Array(4 * CC)
+         super(), this.gH = ss, this.queue = void 0, this.length = 0, this.cursor = 0, this.speed = 0, this.queue = new Float32Array(4 * ss)
```

#### 967. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7353` → after: `L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7353) · [Before (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7353)

```diff
-         if (this.cursor >= this.length) return this.speed = 0, void zC.tQ.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, CC, DC);
+         if (this.cursor >= this.length) return this.speed = 0, void os.rO.TransformCoordinatesFromFloatsToRef(0, -1e3, 0, ss, Qs);
```

#### 968. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7355` → after: `L7355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7355) · [Before (L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7355)

```diff
-         this.cursor++, this.speed = this.queue[aC + 3], zC.tQ.TransformCoordinatesFromFloatsToRef(this.queue[aC], this.queue[aC + 1], this.queue[aC + 2], CC, DC)
+         this.cursor++, this.speed = this.queue[ws + 3], os.rO.TransformCoordinatesFromFloatsToRef(this.queue[ws], this.queue[ws + 1], this.queue[ws + 2], ss, Qs)
```

#### 969. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7366` → after: `L7366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7366) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7366)

```diff
-     var xv = lC(41241);
+     var Cv = fs(41207);
```

#### 970. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7371-L7375` → after: `L7371-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7371-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7371-L7375) · [Before (L7371-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7371-L7375)

```diff
-         this.sh = CC, this.system = DC, this.onFree = aC, this.box = void 0, this.points = null, this.boxAt = new zC.tQ, this.pointsAt = new zC.tQ, this.lifeMs = void 0, this.mc = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stopped = !1 … [truncated]
-         const LC = null !== (PC = lC.dir1) && void 0 !== PC ? PC : nv,
-           vC = null !== (AC = lC.dir2) && void 0 !== AC ? AC : nv,
-           bC = null !== (KC = oC.half) && void 0 !== KC ? KC : [0, 0, 0];
-         this.box = DC.createBoxEmitter(new zC.tQ(LC[0], LC[1], LC[2]), new zC.tQ(vC[0], vC[1], vC[2]), new zC.tQ(-bC[0], -bC[1], -bC[2]), new zC.tQ(bC[0], bC[1], bC[2])), this.boxAt.set(oC.pos[0], oC.pos[1], oC.pos[2]), DC.emitter = this.boxAt, DC.manualEmitCount = 0, DC.onAnimat … [truncated]
+         this.Ca = ss, this.system = Qs, this.onFree = ws, this.box = void 0, this.points = null, this.boxAt = new os.rO, this.pointsAt = new os.rO, this.lifeMs = void 0, this.gH = void 0, this.stopTimer = null, this.stopAt = 0, this.running = !1, this.idle = !0, this.stopped = !1 … [truncated]
+         const Fs = null !== (Ds = fs.dir1) && void 0 !== Ds ? Ds : kv,
+           vs = null !== (Ks = fs.dir2) && void 0 !== Ks ? Ks : kv,
+           Us = null !== (ls = Ts.half) && void 0 !== ls ? ls : [0, 0, 0];
+         this.box = Qs.createBoxEmitter(new os.rO(Fs[0], Fs[1], Fs[2]), new os.rO(vs[0], vs[1], vs[2]), new os.rO(-Us[0], -Us[1], -Us[2]), new os.rO(Us[0], Us[1], Us[2])), this.boxAt.set(Ts.pos[0], Ts.pos[1], Ts.pos[2]), Qs.emitter = this.boxAt, Qs.manualEmitCount = 0, Qs.onAnimat … [truncated]
```

#### 971. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7379` → after: `L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7379) · [Before (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7379)

```diff
-         }, (0, dC.y)(CC, DC), this.setEmitRate(lC.emitRate)
+         }, (0, Is.s)(ss, Qs), this.setEmitRate(fs.emitRate)
```

#### 972. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7382` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7382) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7382)

```diff
-         this.stopped || (this.boxAt.set(CC[0], CC[1], CC[2]), DC && (this.box.minEmitBox.set(-DC[0], -DC[1], -DC[2]), this.box.maxEmitBox.set(DC[0], DC[1], DC[2])), (0, dC.y)(this.sh, this.system))
+         this.stopped || (this.boxAt.set(ss[0], ss[1], ss[2]), Qs && (this.box.minEmitBox.set(-Qs[0], -Qs[1], -Qs[2]), this.box.maxEmitBox.set(Qs[0], Qs[1], Qs[2])), (0, Is.s)(this.Ca, this.system))
```

#### 973. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7385` → after: `L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7385) · [Before (L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7385)

```diff
-         this.stopped || (this.system.emitRate = CC, CC > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, dC.y)(this.sh, this.system)))
+         this.stopped || (this.system.emitRate = ss, ss > 0 && (this.useBox(), this.system.manualEmitCount = -1, this.clearStopTimer(), this.start(), (0, Is.s)(this.Ca, this.system)))
```

#### 974. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7392` → after: `L7392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7392) · [Before (L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7392)

```diff
-         const oC = this.points ??= new Ev(this.mc);
+         const Ts = this.points ??= new jv(this.gH);
```

#### 975. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7397` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7397) · [Before (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7397)

```diff
-           KC = Math.min(lC, oC.mc - oC.length);
+           ls = Math.min(fs, Ts.gH - Ts.length);
```

#### 976. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7420` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7420) · [Before (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7420)

```diff
-         (0, dC.y)(this.sh, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
+         (0, Is.s)(this.Ca, this.system), this.start(), this.system.emitRate > 0 || this.stopAfterLifetime()
```

#### 977. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7439` → after: `L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7439) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7439)

```diff
-         this.sh = CC, this.live = new Set, this.textures = new Map
+         this.Ca = ss, this.live = new Set, this.textures = new Map
```

#### 978. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7442` → after: `L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7442) · [Before (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7442)

```diff
-         return this.sh.wc.YV().particlesEnabled
+         return this.Ca.jH.Rm().particlesEnabled
```

#### 979. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7447-L7449` → after: `L7447-L7449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7447-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7447-L7449) · [Before (L7447-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7447-L7449)

```diff
-           aC = this.sh.wc.gH(`game|${oC}`, CC.mc);
-         aC.texture = this.texture(CC.texture, null === (lC = CC.mipmaps) || void 0 === lC || lC), (0, xv.e)(aC, CC);
-         const PC = new wv(this.sh, aC, CC, DC, (CC => {
+           ws = this.Ca.jH.mV(`game|${Ts}`, ss.gH);
+         ws.texture = this.texture(ss.texture, null === (fs = ss.mipmaps) || void 0 === fs || fs), (0, Cv.c)(ws, ss);
+         const Ds = new hv(this.Ca, ws, ss, Qs, (ss => {
```

#### 980. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7455` → after: `L7455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7455) · [Before (L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7455)

```diff
-         (0, TC.k)(this.sh, CC)
+         (0, us.l)(this.Ca, ss)
```

#### 981. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7458` → after: `L7458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7458) · [Before (L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7458)

```diff
-         "critical" === CC && (0, TC.i)(this.sh, TC.m, [DC[0], DC[1], DC[2]], lC)
+         "critical" === ss && (0, us.j)(this.Ca, us.n, [Qs[0], Qs[1], Qs[2]], fs)
```

#### 982. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7463` → after: `L7463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7463) · [Before (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7463)

```diff
-         for (const CC of this.textures.values())(0, EC.B)(CC);
+         for (const ss of this.textures.values())(0, Ns.F)(ss);
```

#### 983. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7467` → after: `L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7467) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7467)

```diff
-         const lC = "string" === typeof CC ? `${CC}|${DC?"mips":"flat"}` : `|${CC.kind}`;
+         const fs = "string" === typeof ss ? `${ss}|${Qs?"mips":"flat"}` : `|${ss.kind}`;
```

#### 984. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7470-L7471` → after: `L7470-L7471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7470-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7470-L7471) · [Before (L7470-L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7470-L7471)

```diff
-           const aC = this.sh.wc.YV();
-           oC = "string" === typeof CC ? (0, EC.s)(aC, (0, rC.f)(CC), DC) : function(CC) {
+           const ws = this.Ca.jH.Rm();
+           Ts = "string" === typeof ss ? (0, Ns.v)(ws, (0, As.h)(ss), Qs) : function(ss) {
```

#### 985. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7477` → after: `L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7477) · [Before (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7477)

```diff
-                 samplingMode: EC.f.nearest,
+                 samplingMode: Ns.h.nearest,
```

#### 986. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7480-L7481` → after: `L7480-L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7480-L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7480-L7481) · [Before (L7480-L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7480-L7481)

```diff
-               oC = (0, nC.i)(CC, "smokePuff", lC),
-               aC = (0, nC.g)(oC);
+               Ts = (0, Gs.m)(ss, "smokePuff", fs),
+               ws = (0, Gs.k)(Ts);
```

#### 987. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7484` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7484) · [Before (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7484)

```diff
-             })), (0, nC.T)(oC, !0, !1), (0, EC.T)(oC), oC
+             })), (0, Gs.I)(Ts, !0, !1), (0, Ns.V)(Ts), Ts
```

#### 988. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7493-L7494` → after: `L7493-L7494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7493-L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7493-L7494) · [Before (L7493-L7494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7493-L7494)

```diff
-         this.sh = CC, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = CC => {
-           this.offset = (this.offset + Math.min(CC, 250) / 1e3 * 1.2 * jv) % 1, (0, nC.H)(this.material, -this.offset)
+         this.Ca = ss, this.node = null, this.material = null, this.look = "", this.offset = 0, this.slide = ss => {
+           this.offset = (this.offset + Math.min(ss, 250) / 1e3 * 1.2 * Lv) % 1, (0, Gs.A)(this.material, -this.offset)
```

#### 989. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7499-L7500` → after: `L7499-L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7499-L7500) · [Before (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7499-L7500)

```diff
-         const DC = this.sh.wc,
-           lC = (0, RC.m)(DC, "routeChevrons", function(CC) {
+         const Qs = this.Ca.jH,
+           fs = (0, ns.k)(Qs, "routeChevrons", function(ss) {
```

#### 990. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7508` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7508) · [Before (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7508)

```diff
-                 hC = LC[1] - lC + .04,
+                 as = Fs[1] - fs + .04,
```

#### 991. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7513` → after: `L7513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7513) · [Before (L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7513)

```diff
-               aC.push(cC - .5 * vC + QC, hC, kC - .5 * bC + rC), aC.push(cC - .5 * vC - QC, hC, kC - .5 * bC - rC), aC.push(cC + .5 * vC + QC, hC, kC + .5 * bC + rC), aC.push(cC + .5 * vC - QC, hC, kC + .5 * bC - rC), PC.push(0, yC, 1, yC, 0, iC, 1, iC), AC.push(XC, XC + 1, XC +  … [truncated]
+               ws.push(Hs - .5 * vs + Os, as, Bs - .5 * Us + As), ws.push(Hs - .5 * vs - Os, as, Bs - .5 * Us - As), ws.push(Hs + .5 * vs + Os, as, Bs + .5 * Us + As), ws.push(Hs + .5 * vs - Os, as, Bs + .5 * Us - As), Ds.push(0, Ms, 1, Ms, 0, ys, 1, ys), Ks.push(es, es + 1, es +  … [truncated]
```

#### 992. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7520` → after: `L7520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7520) · [Before (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7520)

```diff
-         lC.material = this.materialFor(CC.colour, CC.alpha), lC.zr = !1, lC.receiveShadows = !1, lC.qQ = !0, DC.Nr(lC, !1, CC.cells[0].pos), this.node = lC, this.sh.on("afterRender", this.slide)
+         fs.material = this.materialFor(ss.colour, ss.alpha), fs.iA = !1, fs.receiveShadows = !1, fs.JO = !0, Qs.EA(fs, !1, ss.cells[0].pos), this.node = fs, this.Ca.on("afterRender", this.slide)
```

#### 993. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7527` → after: `L7527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7527) · [Before (L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7527)

```diff
-         this.node && (this.sh.off("afterRender", this.slide), this.node.dispose(), this.node = null)
+         this.node && (this.Ca.off("afterRender", this.slide), this.node.dispose(), this.node = null)
```

#### 994. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7530` → after: `L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7530) · [Before (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7530)

```diff
-         const lC = `${CC} ${DC}`;
+         const fs = `${ss} ${Qs}`;
```

#### 995. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7532` → after: `L7532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7532) · [Before (L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7532)

```diff
-         this.material && this.look === lC || (null === (oC = this.material) || void 0 === oC || oC.dispose(!0, !0), this.material = tL(this.sh.wc.YV(), CC, DC), this.look = lC);
+         this.material && this.look === fs || (null === (Ts = this.material) || void 0 === Ts || Ts.dispose(!0, !0), this.material = VF(this.Ca.jH.Rm(), ss, Qs), this.look = fs);
```

#### 996. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7536` → after: `L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7536) · [Before (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7536)

```diff
-     var Bv = lC(38804);
+     var tv = fs(38725);
```

#### 997. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7547-L7548` → after: `L7547-L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7547-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7547-L7548) · [Before (L7547-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7547-L7548)

```diff
-         this.target.heading = oC, this.target.pitch = aC, (0, Bv.m)([CC[0], CC[1], CC[2]], this.target);
-         const PC = DC > 0 ? DC : 0;
+         this.target.heading = Ts, this.target.pitch = ws, (0, tv.p)([ss[0], ss[1], ss[2]], this.target);
+         const Ds = Qs > 0 ? Qs : 0;
```

#### 998. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7552` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7552) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7552)

```diff
-           heading: (0, Bv.y)(oC, this.target.heading),
+           heading: (0, tv.C)(Ts, this.target.heading),
```

#### 999. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7564` → after: `L7564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7564) · [Before (L7564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7564)

```diff
-           PC = aC >= 1 ? 1 : (0, Bv.n)(aC),
+           Ds = ws >= 1 ? 1 : (0, tv.q)(ws),
```

#### 1000. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7575` → after: `L7575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7575) · [Before (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7575)

```diff
-         this.sh = CC, this.followsPlayer = DC, this.now = lC, this.turn = new sv, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
+         this.Ca = ss, this.followsPlayer = Qs, this.now = fs, this.turn = new Jv, this.by = [0, 0], this.listening = !1, this.onFrame = () => {
```

#### 1001. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7580-L7581` → after: `L7580-L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7580-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7580-L7581) · [Before (L7580-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7580-L7581)

```diff
-             } = this.sh;
-           DC.heading = (0, Bv.v)(DC.heading + this.by[0]), DC.pitch = (0, Bv.i)(DC.pitch + this.by[1]), DC.K4(), CC || this.stopListening()
+             } = this.Ca;
+           Qs.heading = (0, tv.z)(Qs.heading + this.by[0]), Qs.pitch = (0, tv.h)(Qs.pitch + this.by[1]), Qs.K9(), ss || this.stopListening()
```

#### 1002. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7587-L7588` → after: `L7587-L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7587-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7587-L7588) · [Before (L7587-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7587-L7588)

```diff
-         } = this.sh;
-         this.followsPlayer() && this.turn.start(CC, DC, this.now(), lC.heading, lC.pitch) && (this.listening || (this.listening = !0, this.sh.on("beforeInputs", this.onFrame)))
+         } = this.Ca;
+         this.followsPlayer() && this.turn.start(ss, Qs, this.now(), fs.heading, fs.pitch) && (this.listening || (this.listening = !0, this.Ca.on("beforeInputs", this.onFrame)))
```

#### 1003. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7594` → after: `L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7594) · [Before (L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7594)

```diff
-         this.listening && (this.listening = !1, this.sh.off("beforeInputs", this.onFrame))
+         this.listening && (this.listening = !1, this.Ca.off("beforeInputs", this.onFrame))
```

#### 1004. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7597` → after: `L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7597) · [Before (L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7597)

```diff
-     var Uv = lC(39688);
+     var uv = fs(39616);
```

#### 1005. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7600` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7600) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7600)

```diff
-         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new uv(CC), this.meshes = new NL(CC), this.pools … [truncated]
+         this.particles = void 0, this.meshes = void 0, this.pools = void 0, this.routeChevrons = void 0, this.entityPresentation = void 0, this.mobModels = void 0, this.cameraFar = void 0, this.cameraTurn = void 0, this.particles = new Zv(ss), this.meshes = new Qv(ss), this.pools … [truncated]
```

#### 1006. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7603` → after: `L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7603) · [Before (L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7603)

```diff
-         return Boolean(rC.e.getModelOverride(CC))
+         return Boolean(As.d.getModelOverride(ss))
```

#### 1007. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7635-L7639` → after: `L7635-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7635-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7635-L7639) · [Before (L7635-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7635-L7639)

```diff
-     var dv = lC(1541),
-       Mv = lC(5488),
-       Iv = lC(41110),
-       ev = lC(2088),
-       qv = lC(2058);
+     var pv = fs(1461),
+       xv = fs(5484),
+       qv = fs(41075),
+       mv = fs(2010),
+       iv = fs(1982);
```

#### 1008. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7763` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7763) · [Before (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7763)

```diff
-         super(`${tv.name} has been mutated during iteration`)
+         super(`${Vv.name} has been mutated during iteration`)
```

#### 1009. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7774-L7775` → after: `L7774-L7775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7774-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7774-L7775) · [Before (L7774-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7774-L7775)

```diff
-         const PC = (0, GC.d)().blockDataOwner.getBlockData(CC[0], CC[1], CC[2]),
-           AC = null !== (DC = null === PC || void 0 === PC || null === (lC = PC.persisted) || void 0 === lC || null === (oC = lC.shared) || void 0 === oC ? void 0 : oC.passkeyLastUpdated) && void 0 !== DC ? DC : 0;
+         const Ds = (0, Rs.e)().blockDataOwner.getBlockData(ss[0], ss[1], ss[2]),
+           Ks = null !== (Qs = null === Ds || void 0 === Ds || null === (fs = Ds.persisted) || void 0 === fs || null === (Ts = fs.shared) || void 0 === Ts ? void 0 : Ts.passkeyLastUpdated) && void 0 !== Qs ? Qs : 0;
```

#### 1010. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7785-L7793` → after: `L7785-L7793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7785-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7785-L7793) · [Before (L7785-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7785-L7793)

```diff
-     var fv = lC(41251),
-       Gv = lC(41264),
-       gv = lC(41273),
-       zv = lC(5466),
-       Yv = lC(5551),
-       Nv = lC(1523),
-       pv = lC(41278),
-       Cb = lC(5477),
-       Db = lC(5424);
+     var Rv = fs(41217),
+       Pv = fs(41237),
+       ov = fs(41239),
+       Sv = fs(5459),
+       sU = fs(5546),
+       QU = fs(1452),
+       fU = fs(41244),
+       TU = fs(5473),
+       wU = fs(5419);
```

#### 1011. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7796-L7798` → after: `L7796-L7798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7796-L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7796-L7798) · [Before (L7796-L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7796-L7798)

```diff
-         this.sh = CC, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
-           const lC = this.sh.camera.b_;
-           this.sh.iZ.joC(this.sh.GV).cameraZoomChanged(DC, CC), 0 !== lC && 0 === this.sh.camera.b_ && this.disableFrontFacing()
+         this.Ca = ss, this.temporaryThirdPersonTimeout = null, this.startedTemporaryThirdPersonFromFirstPerson = !1, this.locked = !1, this.lockedZoom = 0, this.deferredZoom = null, this.deferredThirdPersonEndsAt = null, this.thirdPersonHeld = !1, this.zoomKeysHeld = new Set, thi … [truncated]
+           const fs = this.Ca.camera.Y_;
+           this.Ca.YC.WTs(this.Ca.qm).cameraZoomChanged(Qs, ss), 0 !== fs && 0 === this.Ca.camera.Y_ && this.disableFrontFacing()
```

#### 1012. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7800` → after: `L7800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7800) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7800)

```diff
-         const DC = yC.h.subscribe("SwapCameraZoom", (() => {
+         const Qs = Ms.k.subscribe("SwapCameraZoom", (() => {
```

#### 1013. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7803` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7803) · [Before (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7803)

```diff
-           lC = cL.d.subscribe("playerZoom", (CC => {
+           fs = OF.b.subscribe("playerZoom", (ss => {
```

#### 1014. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7806` → after: `L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7806) · [Before (L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7806)

```diff
-           oC = cL.d.subscribe("holdThirdPerson", (CC => {
+           Ts = OF.b.subscribe("holdThirdPerson", (ss => {
```

#### 1015. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7810` → after: `L7810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7810) · [Before (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7810)

```diff
-           this.endTemporaryThirdPerson(), this.sh.camera.r_.reset(), yC.h.unsubscribe(DC), lC(), oC()
+           this.endTemporaryThirdPerson(), this.Ca.camera.S_.reset(), Ms.k.unsubscribe(Qs), fs(), Ts()
```

#### 1016. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7818` → after: `L7818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7818) · [Before (L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7818)

```diff
-         if (CC) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.sh.camera.b_, void(this.locked = !0);
+         if (ss) return this.endTemporaryThirdPerson(), this.disableFrontFacing(), this.lockedZoom = this.Ca.camera.Y_, void(this.locked = !0);
```

#### 1017. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7829` → after: `L7829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7829) · [Before (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7829)

```diff
-         return this.locked ? null !== (CC = null === (DC = this.deferredZoom) || void 0 === DC ? void 0 : DC.zoom) && void 0 !== CC ? CC : this.lockedZoom : this.sh.camera.b_
+         return this.locked ? null !== (ss = null === (Qs = this.deferredZoom) || void 0 === Qs ? void 0 : Qs.zoom) && void 0 !== ss ? ss : this.lockedZoom : this.Ca.camera.Y_
```

#### 1018. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7835-L7836` → after: `L7835-L7836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7835-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7835-L7836) · [Before (L7835-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7835-L7836)

```diff
-             const CC = this.sh.iZ.getState(this.sh.GV, "cameraShake").frontFacing;
-             if (!(0 === this.sh.camera.b_ && !CC)) return;
+             const ss = this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing;
+             if (!(0 === this.Ca.camera.Y_ && !ss)) return;
```

#### 1019. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7848` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7848) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7848)

```diff
-         DC ? this.zoomKeysHeld.add(CC) : this.zoomKeysHeld.delete(CC), this.sh.iZ.getState(this.sh.GV, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, DC && !this.sh.vx.canUseZoomKey && yC.h.zb("showBottomMessage", {
+         Qs ? this.zoomKeysHeld.add(ss) : this.zoomKeysHeld.delete(ss), this.Ca.YC.getState(this.Ca.qm, "playerCameraAdjustment").zoomKeyPressed = this.zoomKeysHeld.size > 0, Qs && !this.Ca.aG.canUseZoomKey && Ms.k.oU("showBottomMessage", {
```

#### 1020. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7862` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7862) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7862)

```diff
-         const DC = CC - this.sh.camera.b_;
+         const Qs = ss - this.Ca.camera.Y_;
```

#### 1021. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7870-L7871` → after: `L7870-L7871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7870-L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7870-L7871) · [Before (L7870-L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7870-L7871)

```diff
-         const DC = this.sh.camera.b_;
-         CC < 0 ? this.sh.camera.b_ = 0 : CC > (this.sh.vx.maxPlayerZoom || 10) ? this.sh.camera.b_ = this.sh.vx.maxPlayerZoom || 10 : this.sh.camera.b_ = CC, this.onCameraZoomSet(DC, CC)
+         const Qs = this.Ca.camera.Y_;
+         ss < 0 ? this.Ca.camera.Y_ = 0 : ss > (this.Ca.aG.maxPlayerZoom || 10) ? this.Ca.camera.Y_ = this.Ca.aG.maxPlayerZoom || 10 : this.Ca.camera.Y_ = ss, this.onCameraZoomSet(Qs, ss)
```

#### 1022. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7874` → after: `L7874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7874) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7874)

```diff
-         this.sh.iZ.joC(this.sh.GV).shouldChangeCameraZoom(CC) && (0 === this.sh.camera.b_ && 1 === CC ? CC++ : 2 === this.sh.camera.b_ && -1 === CC && CC--, this.setCameraZoomNoValidation(this.sh.camera.b_ + CC))
+         this.Ca.YC.WTs(this.Ca.qm).shouldChangeCameraZoom(ss) && (0 === this.Ca.camera.Y_ && 1 === ss ? ss++ : 2 === this.Ca.camera.Y_ && -1 === ss && ss--, this.setCameraZoomNoValidation(this.Ca.camera.Y_ + ss))
```

#### 1023. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7877` → after: `L7877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7877) · [Before (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7877)

```diff
-         this.locked || (this.sh.iZ.getState(this.sh.GV, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.sh.camera.b_ ? this.setCameraZoom(this.sh.vx.zoomOutDistance || 3) : (this.setCameraZoom(this.sh.vx.zoomOutDistance || 3), 0 !== th … [truncated]
+         this.locked || (this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing ? (this.disableFrontFacing(), this.setCameraZoom(0)) : 0 === this.Ca.camera.Y_ ? this.setCameraZoom(this.Ca.aG.zoomOutDistance || 3) : (this.setCameraZoom(this.Ca.aG.zoomOutDistance || 3), 0 !== th … [truncated]
```

#### 1024. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7880` → after: `L7880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7880) · [Before (L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7880)

```diff
-         this.sh.iZ.getState(this.sh.GV, "cameraShake").frontFacing = !1, this.sh.camera.Xy[0] = 0, this.sh.camera.Xy[1] = 0, this.sh.camera.Xy[2] = 0
+         this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing = !1, this.Ca.camera.TM[0] = 0, this.Ca.camera.TM[1] = 0, this.Ca.camera.TM[2] = 0
```

#### 1025. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7883` → after: `L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7883) · [Before (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7883)

```diff
-         this.sh.iZ.getState(this.sh.GV, "cameraShake").frontFacing = !0, this.sh.camera.Xy[0] = Math.PI, this.sh.camera.Xy[1] = 0, this.sh.camera.Xy[2] = Math.PI
+         this.Ca.YC.getState(this.Ca.qm, "cameraShake").frontFacing = !0, this.Ca.camera.TM[0] = Math.PI, this.Ca.camera.TM[1] = 0, this.Ca.camera.TM[2] = Math.PI
```

#### 1026. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7886` → after: `L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7886) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7886)

```diff
-         this.sh.iZ.joC(this.sh.GV).cameraZoomSet(CC, DC), yC.h.zb("cameraZoomSet", this.sh.camera.b_), 0 === this.sh.camera.b_ && this.disableFrontFacing()
+         this.Ca.YC.WTs(this.Ca.qm).cameraZoomSet(ss, Qs), Ms.k.oU("cameraZoomSet", this.Ca.camera.Y_), 0 === this.Ca.camera.Y_ && this.disableFrontFacing()
```

#### 1027. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7889-L7890` → after: `L7889-L7890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7889-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7889-L7890) · [Before (L7889-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7889-L7890)

```diff
-     var ob = lC(38728),
-       ab = lC(41286);
+     var KU = fs(38664),
+       lU = fs(41246);
```

#### 1028. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7900` → after: `L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7900) · [Before (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7900)

```diff
-         this.sh = CC, this.pointerLockWrapper = DC, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = CC => {
+         this.Ca = ss, this.pointerLockWrapper = Qs, this.active = !1, this.hasPoint = !1, this.clientX = 0, this.clientY = 0, this.tapListener = null, this.onPointerMove = ss => {
```

#### 1029. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7904` → after: `L7904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7904) · [Before (L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7904)

```diff
-           "mouse" !== CC.pointerType ? "pen" !== CC.pointerType && !bb(CC) || !this.sh.container.element.contains(CC.target) || (0, ob.k)(CC.target) || null === (DC = this.tapListener) || void 0 === DC || DC.call(this, CC.clientX, CC.clientY) : this.followPoint(CC.clientX, CC.cli … [truncated]
+           "mouse" !== ss.pointerType ? "pen" !== ss.pointerType && !BU(ss) || !this.Ca.container.element.contains(ss.target) || (0, KU.j)(ss.target) || null === (Qs = this.tapListener) || void 0 === Qs || Qs.call(this, ss.clientX, ss.clientY) : this.followPoint(ss.clientX, ss.cli … [truncated]
```

#### 1030. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7908` → after: `L7908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7908) · [Before (L7908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7908)

```diff
-         CC !== this.active && (this.active = CC, this.sh.container.Rm(!CC), CC ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(Lb)) : (window.removeEventListener(" … [truncated]
+         ss !== this.active && (this.active = ss, this.Ca.container.WE(!ss), ss ? (window.addEventListener("pointermove", this.onPointerMove), window.addEventListener("pointerdown", this.onPointerDown), this.pointerLockWrapper.requestFreeCursor(HU)) : (window.removeEventListener(" … [truncated]
```

#### 1031. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7920` → after: `L7920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7920) · [Before (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7920)

```diff
-         const oC = this.sh.container.canvas.getBoundingClientRect();
+         const Ts = this.Ca.container.canvas.getBoundingClientRect();
```

#### 1032. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L7934` → after: `L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/110.js#L7934) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/110.js#L7934)

```diff
-       return "mouse" === CC.pointerType || !OA.e.get("isTouchScreen")
+       return "mouse" === ss.pointerType || !YK.d.get("isTouchScreen")
```
