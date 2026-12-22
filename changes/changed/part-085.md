# Changed — Bundle Modifications Report (Part 085 / 092)

- **Updated at**: `2026-12-23T00:28 JST`
- **Part**: `85 / 92` (**282** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 084](part-084.md) · [Part 086 →](part-086.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (1042 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 599. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7295` → after: `L6684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6684) · [Before (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7295)

```diff
-       65342: (EE, mE, XE) => {
+       66272: (kk, mk, Gk) => {
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7299-L7305` → after: `L6688-L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6688-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6688-L6694) · [Before (L7299-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7299-L7305)

```diff
-         var uE = XE(65238),
-           OE = XE(65283),
-           pE = XE(65252),
-           lE = XE(65240),
-           UE = XE(42844),
-           DE = XE(756),
-           qE = XE(3947);
+         var Qk = Gk(66134),
+           hk = Gk(66200),
+           ck = Gk(66156),
+           xk = Gk(66142),
+           Hk = Gk(43300),
+           Jk = Gk(745),
+           dk = Gk(3938);
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7308` → after: `L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6697) · [Before (L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7308)

```diff
-             this.hI = EE, this.pointsGenerator = mE, this.seed = uE, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * XE / this.hI) + 1
+             this.Nj = kk, this.pointsGenerator = mk, this.seed = Qk, this.tempChunkCoord = [0, 0], this.chunkSearchRadius = void 0, this.chunkSearchRadius = Math.floor(.5 * Gk / this.Nj) + 1
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7311` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6700) · [Before (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7311)

```diff
-             return this.tempChunkCoord[0] = Math.floor(EE / this.hI), this.tempChunkCoord[1] = Math.floor(mE / this.hI), this.tempChunkCoord
+             return this.tempChunkCoord[0] = Math.floor(kk / this.Nj), this.tempChunkCoord[1] = Math.floor(mk / this.Nj), this.tempChunkCoord
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7321-L7324` → after: `L6710-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6710-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6710-L6713) · [Before (L7321-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7321-L7324)

```diff
-             const XE = EE * this.hI,
-               uE = mE * this.hI,
-               OE = new qE.j(`${EE}|${mE}|${this.seed}`);
-             return [XE + Math.floor(OE.next() * this.hI), uE + Math.floor(OE.next() * this.hI)]
+             const Gk = kk * this.Nj,
+               Qk = mk * this.Nj,
+               hk = new dk.f(`${kk}|${mk}|${this.seed}`);
+             return [Gk + Math.floor(hk.next() * this.Nj), Qk + Math.floor(hk.next() * this.Nj)]
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7327-L7328` → after: `L6716-L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6716-L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6716-L6717) · [Before (L7327-L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7327-L7328)

```diff
-         var IE = XE(65331),
-           cE = XE(65249);
+         var jk = Gk(66256),
+           Mk = Gk(66151);
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7331` → after: `L6720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6720) · [Before (L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7331)

```diff
-             this.numCaveTypes = EE, this.caveTypeToBlockIds = mE, this.caveTypePrioritization = XE, this.hI = uE
+             this.numCaveTypes = kk, this.caveTypeToBlockIds = mk, this.caveTypePrioritization = Gk, this.Nj = Qk
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7342` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6731) · [Before (L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7342)

```diff
-             return new eE(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.hI, this.data.viewJustInnerChunk())
+             return new Xk(this.numCaveTypes, this.caveTypeToBlockIds, this.caveTypePrioritization, this.Nj, this.data.viewJustInnerChunk())
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7364` → after: `L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6757) · [Before (L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7364)

```diff
-         const PE = new Float64Array(2 * DE.A * DE.A);
+         const gk = new Float64Array(2 * Jk.x * Jk.x);
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7367` → after: `L6760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6760) · [Before (L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7367)

```diff
-             this.hI = mE, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new HE(EE, mE, XE, uE), this.native = mE === DE.A && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, cE.e)(EE) : null
+             this.Nj = mk, this.caveMetadataForChunkCache = void 0, this.native = void 0, this.caveMetadataForChunkCache = new Pk(kk, mk, Gk, Qk), this.native = mk === Jk.x && 16 === this.caveMetadataForChunkCache.numCaveTypes ? (0, Mk.N)(kk) : null
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7381-L7383` → after: `L6774-L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6774-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6774-L6776) · [Before (L7381-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7381-L7383)

```diff
-             const DE = new qE.j(`caveBlocks${mE}|${XE}|${uE}`);
-             for (let qE = mE; qE < mE + UE.hI; qE++)
-               for (let CE = uE; CE < uE + UE.hI; CE++) {
+             const Jk = new dk.f(`caveBlocks${mk}|${Gk}|${Qk}`);
+             for (let dk = mk; dk < mk + Hk.Nj; dk++)
+               for (let Zk = Qk; Zk < Qk + Hk.Nj; Zk++) {
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7387` → after: `L6780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6780) · [Before (L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7387)

```diff
-                   if (cE === lE.p) continue;
+                   if (Mk === xk.m) continue;
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7389` → after: `L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6782) · [Before (L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7389)

```diff
-                     ME = Math.min(LE + 1, XE + UE.hI, IE + 1),
+                     ek = Math.min(nk + 1, Gk + Hk.Nj, jk + 1),
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7392` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6785) · [Before (L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7392)

```diff
-                     const pE = "number" === typeof eE ? eE : eE.sample(DE);
+                     const ck = "number" === typeof Xk ? Xk : Xk.sample(Jk);
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7401` → after: `L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6794) · [Before (L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7401)

```diff
-             const lE = new TE(this.caveMetadataForChunkCache, XE, this.hI),
+             const xk = new qk(this.caveMetadataForChunkCache, Gk, this.Nj),
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7407-L7408` → after: `L6800-L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6800-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6800-L6801) · [Before (L7407-L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7407-L7408)

```diff
-               CE = uE.d.create(this.hI, [EE, mE], UE, pE.d.NumFields, lE);
-             return new ME(UE, DE, qE, this.hI, CE)
+               Zk = Qk.e.create(this.Nj, [kk, mk], Hk, ck.d.NumFields, xk);
+             return new ek(Hk, Jk, dk, this.Nj, Zk)
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7411` → after: `L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6804) · [Before (L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7411)

```diff
-             const lE = new TE(this.caveMetadataForChunkCache, XE, this.hI),
+             const xk = new qk(this.caveMetadataForChunkCache, Gk, this.Nj),
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7417-L7419` → after: `L6810-L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6810-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6810-L6812) · [Before (L7417-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7417-L7419)

```diff
-               CE = null === this.native ? lE : new JE(this.native, XE, lE),
-               IE = uE.d.fromInner(OE, this.hI, [EE, mE], UE, pE.d.NumFields, CE);
-             return new ME(UE, DE, qE, this.hI, IE)
+               Zk = null === this.native ? xk : new pk(this.native, Gk, xk),
+               jk = Qk.e.fromInner(hk, this.Nj, [kk, mk], Hk, ck.d.NumFields, Zk);
+             return new ek(Hk, Jk, dk, this.Nj, jk)
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7423` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6816) · [Before (L7423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7423)

```diff
-               lE = DE.A * DE.A;
+               xk = Jk.x * Jk.x;
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7425-L7426` → after: `L6818-L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6818-L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6818-L6819) · [Before (L7425-L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7425-L7426)

```diff
-             for (let qE = mE; qE < mE + DE.A; qE++)
-               for (let EE = XE; EE < XE + DE.A; EE++) OE[UE] = uE.getOrGenerate(qE, EE, pE.g.GroundHeight), OE[lE + UE] = uE.getOrGenerate(qE, EE, pE.g.CavesAllowedBelowY), UE++;
+             for (let dk = mk; dk < mk + Jk.x; dk++)
+               for (let kk = Gk; kk < Gk + Jk.x; kk++) hk[Hk] = Qk.getOrGenerate(dk, kk, ck.g.GroundHeight), hk[xk + Hk] = Qk.getOrGenerate(dk, kk, ck.g.CavesAllowedBelowY), Hk++;
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7445` → after: `L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6838) · [Before (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7445)

```diff
-             if (this.caveMetadataForChunkCache = EE, this.heightmapVals = mE, this.caveGeneratorsPerChunk = [], XE !== DE.A) throw new Error(`Cave generation is not supported for chunk sizes other than ${DE.A}`)
+             if (this.caveMetadataForChunkCache = kk, this.heightmapVals = mk, this.caveGeneratorsPerChunk = [], Gk !== Jk.x) throw new Error(`Cave generation is not supported for chunk sizes other than ${Jk.x}`)
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7448-L7449` → after: `L6841-L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6841-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6841-L6842) · [Before (L7448-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7448-L7449)

```diff
-             const uE = (0, DE.R)(EE),
-               OE = (0, DE.R)(mE);
+             const Qk = (0, Jk.N)(kk),
+               hk = (0, Jk.N)(mk);
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7464` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6857) · [Before (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7464)

```diff
-             for (let uE = 0; uE < this.numCaveTypes; uE++) XE.set(EE, mE, uE, pE.d.FloorY, lE.p), XE.set(EE, mE, uE, pE.d.CeilingY, lE.p)
+             for (let Qk = 0; Qk < this.numCaveTypes; Qk++) Gk.set(kk, mk, Qk, ck.d.FloorY, xk.m), Gk.set(kk, mk, Qk, ck.d.CeilingY, xk.m)
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7471` → after: `L6864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6864) · [Before (L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7471)

```diff
-               if (UE === lE.c) continue;
+               if (Hk === xk.d) continue;
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7526` → after: `L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6919) · [Before (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7526)

```diff
-                 LE = (0, uE.H)(lE, IE, cE);
+                 nk = (0, Qk.J)(xk, jk, Mk);
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7531` → after: `L6924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6924) · [Before (L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7531)

```diff
-                 PE = (0, uE.y)(ME, eE, AE),
+                 gk = (0, Qk.z)(ek, Xk, Uk),
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7565` → after: `L6958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6958) · [Before (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7565)

```diff
-             if (uE !== lE.o)
+             if (Qk !== xk.j)
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7568` → after: `L6961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L6961) · [Before (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7568)

```diff
-                 XE.get(EE, mE, OE, pE.d.FloorY) <= uE ? XE.set(EE, mE, OE, pE.d.CeilingY, uE) : (XE.set(EE, mE, OE, pE.d.FloorY, lE.p), XE.set(EE, mE, OE, pE.d.CeilingY, lE.p))
+                 Gk.get(kk, mk, hk, ck.d.FloorY) <= Qk ? Gk.set(kk, mk, hk, ck.d.CeilingY, Qk) : (Gk.set(kk, mk, hk, ck.d.FloorY, xk.m), Gk.set(kk, mk, hk, ck.d.CeilingY, xk.m))
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7721-L7722` → after: `L7114-L7115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7114-L7115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7114-L7115) · [Before (L7721-L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7721-L7722)

```diff
-                     caveEdgeNoiseGenerator: new uE.i(XE.caveEdgeNoiseParams, `${EE}CaveCutoff${lE}${OE}`),
-                     caveHeightNoiseGenerator: new uE.k(XE.caveHeightNoiseParams, XE.caveHeightNoiseThresholdParams, `${EE}Cave${lE}${OE}`),
+                     caveEdgeNoiseGenerator: new Qk.k(Gk.caveEdgeNoiseParams, `${kk}CaveCutoff${xk}${hk}`),
+                     caveHeightNoiseGenerator: new Qk.n(Gk.caveHeightNoiseParams, Gk.caveHeightNoiseThresholdParams, `${kk}Cave${xk}${hk}`),
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7726-L7727` → after: `L7119-L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7119-L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7119-L7120) · [Before (L7726-L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7726-L7727)

```diff
-                     caveXZPerturbNoiseGenerator: new uE.i(XE.caveXZPerturbNoiseParams, `${EE}CaveHeightPerturb${lE}${OE}`),
-                     caveYPerturbNoiseGenerator: new uE.i(XE.caveYPerturbNoiseParams, `${EE}CaveHeightNoise${lE}${OE}`),
+                     caveXZPerturbNoiseGenerator: new Qk.k(Gk.caveXZPerturbNoiseParams, `${kk}CaveHeightPerturb${xk}${hk}`),
+                     caveYPerturbNoiseGenerator: new Qk.k(Gk.caveYPerturbNoiseParams, `${kk}CaveHeightNoise${xk}${hk}`),
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7822-L7823` → after: `L7215-L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7215-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7215-L7216) · [Before (L7822-L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7822-L7823)

```diff
-                     fillBlockId: (0, DE.G)(pE, XE),
-                     wallBlockIds: new qE.f([{
+                     fillBlockId: (0, Jk.C)(ck, Gk),
+                     wallBlockIds: new dk.e([{
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7846-L7848` → after: `L7239-L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7239-L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7239-L7241) · [Before (L7846-L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7846-L7848)

```diff
-                       cE = new uE.i(DE.pitXZPerturbNoiseParams, `${EE}DistPitPerturb${pE}`),
-                       ME = `${EE}PitGen${pE}`,
-                       eE = new OE.b("cavePit", DE.numChunksBetweenPits, !0, !1, ME, 100, mE),
+                       Mk = new Qk.k(Jk.pitXZPerturbNoiseParams, `${kk}DistPitPerturb${ck}`),
+                       ek = `${kk}PitGen${ck}`,
+                       Xk = new hk.c("cavePit", Jk.numChunksBetweenPits, !0, !1, ek, 100, mk),
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7850-L7854` → after: `L7243-L7247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7243-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7243-L7247) · [Before (L7850-L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7850-L7854)

```diff
-                     console.assert(AE.chunkSearchRadius <= DE.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${AE.chunkSearchRadius} ${DE.numChunksBetweenPits/2}`);
-                     const PE = new qE.m(DE.pitMinWidth, DE.pitMaxWidth),
-                       oE = new qE.m(DE.pitMinFloorY, DE.pitMaxFloorY),
-                       JE = new qE.m(DE.pitMinHeight, DE.pitMaxHeight),
-                       TE = new uE.i(DE.pitFloorYPerturbNoiseParams, `${EE}yPitPerturb${pE}`);
+                     console.assert(Uk.chunkSearchRadius <= Jk.numChunksBetweenPits / 2, `Cannot have overlapping cave features (pits), ${Uk.chunkSearchRadius} ${Jk.numChunksBetweenPits/2}`);
+                     const gk = new dk.j(Jk.pitMinWidth, Jk.pitMaxWidth),
+                       lk = new dk.j(Jk.pitMinFloorY, Jk.pitMaxFloorY),
+                       pk = new dk.j(Jk.pitMinHeight, Jk.pitMaxHeight),
+                       qk = new Qk.k(Jk.pitFloorYPerturbNoiseParams, `${kk}yPitPerturb${ck}`);
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7856-L7857` → after: `L7249-L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7249-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7249-L7250) · [Before (L7856-L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7856-L7857)

```diff
-                     null !== DE.pitHeightPerturbNoiseParams && (yE = new uE.i(DE.pitHeightPerturbNoiseParams, `${EE}heightPitPerturb${pE}`));
-                     const bE = new uE.i(DE.pitMidpointNoiseParams, `${EE}edgesPitPerturb${pE}`),
+                     null !== Jk.pitHeightPerturbNoiseParams && (Ck = new Qk.k(Jk.pitHeightPerturbNoiseParams, `${kk}heightPitPerturb${ck}`));
+                     const Rk = new Qk.k(Jk.pitMidpointNoiseParams, `${kk}edgesPitPerturb${ck}`),
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7864` → after: `L7257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7257) · [Before (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7864)

```diff
-                     null !== DE.ceilingParams && (jE = lE++, zE = new qE.m(DE.ceilingParams.minThickness, DE.ceilingParams.maxThickness), UE[jE] = DE.ceilingParams.blockIds), void 0 !== DE.priority && (IE[HE] = DE.priority, null !== hE && (IE[hE] = DE.priority), null !== jE && (I … [truncated]
+                     null !== Jk.ceilingParams && (ik = xk++, Ik = new dk.j(Jk.ceilingParams.minThickness, Jk.ceilingParams.maxThickness), Hk[ik] = Jk.ceilingParams.blockIds), void 0 !== Jk.priority && (jk[Pk] = Jk.priority, null !== Lk && (jk[Lk] = Jk.priority), null !== ik && (j … [truncated]
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7927` → after: `L7320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7320) · [Before (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7927)

```diff
-                     IE = new uE.i(DE.ravineXZPerturbNoiseParams, `${EE}DistRavPerturb${UE}`);
+                     jk = new Qk.k(Jk.ravineXZPerturbNoiseParams, `${kk}DistRavPerturb${Hk}`);
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7930-L7932` → after: `L7323-L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7323-L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7323-L7325) · [Before (L7930-L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7930-L7932)

```diff
-                   const LE = new uE.i(DE.ravineYPerturbNoiseParams, `${EE}yRavinePerturb${UE}`),
-                     ME = `${EE}RavineGen${UE}`,
-                     eE = new OE.b("caveRav", DE.numChunksBetweenRavines, !0, !1, ME, 100, mE),
+                   const nk = new Qk.k(Jk.ravineYPerturbNoiseParams, `${kk}yRavinePerturb${Hk}`),
+                     ek = `${kk}RavineGen${Hk}`,
+                     Xk = new hk.c("caveRav", Jk.numChunksBetweenRavines, !0, !1, ek, 100, mk),
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7934-L7939` → after: `L7327-L7332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7327-L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7327-L7332) · [Before (L7934-L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7934-L7939)

```diff
-                   console.assert(AE.chunkSearchRadius <= DE.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${AE.chunkSearchRadius} ${DE.numChunksBetweenRavines/2}`);
-                   const PE = new qE.m(DE.ravineMinWidth, DE.ravineMaxWidth),
-                     oE = new qE.m(DE.ravineMinLength, DE.ravineMaxLength),
-                     JE = new qE.m(DE.ravineMinFloorY, DE.ravineMaxFloorY, !0),
-                     TE = new qE.m(DE.ravineMinHeight, DE.ravineMaxHeight),
-                     yE = new qE.n(-1, 1);
+                   console.assert(Uk.chunkSearchRadius <= Jk.numChunksBetweenRavines / 2, `Cannot have overlapping cave features (ravines), ${Uk.chunkSearchRadius} ${Jk.numChunksBetweenRavines/2}`);
+                   const gk = new dk.j(Jk.ravineMinWidth, Jk.ravineMaxWidth),
+                     lk = new dk.j(Jk.ravineMinLength, Jk.ravineMaxLength),
+                     pk = new dk.j(Jk.ravineMinFloorY, Jk.ravineMaxFloorY, !0),
+                     qk = new dk.j(Jk.ravineMinHeight, Jk.ravineMaxHeight),
+                     Ck = new dk.k(-1, 1);
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7981` → after: `L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7374) · [Before (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7981)

```diff
-                     IE = new uE.i(DE.sphereXZPerturbNoiseParams, `${EE}DistSpherePerturb${UE}`);
+                     jk = new Qk.k(Jk.sphereXZPerturbNoiseParams, `${kk}DistSpherePerturb${Hk}`);
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7984-L7985` → after: `L7377-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7377-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7377-L7378) · [Before (L7984-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7984-L7985)

```diff
-                   const LE = `${EE}SphereGen${UE}`,
-                     ME = new OE.b("caveSph", DE.numChunksBetweenSpheres, !0, !1, LE, 100, mE),
+                   const nk = `${kk}SphereGen${Hk}`,
+                     ek = new hk.c("caveSph", Jk.numChunksBetweenSpheres, !0, !1, nk, 100, mk),
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L7987-L7989` → after: `L7380-L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7380-L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7380-L7382) · [Before (L7987-L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7987-L7989)

```diff
-                   console.assert(eE.chunkSearchRadius <= DE.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${eE.chunkSearchRadius} ${DE.numChunksBetweenSpheres/2}`);
-                   const AE = new qE.m(DE.sphereMinRadius, DE.sphereMaxRadius, !0),
-                     PE = new qE.m(DE.sphereMinCentreY, DE.sphereMaxCentreY);
+                   console.assert(Xk.chunkSearchRadius <= Jk.numChunksBetweenSpheres / 2, `Cannot have overlapping cave features (spheres), ${Xk.chunkSearchRadius} ${Jk.numChunksBetweenSpheres/2}`);
+                   const Uk = new dk.j(Jk.sphereMinRadius, Jk.sphereMaxRadius, !0),
+                     gk = new dk.j(Jk.sphereMinCentreY, Jk.sphereMaxCentreY);
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8023-L8024` → after: `L7416-L7417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7416-L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7416-L7417) · [Before (L8023-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8023-L8024)

```diff
-             if (!(0, DE.H)(XE)) return XE;
-             const uE = [(0, DE.w)(EE), (0, DE.w)(mE)],
+             if (!(0, Jk.F)(Gk)) return Gk;
+             const Qk = [(0, Jk.t)(kk), (0, Jk.t)(mk)],
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8042` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7435) · [Before (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8042)

```diff
-                   DE = new qE.j(`pit${lE}|${UE}|${OE}${this.seed}`),
+                   Jk = new dk.f(`pit${xk}|${Hk}|${hk}${this.seed}`),
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8052` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7445) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8052)

```diff
-                   JE = null !== (XE = null === (uE = pE.pitCeilingThicknessDistribution) || void 0 === uE ? void 0 : uE.sample(DE)) && void 0 !== XE ? XE : 0;
+                   pk = null !== (Gk = null === (Qk = ck.pitCeilingThicknessDistribution) || void 0 === Qk ? void 0 : Qk.sample(Jk)) && void 0 !== Gk ? Gk : 0;
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8085` → after: `L7478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7478) · [Before (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8085)

```diff
-                   UE = new qE.j(`rav${pE}|${lE}|${XE}${this.seed}`),
+                   Hk = new dk.f(`rav${ck}|${xk}|${Gk}${this.seed}`),
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8091` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7484) · [Before (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8091)

```diff
-                 (0, uE.G)(LE);
+                 (0, Qk.H)(nk);
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8122` → after: `L7515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7515) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8122)

```diff
-                   lE = new qE.j(`sph${OE}|${pE}|${XE}${this.seed}`),
+                   xk = new dk.f(`sph${hk}|${ck}|${Gk}${this.seed}`),
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8141-L8142` → after: `L7534-L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7534-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7534-L7535) · [Before (L8141-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8141-L8142)

```diff
-         var hE = XE(731),
-           jE = XE(65270);
+         var Lk = Gk(715),
+           ik = Gk(66181);
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8153` → after: `L7546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7546) · [Before (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8153)

```diff
-             return null !== (mE = QE[this.suffixMapping[EE]]) && void 0 !== mE ? mE : []
+             return null !== (mk = Tk[this.suffixMapping[kk]]) && void 0 !== mk ? mk : []
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8172` → after: `L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7565) · [Before (L8172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8172)

```diff
-               mE[XE] = (null !== (UE = mE[XE]) && void 0 !== UE ? UE : 0) + 1, mE[XE] >= iE && OE.splice(OE.indexOf(XE), 1)
+               mk[Gk] = (null !== (Hk = mk[Gk]) && void 0 !== Hk ? Hk : 0) + 1, mk[Gk] >= Sk && hk.splice(hk.indexOf(Gk), 1)
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8213-L8219` → after: `L7606-L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7606-L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7606-L7641) · [Before (L8213-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8213-L8219)

```diff
-           KE = function(EE) {
-             const mE = new WeakMap;
-             return (XE, uE) => {
-               let OE = mE.get(XE);
-               return void 0 === OE && (OE = EE(XE, uE), mE.set(XE, OE)), OE
-             }
-           }((EE => new gE(EE)));
+           Ek = ["nx", "px", "ny", "py", "nz", "pz"],
+           Yk = [
+             [-1, 0, 0],
+             [1, 0, 0],
+             [0, -1, 0],
+             [0, 1, 0],
+             [0, 0, -1],
+             [0, 0, 1]
+           ],
+           Ok = /^meta\|conn\|([a-z_]+)$/;
+ 
+         function Kk(kk, mk, Gk) {
+           const Qk = new Set(kk.split("_").map((kk => {
+             const [Qk, hk, ck] = Yk[Ek.indexOf(kk)];
+             let [xk, Hk] = [Qk, ck];
+             Gk && ([xk, Hk] = [Hk, xk]);
+ ... (20 more added lines; see GitHub link above)
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8239` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7661) · [Before (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8239)

```diff
-             return `r${EE}|m${Number(mE)}`
+             return `r${kk}|m${Number(mk)}`
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8261` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7683) · [Before (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8261)

```diff
-             var OE;
+             var hk, ck, xk;
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8273-L8274` → after: `L7695-L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7695-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7695-L7697) · [Before (L8273-L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8273-L8274)

```diff
-             const [, LE, ME] = null !== (OE = fE.exec(IE)) && void 0 !== OE ? OE : [];
-             if (void 0 !== LE) {
+             const [, Xk, Uk] = null !== (hk = wk.exec(nk)) && void 0 !== hk ? hk : [], gk = !0 === (null === (ck = Hk[Mk]) || void 0 === ck ? void 0 : ck.connectedTexture) ? null === (xk = Ok.exec(nk)) || void 0 === xk ? void 0 : xk[1] : void 0;
+             var lk, pk;
+             if (bk.test(Mk)) ek = null !== (lk = null === (pk = Hk[function(kk, mk, Gk, Qk) {
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8276` → after: `L7699-L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7699-L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7699-L7712) · [Before (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8276)

```diff
-               cE = null !== (eE = null === (AE = pE[`${CE}|meta|${[BE.split("").filter(((EE,mE)=>LE.split("").some((EE=>{const XE=BE.indexOf(EE);return((uE?3-XE:XE)+lE)%4===mE})))).join(""),ME].filter(Boolean).join("|")}`]) || void 0 === AE ? void 0 : AE.id) && void 0 !== eE ? eE … [truncated]
+               const xk = null === (hk = Nk.exec(mk)) || void 0 === hk ? void 0 : hk[1];
+               if (void 0 !== xk) return `${kk}|meta|arms|${Kk(xk,Gk,Qk)}`;
+               const [, Hk = "z", Jk] = null !== (ck = Bk.exec(mk)) && void 0 !== ck ? ck : [], dk = (Number(Qk) + Gk) % 2 === 0 ? Hk : "x" === Hk ? "z" : "x";
+               if (tk.test(kk)) return "z" === dk ? kk : `${kk}|meta|x`;
+               const Zk = null !== Jk && void 0 !== Jk ? Jk : Wk[Hk],
+                 jk = "none" === Zk ? "" : Kk(Zk, Gk, Qk);
+               return "z" === dk && jk === Wk.z ? kk : `${kk}|meta|${dk}|${""===jk?"none":jk}`
+             }(Mk, nk, Jk, Qk)]) || void 0 === pk ? void 0 : pk.id) && void 0 !== lk ? lk : dk;
+             else if (void 0 !== gk) {
+               var qk, Ck;
+               ek = null !== (qk = null === (Ck = Hk[`${Mk}|meta|conn|${Kk(gk,Jk,Qk)}`]) || void 0 === Ck ? void 0 : Ck.id) && void 0 !== qk ? qk : dk
+             } else if (void 0 !== Xk) {
+               var Rk, Pk;
+               ek = null !== (Rk = null === (Pk = Hk[`${Mk}|meta|${[ak.split("").filter(((kk,mk)=>Xk.split("").some((kk=>{const Gk=ak.indexOf(kk);return((Qk?3-Gk:Gk)+Jk)%4===mk})))).join(""),Uk].filter(Boolean).join("|")}`]) || void 0 === Pk ? void 0 : Pk.id) && void 0 !== Rk ? Rk … [truncated]
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8281-L8282` → after: `L7717-L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7717-L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7717-L7718) · [Before (L8281-L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8281-L8282)

```diff
-               let mE = IE.replace(`rot${qE}`, `rot${EE}`);
-               uE && DE.stairsCorner && (mE = mE.replace(/(Left|Right)$/, (EE => "Left" === EE ? "Right" : "Left"))), uE && "Chest" === CE && (mE = mE.replace(/\|(left|right)$/, ((EE, mE) => "left" === mE ? "|right" : "|left"))), uE && "door" === (null === (PE = pE[CE]) || void 0  … [truncated]
+               let mk = nk.replace(`rot${jk}`, `rot${kk}`);
+               Qk && Zk.stairsCorner && (mk = mk.replace(/(Left|Right)$/, (kk => "Left" === kk ? "Right" : "Left"))), Qk && "Chest" === Mk && (mk = mk.replace(/\|(left|right)$/, ((kk, mk) => "left" === mk ? "|right" : "|left"))), Qk && "door" === (null === (Lk = Hk[Mk]) || void 0  … [truncated]
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8286` → after: `L7722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7722) · [Before (L8286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8286)

```diff
-                 mE = `${OE[1]}|${EE.join("")}`
+                 mk = `${hk[1]}|${kk.join("")}`
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8288-L8289` → after: `L7724-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7724-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7724-L7725) · [Before (L8288-L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8288-L8289)

```diff
-               const lE = `${CE}|${mE}`;
-               if (cE = null !== (oE = null === (JE = pE[lE]) || void 0 === JE ? void 0 : JE.id) && void 0 !== oE ? oE : null, null === cE) {
+               const ck = `${Mk}|${mk}`;
+               if (ek = null !== (ik = null === (Ik = Hk[ck]) || void 0 === Ik ? void 0 : Ik.id) && void 0 !== ik ? ik : null, null === ek) {
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8297` → after: `L7733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7733) · [Before (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8297)

```diff
-         var WE = XE(65206),
+         var Ak = Gk(66110),
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8300-L8309` → after: `L7736-L7746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7736-L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7736-L7746) · [Before (L8300-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8300-L8309)

```diff
-           let uE = (2 << Math.log(EE.length - 1) / Math.LN2) - 1,
-             OE = -~(1.6 * uE * mE / EE.length);
-           return function() {
-             let pE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mE,
-               lE = "";
-             for (;;) {
-               let mE = XE(OE),
-                 UE = 0 | OE;
-               for (; UE--;)
-                 if (lE += EE[mE[UE] & uE] || "", lE.length === pE) return lE
+             let Qk = (2 << Math.log(kk.length - 1) / Math.LN2) - 1,
+               hk = -~(1.6 * Qk * mk / kk.length);
+             return function() {
+               let ck = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mk,
+                 xk = "";
+               for (;;) {
+                 let mk = Gk(hk),
+                   Hk = 0 | hk;
+                 for (; Hk--;)
+                   if (xk += kk[mk[Hk] & Qk] || "", xk.length === ck) return xk
+               }
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8312-L8334` → after: `L7759-L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7759-L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7759-L7784) · [Before (L8312-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8312-L8334)

```diff
-         };
-         var FE = XE(65257);
- 
-         function wE(EE, mE, XE, uE, OE) {
-           for (let UE = 0; UE < XE.numCaveTypes; UE++) {
-             if (uE && 0 !== XE.caveTypeToBlockIds[UE]) continue;
-             const DE = XE.getOrGenerate(EE, mE, UE, pE.d.FloorY);
-             if (DE === lE.p) continue;
-             vE(OE, DE, XE.getOrGenerate(EE, mE, UE, pE.d.CeilingY))
-           }
-         }
- 
-         function GE(EE, mE, XE, uE) {
-           const OE = [];
-           return wE(EE, mE, XE, uE, OE), OE
-         }
- ... (7 more removed lines; see GitHub link above)
+           getWaterGenInfo(kk, mk, Gk) {
+             const hk = this.maxRadius + Gk,
+               ck = hk * hk;
+             let xk, Hk = null,
+               Jk = 0,
+               dk = 0,
+               Zk = 1e4;
+             for (const jk of this.pointGenerator.getPointsAroundPoint(kk, mk)) {
+               if ((0, Qk.L)(jk, kk, mk) > ck) continue;
+               const Gk = this.getLakeAtOrigin(jk);
+               if (null === Gk) continue;
+               void 0 === xk && (xk = this.lakeRadiusNoiseModifier.getOctaves(kk, mk) + this.lakeRadiusNoiseAmplitude);
+               const hk = (0, Qk.J)(Gk.origin, kk, mk),
+                 Mk = xk * (Gk.radius / this.maxRadius),
+                 nk = Gk.radius - Mk,
+                 ek = hk - nk;
+ ... (10 more added lines; see GitHub link above)
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8336-L8370` → after: `L7786-L7792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7786-L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7786-L7792) · [Before (L8336-L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8336-L8370)

```diff
-           EE.splice(uE, 0, {
-             floorY: mE,
-             ceilingY: XE
-           })
-         }
-         const nE = new qE.f([{
-             value: 0,
-             weight: 1
-           }, {
-             value: 90,
-             weight: 1
-           }, {
-             value: 180,
-             weight: 1
-           }, {
-             value: 270,
- ... (19 more removed lines; see GitHub link above)
+           getLakeAtOrigin(kk) {
+             const mk = this.lakes.get(kk[0], kk[1]);
+             if (!(0, Jk.F)(mk)) return mk.lake;
+             const Gk = this.buildLake(kk);
+             return this.lakes.set(kk[0], kk[1], {
+               lake: Gk
+             }), Gk
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8372-L8373` → after: `L7794-L7804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7794-L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7794-L7804) · [Before (L8372-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8372-L8373)

```diff
-           sample(EE) {
-             const mE = `${rE.sample(EE)} ${this.mobType}`;
+           buildLake(kk) {
+             const mk = this.biomeSelector.generate(kk[0], kk[1]);
+             if (!mk[0].biome.hasScatteredLakes) return null;
+             const {
+               minRadius: Gk,
+               maxRadius: Qk,
+               minGapFromHydrologyWater: hk
+             } = this, ck = new dk.f(`${kk[0]}|${kk[1]}${this.seed}oasisLake`), xk = this.hydrology.getHydrologyWaterGenInfo(kk[0], kk[1]), Hk = Math.floor(xk.distFromWater - xk.waterRadius - hk);
+             if (Hk < Gk) return null;
+             const Jk = Math.min(Gk + Math.floor(ck.next() * (Qk - Gk + 1)), Hk),
+               Zk = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(kk[0], kk[1], mk) - 7);
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8375-L8380` → after: `L7806-L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7806-L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7806-L7809) · [Before (L8375-L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8375-L8380)

```diff
-               customDisplayName: mE,
-               customAttributes: {
-                 mobSettings: {
-                   name: mE
-                 }
-               }
+               origin: [kk[0], kk[1]],
+               radius: Jk,
+               waterHeight: Zk,
+               bedHeight: Math.floor(Zk - (4 + .35 * Jk))
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8385-L8402` → after: `L7814-L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7814-L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7814-L7853) · [Before (L8385-L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8385-L8402)

```diff
-           constructor(EE) {
-             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
-             const mE = [];
-             for (const uE of EE.itemCategories) {
-               const EE = new qE.m(uE.minItems, uE.maxItems + 1),
-                 OE = [];
-               for (const mE of uE.items) {
-                 var XE;
-                 const EE = mE.amount ? new qE.m(mE.amount.min, mE.amount.max + 1) : null,
-                   uE = null !== (XE = mE.itemAttributesDistribution) && void 0 !== XE ? XE : null;
-                 OE.push({
-                   weight: mE.frequency,
-                   value: {
-                     name: mE.name,
-                     amountDistribution: EE,
-                     attributesDistribution: uE
- ... (2 more removed lines; see GitHub link above)
+           constructor() {
+             this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
+           }
+         }
+         let cm = null;
+         class xm {
+           constructor(kk, mk, Gk, hk, ck, xk, Hk, Jk) {
+             this.biomeSelector = kk, this.noWaterHeightmapGenerator = mk, this.needOutsideWaterBodyDist = xk, this.IG = Jk, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+               width: 23,
+               atFlux: 800
+             }, this.lakeSettings = {
+               minRadius: 15,
+               maxRadius: 60,
+               maxRadiusAtFlux: 1700,
+               noLakeFluxCutoff: 50
+             }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
+ ... (24 more added lines; see GitHub link above)
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8404-L8410` → after: `L7855-L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7855-L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7855-L7857) · [Before (L8404-L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8404-L8410)

```diff
-               const pE = new qE.f(OE);
-               mE.push({
-                 numItemsDistribution: EE,
-                 itemDistribution: pE
-               })
-             }
-             this.itemCategoryDistributions = mE, this.shouldEnchantDistribution = new qE.b(EE.enchantmentProbability), this.enchantmentTier = EE.enchantmentTier
+               of kk)
+               if (Qk.hasScatteredLakes) return !0;
+             return this.biomeSelector.regionMayHaveScatteredLakes(mk, Gk)
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8412-L8433` → after: `L7859-L7936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7859-L7936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7859-L7936) · [Before (L8412-L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8412-L8433)

```diff
-           sample(EE, mE) {
-             const XE = Array(DE.j).fill(null);
-             let uE = 0;
-             for (const DE of this.itemCategoryDistributions) {
-               const qE = DE.numItemsDistribution.sample(EE);
-               for (let cE = 0; cE < qE; cE++, uE++) {
-                 var OE, pE, lE, UE, CE, IE;
-                 const qE = DE.itemDistribution.sample(EE),
-                   cE = qE.name,
-                   LE = null !== (OE = null === (pE = qE.amountDistribution) || void 0 === pE ? void 0 : pE.sample(EE)) && void 0 !== OE ? OE : null,
-                   ME = null !== (lE = null === (UE = qE.attributesDistribution) || void 0 === UE ? void 0 : UE.sample(EE)) && void 0 !== lE ? lE : {},
-                   eE = null !== (CE = this.getEnchantmentAttributesForItem(EE, mE, cE)) && void 0 !== CE ? CE : {};
-                 XE[uE] = {
-                   name: cE,
-                   amount: LE,
-                   attributes: {
- ... (6 more removed lines; see GitHub link above)
+           getDistToScatteredLakeEdge(kk, mk, Gk) {
+             const Qk = this.scatteredLakes.getWaterGenInfo(kk, mk, Gk);
+             return null === Qk ? 1e4 : Hm(Qk)
+           }
+           getHydrologyWaterGenInfo(kk, mk) {
+             const Gk = [kk, mk],
+               hk = this.getWaterInfo(kk, mk, !0);
+             let ck = 1e4,
+               xk = 0,
+               Hk = 0,
+               Jk = 0,
+               dk = 0,
+               Zk = 0,
+               jk = 0;
+             if (hk.downhill) {
+               const {
+ ... (62 more added lines; see GitHub link above)
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8437` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7940) · [Before (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8437)

```diff
-             return (0, qE.r)(XE, EE), XE
+             return Jm(this.needOutsideWaterBodyDist)
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8439-L8442` → after: `L7942-L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L7942-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L7942-L8039) · [Before (L8439-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8439-L8442)

```diff
-           getEnchantmentAttributesForItem(EE, mE, XE) {
-             if (!this.shouldEnchantDistribution.sample(EE)) return null;
-             const uE = YE.getPossibleEnchantmentsForItem(XE);
-             return 0 === uE.length ? null : YE.chooseRandomEnchantmentAttributes(EE, this.enchantmentTier, uE, mE())
+           getWaterInfo(kk, mk, Gk) {
+             const Qk = Math.floor(kk / this.gridSize),
+               hk = Math.floor(mk / this.gridSize),
+               ck = this.getCellInfo(Qk, hk);
+             if (ck.uphills || this.fillInUphillInfo(Qk, hk, ck), ck.downhill || ck.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(ck), ck.lakeInfo.lakeCreationHasBeenAttempted = !0), Gk && ck.downhill) {
+               const kk = this.getWaterInfo(ck.downhill.origin[0], ck.downhill.origin[1], !1);
+               ck.downhill.lakeInfo = kk.lakeInfo
+             }
+             return ck
+           }
+           getCellInfo(kk, mk) {
+             if (kk === this.lastReadInfo.cellX && mk === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
+             const Gk = this.waterBodyInfos.get(kk, mk);
+             if (!(0, Jk.F)(Gk)) return this.lastReadInfo.cellX = kk, this.lastReadInfo.cellZ = mk, this.lastReadInfo.info = Gk, Gk;
+             const Qk = this.getCellOrigin(kk, mk),
+               hk = this.biomeSelector.generate(Qk[0], Qk[1]),
+ ... (82 more added lines; see GitHub link above)
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8446-L8455` → after: `L8043-L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8043-L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8043-L8048) · [Before (L8446-L8455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8446-L8455)

```diff
-         function aE(EE, mE) {
-           let XE = 0;
-           for (const pE of EE) XE += pE.frequency;
-           const uE = mE / XE,
-             OE = [];
-           for (const pE of EE) OE.push({
-             ...pE,
-             frequency: pE.frequency * uE
-           });
-           return OE
+         function Hm(kk) {
+           let {
+             distFromWater: mk,
+             waterRadius: Gk
+           } = kk;
+           return mk - Gk
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8499-L8507` → after: `L8052-L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8052-L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8052-L8059) · [Before (L8499-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8499-L8507)

```diff
-           return aE([{
-             name: "Aura XP Potion",
-             frequency: 4,
-             amount: null
-           }, {
-             name: "Aura XP Potion II",
-             frequency: 1,
-             amount: null
-           }], EE)
+           return {
+             distFromWater: 1e4,
+             waterRadius: 0,
+             waterHeight: 0,
+             waterbedHeight: 0,
+             isLake: !1,
+             needOutsideWaterDist: kk
+           }
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8511-L8594` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8063) · [Before (L8511-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8511-L8594)

```diff
-           return aE([...aE([{
-             name: "Wheat",
-             frequency: 1,
-             amount: {
-               min: 2,
-               max: 4
-             }
-           }, {
-             name: "Wheat Seeds",
-             frequency: 1,
-             amount: {
-               min: 2,
-               max: 4
-             }
-           }, {
-             name: "Bone Meal",
- ... (68 more removed lines; see GitHub link above)
+           return "number" === typeof kk ? kk : null
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8598-L8651` → after: `L8067-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8067-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8067-L8069) · [Before (L8598-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8598-L8651)

```diff
-           const mE = {
-               min: 2,
-               max: 4
-             },
-             XE = [{
-               name: "Carrot",
-               frequency: 1,
-               amount: mE
-             }, {
-               name: "Raw Potato",
-               frequency: 1,
-               amount: mE
-             }, {
-               name: "Beetroot",
-               frequency: 1,
-               amount: mE
- ... (38 more removed lines; see GitHub link above)
+           for (const mk in kk)
+             if (null === dm(kk[mk])) return null;
+           return kk
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8655-L8683` → after: `L8073-L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8073-L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8073-L8088) · [Before (L8655-L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8655-L8683)

```diff
-           return aE([{
-             name: "Stone",
-             frequency: 1,
-             amount: {
-               min: 40,
-               max: 80
-             }
-           }, {
-             name: "Maple Log",
-             frequency: 1,
-             amount: {
-               min: 10,
-               max: 20
-             }
-           }, {
-             name: "Bricks",
- ... (13 more removed lines; see GitHub link above)
+           if (!(kk instanceof Qk.k) || kk.getOctaves !== Qk.k.prototype.getOctaves) return null;
+           const mk = [],
+             Gk = [],
+             hk = [],
+             ck = kk.customOctaves;
+           for (let Qk = 0; Qk < ck.length; Qk++) {
+             const xk = dm(ck[Qk].amplitude),
+               Hk = dm(ck[Qk].frequency);
+             if (null === xk || null === Hk) return null;
+             mk.push(`${kk.seed}${Qk}`), Gk.push(xk), hk.push(Hk)
+           }
+           return {
+             seeds: mk,
+             amplitudes: Gk,
+             frequencies: hk
+           }
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8687-L8707` → after: `L8092-L8100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8092-L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8092-L8100) · [Before (L8687-L8707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8687-L8707)

```diff
-           const mE = [
-               ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Re … [truncated]
-               ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
-               ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned C … [truncated]
-               ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Cl … [truncated]
-               ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "B … [truncated]
-               ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone",  … [truncated]
-               ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
-             ],
-             XE = [];
-           for (const pE of mE) {
-             const EE = [];
-             for (const mE of pE) EE.push({
-               name: mE,
-               frequency: 1,
-               amount: {
- ... (5 more removed lines; see GitHub link above)
+           if (kk.constructor !== hk.c || kk.useJitteredGrid || null !== kk.variableDensitySettings || !kk.useKthClosestPoint || "string" !== typeof kk.seed) return null;
+           const mk = dm(kk.gridSize - (kk.customCellGap || kk.minDist)),
+             Gk = dm(kk.gridSize),
+             Qk = dm(kk.minDist);
+           return null === mk || null === Gk || null === Qk ? null : {
+             seed: kk.seed,
+             gridSize: Gk,
+             minDistance: Qk,
+             shapeSize: mk
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8742-L8759` → after: `L8104-L8111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8104-L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8104-L8111) · [Before (L8742-L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8742-L8759)

```diff
-         function Im(EE, mE) {
-           if (mE < 0 || mE > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${mE}`);
-           const XE = [{
-               name: "Arrow",
-               frequency: 1 - mE,
-               amount: {
-                 min: 15,
-                 max: 25
-               }
-             }],
-             uE = ["Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Instant Damage"],
-             OE = [];
-           for (const pE of uE) OE.push({
-             name: pE,
-             frequency: 1,
-             amount: {
- ... (2 more removed lines; see GitHub link above)
+         function nm(kk) {
+           if (kk.carveGround !== sk.g.prototype.carveGround) return null;
+           let mk = null;
+           if (kk.getHeightmapVal === sk.g.prototype.getHeightmapVal) {
+             const Gk = jm(kk._heightmapSimplex);
+             mk = null === Gk ? null : {
+               kind: "octaves",
+               octaves: Gk
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8761-L8784` → after: `L8113-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8113-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8113-L8135) · [Before (L8761-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8761-L8784)

```diff
-           });
-           return XE.push(...aE(OE, mE)), aE(XE, EE)
-         }
- 
-         function cm(EE, mE) {
-           return aE([{
-             name: `${EE} Sword`,
-             frequency: .75,
-             amount: null
-           }, {
-             name: `${EE} Bow`,
-             frequency: .6,
-             amount: null
-           }, {
-             name: `${EE} Crossbow`,
-             frequency: .15,
- ... (8 more removed lines; see GitHub link above)
+           } else if (kk instanceof sk.X && kk.getHeightmapVal === sk.X.prototype.getHeightmapVal) {
+             const Gk = dm(kk.ridgedNoiseAmplitude),
+               Qk = jm(kk.ridgedNoiseOctave1),
+               hk = jm(kk.ridgedNoiseOctave2),
+               ck = jm(kk.nonRidgedNoise);
+             null !== Gk && null !== Qk && null !== hk && null !== ck && (mk = {
+               kind: "snowyMountains",
+               ridgedAmplitude: Gk,
+               ridged1: Qk,
+               ridged2: hk,
+               nonRidged: ck
+             })
+           }
+           const Gk = dm(kk.offsettedHeight),
+             Qk = dm(kk.minDistanceFromOrigin),
+             hk = dm(kk.waterKept);
+ ... (7 more added lines; see GitHub link above)
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8787-L9050` → after: `L8138-L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8138-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8138-L8321) · [Before (L8787-L9050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8787-L9050)

```diff
-         function Lm(EE, mE) {
-           if (EE === tE.STONE) throw new Error(`${EE} armour is not supported`);
-           const XE = [{
-               name: `${EE} Helmet`,
-               frequency: 1,
-               amount: null
-             }, {
-               name: `${EE} Chestplate`,
-               frequency: 1,
-               amount: null
-             }, {
-               name: `${EE} Gauntlets`,
-               frequency: 1,
-               amount: null
-             }, {
-               name: `${EE} Leggings`,
- ... (248 more removed lines; see GitHub link above)
+         function em(kk) {
+           const {
+             biomeSelector: mk,
+             noWaterHeightmapGenerator: Gk,
+             waterBodyGenerator: Qk
+           } = kk;
+           if (32 !== kk.Nj || mk.constructor !== km.c || 32 !== mk.Nj || Gk.getNoWaterHeightmapVal !== mm.h.prototype.getNoWaterHeightmapVal || "string" !== typeof mk.seed) return null;
+           const hk = [],
+             ck = [],
+             xk = [],
+             Hk = mk.AG;
+           for (let Uk = 0; Uk < Hk.length; Uk++) {
+             const {
+               biome: kk,
+               altBiome: Gk,
+               rG: Qk,
+ ... (168 more added lines; see GitHub link above)
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9052-L9068` → after: `L8323-L8324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8323-L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8323-L8324) · [Before (L9052-L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9052-L9068)

```diff
-           })
-         };
-         var em;
-         class Am {
-           constructor(EE, mE, XE, uE, OE, pE) {
-             this.lootChestBlockId = EE, this.seed = mE, this.x = XE, this.y = uE, this.z = OE, this.chestQuality = pE, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = Mm[pE]
-           }
-           getBlockId() {
-             return this.lootChestBlockId
-           }
-           generate() {
-             const EE = `${this.seed}|${this.x}|${this.y}|${this.z}`,
-               mE = new qE.j(`${EE}|lootChestIds`),
-               XE = NE("useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", 21, (EE => Uint8Array.from({
-                 length: EE
-               }, (() => Math.floor(256 * mE.next()))))),
- ... (1 more removed lines; see GitHub link above)
+           }(kk) : mk.map((mk => function(kk, mk) {
+             const Gk = mk.tG;
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9070-L9076` → after: `L8326-L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8326-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8326-L8338) · [Before (L9070-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9070-L9076)

```diff
-               data: {
-                 persisted: {
-                   chestStr: (0, DE.D)(uE),
-                   lootQuality: this.chestQuality
-                 }
-               },
-               persisted: !0
+               seedPrefix: mk.blockName,
+               anchorOptions: om(kk, mk.blockName, {
+                 aG: mk.aG,
+                 wG: mk.wG,
+                 YG: mk.YG
+               }),
+               clusterBoxSize: 4,
+               KG: mk.KG,
+               bG: mk.bG,
+               OG: mk.OG,
+               WG: null === Gk || void 0 === Gk ? void 0 : Gk.WG,
+               shallowClusterY: null === Gk || void 0 === Gk ? void 0 : Gk.VG,
+               deepClusterY: null === Gk || void 0 === Gk ? void 0 : Gk.zG
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9082-L9118` → after: `L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8371) · [Before (L9082-L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9082-L9118)

```diff
-             this.seed = void 0, this.hI = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
-             const {
-               seed: mE,
-               hI: XE,
-               blockMetadata: uE,
-               itemMetadata: lE,
-               prefabSize: UE,
-               typeSettings: DE
-             } = EE;
-             Pm.BLOCK_ID_MAPPINGS || (Pm.BLOCK_ID_MAPPINGS = new gE(uE)), YE || (YE = new zE(lE)), this.seed = mE, this.hI = XE, this.invisibleSolidBlockId = uE["Invisible Solid"].id, this.emptySpawnerBlockId = uE["Empty Spawner Block"].id, this.chestToLootChestBlockId = new hE.d( … [truncated]
-               [uE.Chest.id]: uE["Loot Chest"].id,
-               [uE["Chest|meta|rot2"].id]: uE["Loot Chest|meta|rot2"].id,
-               [uE["Chest|meta|rot3"].id]: uE["Loot Chest|meta|rot3"].id,
-               [uE["Chest|meta|rot4"].id]: uE["Loot Chest|meta|rot4"].id
-             }, "number");
-             const qE = {};
- ... (21 more removed lines; see GitHub link above)
+             this.caveHeightmapVals = kk
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9120-L9124` → after: `L8373-L8374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8373-L8374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8373-L8374) · [Before (L9120-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9120-L9124)

```diff
-           static isWithinPrefabClearing(EE, mE, XE) {
-             for (const uE of XE) {
-               if ((EE - uE.centreX) ** 2 + (mE - uE.centreZ) ** 2 < uE.prefab.clearingRadiusSquared) return !0
-             }
-             return !1
+           generate(kk, mk) {
+             return Lm(kk, mk, this.caveHeightmapVals, !1)
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9126-L9127` → after: `L8376-L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8376-L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8376-L8379) · [Before (L9126-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9126-L9127)

```diff
-           prefabRandomAt(EE, mE) {
-             return new qE.j(`${EE}|${mE}|${this.seed}|prefabGenerator`)
+         }
+         class Tm {
+           constructor(kk, mk, Gk, Qk) {
+             this.caveHeightmapVals = kk, this.heightmapVals = mk, this.surfaceMargin = Gk, this.minCaveHeight = Qk
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9129-L9150` → after: `L8381-L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8381-L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8381-L8394) · [Before (L9129-L9150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9129-L9150)

```diff
-           getLootPrefabCentres(EE, mE, XE, uE, OE) {
-             const pE = [];
-             for (const lE in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const UE = Number(lE),
-                 DE = this.prefabCentrePointGeneratorPerDensityPerType[UE];
-               for (const lE in DE) {
-                 const qE = Number(lE),
-                   CE = DE[qE];
-                 if (null === CE) continue;
-                 const IE = CE.gridSize;
-                 for (let lE = Math.floor(EE / IE); lE <= Math.floor((XE - 1) / IE); lE++)
-                   for (let DE = Math.floor(mE / IE); DE <= Math.floor((uE - 1) / IE); DE++)
-                     for (const [IE, cE] of CE.getCell(lE, DE).points) {
-                       if (IE < EE || IE >= XE || cE < mE || cE >= uE) continue;
-                       const lE = OE.generate(IE, cE)[0].biome.getRandomPrefab(this.prefabRandomAt(IE, cE), UE, qE);
-                       null !== lE && lE.chestLocations.length > 0 && pE.push({
- ... (6 more removed lines; see GitHub link above)
+           generate(kk, mk) {
+             const Gk = Lm(kk, mk, this.caveHeightmapVals, !0);
+             if (0 === Gk.length) return Gk;
+             const Qk = this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight) - this.surfaceMargin,
+               {
+                 minCaveHeight: hk
+               } = this,
+               xk = [];
+             for (const ck of Gk) {
+               const kk = Math.min(ck.ceilingY, Qk);
+               kk - ck.floorY + 1 < hk || xk.push(kk === ck.ceilingY ? ck : {
+                 floorY: ck.floorY,
+                 ceilingY: kk
+               })
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9154-L9251` → after: `L8398-L8401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8398-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8398-L8401) · [Before (L9154-L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9154-L9251)

```diff
-           getPrefabsForChunk(EE, mE, XE, uE, OE, lE, UE) {
-             const DE = [],
-               qE = this.hI >> 1,
-               CE = EE - this.prefabRadius,
-               IE = EE + this.hI + this.prefabRadius,
-               cE = mE - this.prefabRadius,
-               LE = mE + this.hI + this.prefabRadius;
-             for (const ME in this.prefabCentrePointGeneratorPerDensityPerType) {
-               const eE = Number(ME),
-                 AE = this.prefabCentrePointGeneratorPerDensityPerType[eE];
-               for (const ME in AE) {
-                 const PE = Number(ME),
-                   oE = AE[PE];
-                 if (null === oE) continue;
-                 if (eE === pE.o.SURFACE && PE === pE.l.VERY_HIGH && !UE.regionMayHaveVeryHighSurfacePrefabs(CE, cE, IE, LE)) continue;
-                 const JE = oE.getPointsAroundPoint(EE + qE, mE + qE);
- ... (82 more removed lines; see GitHub link above)
+         }
+         class Sm {
+           constructor(kk, mk, Gk, hk) {
+             this.heightmapVals = kk, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new Qk.o(new Im(mk)), this.decoratableCavesCache = new Qk.o(new Tm(mk, kk, Gk, hk))
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9253-L9263` → after: `L8403-L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8403-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8403-L8404) · [Before (L9253-L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9253-L9263)

```diff
-           static footprintRelief(EE, mE, XE, uE, OE) {
-             let lE = 1 / 0,
-               UE = -1 / 0;
-             const DE = XE >> 1,
-               qE = uE >> 1;
-             for (let CE = -DE; CE <= DE; CE += Math.max(1, DE))
-               for (let XE = -qE; XE <= qE; XE += Math.max(1, qE)) {
-                 const uE = OE.getOrGenerate(EE + CE, mE + XE, pE.g.GroundHeight);
-                 lE = Math.min(lE, uE), UE = Math.max(UE, uE)
-               }
-             return UE - lE
+           getAllCaves(kk, mk) {
+             return this.allCavesCache.getOrGenerate(kk, mk)
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9265-L9286` → after: `L8406-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8406-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8406-L8426) · [Before (L9265-L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9265-L9286)

```diff
-           getPrefabGroundingInfo(EE, mE, XE, uE, OE) {
-             const pE = EE.prefab,
-               lE = EE.centreX,
-               UE = EE.centreZ,
-               DE = [];
-             if ("centre" === pE.groundingPoints) DE.push([lE, UE]);
-             else
-               for (const IE of pE.groundingPoints) {
-                 const mE = ym(EE, IE.localX, IE.localZ),
-                   XE = bm(EE, IE.localX, IE.localZ);
-                 DE.push([mE, XE])
-               }
-             let qE;
-             const CE = pE.undergroundYInterval;
-             if (null !== CE) {
-               const {
- ... (6 more removed lines; see GitHub link above)
+           getGroundHeight(kk, mk) {
+             return this.heightmapVals.getOrGenerate(kk, mk, ck.g.GroundHeight)
+           }
+           getDecoratableCaves(kk, mk) {
+             return this.decoratableCavesCache.getOrGenerate(kk, mk)
+           }
+         }
+ 
+         function um(kk, mk, Gk, Qk) {
+           if (mk > Qk.getGroundHeight(kk, Gk)) return !1;
+           const hk = Qk.getAllCaves(kk, Gk);
+           for (const ck of hk)
+             if (mk >= ck.floorY && mk <= ck.ceilingY) return !1;
+           return !0
+         }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9288-L9289` → after: `L8428-L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8428-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8428-L8436) · [Before (L9288-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9288-L9289)

```diff
-           getSurfaceGroundingInfoFromGroundingPoints(EE, mE, XE, uE, OE) {
-             let UE = 1e4;
+           return null !== xk ? xk : 0 === Hk.length ? null : Hk[Math.floor(hk * Hk.length)]
+         }
+         class am {
+           constructor(kk, mk, Gk) {
+             let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+             this.Nj = mk, this.seed = Gk, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             const ck = Rm(kk, Qk);
+             let xk = 0,
+               Hk = 0;
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9291-L9313` → after: `L8438-L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8438-L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8438-L8441) · [Before (L9291-L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9291-L9313)

```diff
-               const EE = DE[0],
-                 qE = DE[1];
-               for (let DE = EE - mE; DE < EE + mE; DE++)
-                 for (let EE = qE - mE; EE < qE + mE; EE++) {
-                   if (XE.getOrGenerate(DE, EE, pE.g.WaterHeight) !== lE.q) return {
-                     anchorY: -1e4,
-                     isOnSolidGround: !1
-                   };
-                   const mE = XE.getOrGenerate(DE, EE, pE.g.GroundHeight);
-                   if (oE.isInCave(DE, mE, EE, uE)) return {
-                     anchorY: -1e4,
-                     isOnSolidGround: !1
-                   };
-                   if (FE.c.isNearFixedPointPrefab(DE, EE, OE)) return {
-                     anchorY: -1e4,
-                     isOnSolidGround: !1
- ... (7 more removed lines; see GitHub link above)
+               var Jk;
+               if (!Number.isInteger(hk.clusterBoxSize) || hk.clusterBoxSize < 2 || hk.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${hk.seedPrefix}" has invalid clusterBoxSize (${hk.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               const kk = hk.clusterBoxSize >> 1;
+               kk > xk && (xk = kk), Hk += Math.max(hk.OG, null !== (Jk = hk.WG) && void 0 !== Jk ? Jk : hk.OG)
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9316-L9317` → after: `L8446-L8455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8446-L8455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8446-L8455) · [Before (L9316-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9316-L9317)

```diff
-           getCaveGroundingInfoFromGroundingPoints(EE, mE, XE, uE, OE, pE) {
-             const lE = [];
+           getDecorationsForChunkColumn(kk, mk, Gk, Qk) {
+             const hk = [],
+               ck = this.Nj,
+               xk = kk + ck,
+               Hk = mk + ck,
+               Jk = new Sm(Gk, Qk, 4, 3),
+               dk = kk + (ck >> 1),
+               Zk = mk + (ck >> 1),
+               jk = this.pointsGen.getPointsAroundPoint(dk, Zk),
+               Mk = this.maxHalfBox;
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9321-L9326` → after: `L8459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8459) · [Before (L9321-L9326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9321-L9326)

```diff
-               for (let uE = EE - mE; uE < EE + mE; uE++)
-                 for (let EE = XE - mE; EE < XE + mE; EE++) wE(uE, EE, pE, !1, lE)
-             }
- 
-             function UE(EE, mE) {
-               return Math.floor(XE.next() * (mE - EE + 1)) + EE
+               Gk + Mk <= kk || Gk - Mk >= xk || Qk + Mk <= mk || Qk - Mk >= Hk || this.collectClusterPlacements(Gk, Qk, kk, xk, mk, Hk, Jk, hk)
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9328-L9335` → after: `L8461-L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8461-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8461-L8511) · [Before (L9328-L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9328-L9335)

```diff
-             if (0 === lE.length) return {
-               anchorY: UE(uE, OE),
-               isOnSolidGround: !0
-             };
-             if (function(EE, mE, XE) {
-                 for (let uE = 0; uE < EE.length; uE++) {
-                   const OE = EE[uE];
-                   (OE.floorY < mE || OE.floorY > XE) && (EE.splice(uE, 1), uE--)
+             return hk
+           }
+           static addCaveDecorationsToChunk(kk, mk, Gk, Qk, hk, ck) {
+             const xk = Gk + hk;
+             for (const Hk of ck) Hk.y >= Gk && Hk.y < xk && kk.set(Hk.x - mk, Hk.y - Gk, Hk.z - Qk, Hk.vH)
+           }
+           collectClusterPlacements(kk, mk, Gk, Qk, hk, ck, xk, Hk) {
+             const Jk = xk.getDecoratableCaves(kk, mk);
+             if (0 === Jk.length) return;
+             const Zk = new dk.f(`${this.seed}|${kk}|${mk}|cluster`),
+               jk = Zk.next(),
+               Mk = Zk.next(),
+               nk = Zk.next(),
+               ek = Jk[Math.floor(jk * Jk.length)],
+               Xk = ek.floorY + Math.floor(Mk * (ek.ceilingY - ek.floorY + 1));
+             let Uk = 0,
+ ... (35 more added lines; see GitHub link above)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9337-L9343` → after: `L8513-L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8513-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8513-L8595) · [Before (L9337-L9343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9337-L9343)

```diff
-               }(lE, uE, OE), 0 === lE.length) return {
-               anchorY: -1e4,
-               isOnSolidGround: !1
-             };
-             return {
-               anchorY: lE[UE(0, lE.length - 1)].floorY,
-               isOnSolidGround: !0
+           }
+         }
+ 
+         function wm(kk, mk, Gk, Qk) {
+           const hk = Qk.getDecoratableCaves(kk, Gk);
+           for (const ck of hk)
+             if (mk >= ck.floorY && mk <= ck.ceilingY) return !0;
+           return !1
+         }
+         var Em = Gk(66196);
+         const Ym = [{
+           blockName: "Moonstone Ore",
+           radius: 2,
+           GQ: 40,
+           PG: -85,
+           LG: -85,
+ ... (67 more added lines; see GitHub link above)
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9346-L9356` → after: `L8599-L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8599-L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8599-L8610) · [Before (L9346-L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9346-L9356)

```diff
-           getBlockFromPrefabAtPoint(EE, mE, XE, uE, OE) {
-             var pE, lE;
-             let UE = this.getPrefabBlock(EE, mE, XE, uE);
-             if (0 === UE) return UE;
-             var DE;
-             if (UE === this.emptySpawnerBlockId && (UE = null !== (DE = uE.spawnerBlockLocationToBlockId.get(EE, mE, XE)) && void 0 !== DE ? DE : this.defaultSpawnerBlockId), UE < 0) return UE;
-             if (UE = null !== (pE = null === (lE = uE.blockIdMapping) || void 0 === lE ? void 0 : lE[UE]) && void 0 !== pE ? pE : UE, void 0 !== this.chestToLootChestBlockId.reverseGet(UE)) {
-               var qE;
-               const pE = null !== (qE = uE.chestLocationToQuality.get(EE, mE, XE)) && void 0 !== qE ? qE : Pm.DEFAULT_CHEST_QUALITY,
-                 lE = new Am(UE, this.seed, EE, mE, XE, pE);
-               OE.set(EE, mE, XE, lE)
+           addOresToChunk(kk, mk, Gk, Qk, hk, xk, Hk) {
+             const Jk = Gk + this.Nj,
+               dk = Hk.length;
+             for (let Zk = 0; Zk < dk; Zk += 4) {
+               const dk = Hk[Zk + 1];
+               if (dk < Gk || dk >= Jk) continue;
+               const jk = Hk[Zk],
+                 Mk = Hk[Zk + 2];
+               if (dk < xk.get(jk, Mk, ck.g.GroundHeight) - hk) {
+                 const hk = Hk[Zk + 3];
+                 kk.set(jk - mk, dk - Gk, Mk - Qk, hk)
+               }
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9360-L9372` → after: `L8613-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8613-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8613-L8616) · [Before (L9360-L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9360-L9372)

```diff
-           getPrefabBlock(EE, mE, XE, uE) {
-             const OE = uE.prefab,
-               pE = mE - uE.anchorY;
-             if (pE < 0 || pE >= OE.dimensionY) return 0;
-             const lE = function(EE, mE, XE) {
-                 if (EE.shouldSwapXZ) return Jm(EE, XE);
-                 return om(EE, mE)
-               }(uE, EE, XE),
-               UE = function(EE, mE, XE) {
-                 if (EE.shouldSwapXZ) return om(EE, mE);
-                 return Jm(EE, XE)
-               }(uE, EE, XE);
-             return lE < 0 || lE >= OE.dimensionX || UE < 0 || UE >= OE.dimensionZ ? 0 : uE.decodedPrefabSchematic.get(lE, pE, UE)
+         }
+         class Km {
+           constructor() {
+             this.blocks = [], this.startY = 0
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9374-L9408` → after: `L8618-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8618-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8618-L8644) · [Before (L9374-L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9374-L9408)

```diff
-           getDecodedPrefabSchematic(EE) {
-             const mE = Pm.DECODED_PREFAB_SCHEMATIC_CACHE.get(EE.schematic);
-             if (void 0 !== mE) return mE;
-             const {
-               dimensionX: XE,
-               dimensionY: uE,
-               dimensionZ: OE
-             } = EE, pE = xE()(new Int32Array(XE * uE * OE), [XE, uE, OE]), lE = new jE.c;
-             for (const UE of EE.chestLocations) lE.set(UE.localX, UE.localY, UE.localZ, !0);
-             const qE = new jE.c;
-             for (const UE of EE.spawnerBlockLocations) qE.set(UE.localX, UE.localY, UE.localZ, !0);
-             for (let CE = 0; CE < XE; CE += DE.A)
-               for (let mE = 0; mE < uE; mE += DE.A)
-                 for (let IE = 0; IE < OE; IE += DE.A) {
-                   const cE = xE()(new Uint16Array(DE.A * DE.A * DE.A), [DE.A, DE.A, DE.A]),
-                     LE = EE.schematic.getRLEChunk((0, DE.R)(CE), (0, DE.R)(mE), (0, DE.R)(IE));
- ... (19 more removed lines; see GitHub link above)
+           set(kk, mk, Gk, Qk) {
+             return this.blocks.push(kk, this.startY + mk, Gk, Qk), Qk
+           }
+         }
+         class bm {
+           constructor(kk, mk, Gk, Qk) {
+             this.Nj = kk, this.biomeSelector = mk, this.seed = Gk, this.random = new dk.f(""), this.lilyPadId = void 0, this.lilyPadId = Qk["Lily Pad"].id
+           }
+           getInfoForChunkColumn(kk, mk, Gk, Qk, hk, Hk) {
+             const Jk = [],
+               dk = [],
+               Zk = [],
+               jk = new Km;
+             let Mk = 1 / 0,
+               nk = -1 / 0,
+               ek = !1;
+ ... (11 more added lines; see GitHub link above)
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9410` → after: `L8646-L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8646-L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8646-L8667) · [Before (L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9410)

```diff
-             return Pm.DECODED_PREFAB_SCHEMATIC_CACHE.set(EE.schematic, pE), pE
+                 let Pk = gk.floraGenerator;
+                 if (gk.hasScatteredLakes && this.isBesideLake(Xk, Uk, Gk) && (this.random.reseed(`${Xk}|${Uk}|${this.seed}oasisShore`), this.random.next() < .85 && (dk.push(Ck, pk, Rk), Pk = this.biomeSelector.baseBiome.floraGenerator)), !lk.isInCave(Xk, pk, Uk, Qk) && !rk.e.isWi … [truncated]
+                   for (let Gk = pk + 1; Gk <= pk + gk.maxFloraHeight; Gk += this.Nj) jk.startY = Gk, Pk.addBiomeFloraToColumn(jk, kk, mk, Xk, Gk, Uk, pk)
+               }
+             return {
+               minTerrainHeight: Mk,
+               maxTerrainHeight: nk,
+               hasWater: ek,
+               water: new Int32Array(Jk),
+               banks: new Int32Array(dk),
+               flora: new Int32Array(jk.blocks),
+               lilyPads: new Int32Array(Zk)
+             }
+           }
+           isInsideWater(kk, mk, Gk) {
+             return Gk.getOrGenerate(kk + 1, mk, ck.g.WaterHeight) !== xk.q && Gk.getOrGenerate(kk - 1, mk, ck.g.WaterHeight) !== xk.q && Gk.getOrGenerate(kk, mk + 1, ck.g.WaterHeight) !== xk.q && Gk.getOrGenerate(kk, mk - 1, ck.g.WaterHeight) !== xk.q
+ ... (6 more added lines; see GitHub link above)
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9414-L9416` → after: `L8672-L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8672-L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8672-L8673) · [Before (L9414-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9414-L9416)

```diff
-         function om(EE, mE) {
-           let XE = mE - EE.anchorX;
-           return null !== EE.xRotationOffset && (XE = EE.xRotationOffset - XE), XE
+         function Bm(kk, mk, Gk) {
+           return "object" === typeof kk && null !== kk && kk.constructor === mk && Gk.every((Gk => kk[Gk] === mk.prototype[Gk]))
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9419-L9421` → after: `L8676-L8677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8676-L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8676-L8677) · [Before (L9419-L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9419-L9421)

```diff
-         function Jm(EE, mE) {
-           let XE = mE - EE.anchorZ;
-           return null !== EE.zRotationOffset && (XE = EE.zRotationOffset - XE), XE
+         function Nm(kk) {
+           return 0 | kk
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9424-L9434` → after: `L8680-L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8680-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8680-L8685) · [Before (L9424-L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9424-L9434)

```diff
-         function Tm(EE, mE) {
-           const {
-             prefab: XE
-           } = EE, uE = XE.dimensionX - 1, OE = XE.dimensionZ - 1, pE = ym(EE, 0, 0), lE = ym(EE, uE, OE), UE = bm(EE, 0, 0), DE = bm(EE, uE, OE);
-           return {
-             minX: Math.min(pE, lE),
-             maxX: Math.max(pE, lE),
-             mX: mE,
-             XX: mE + XE.dimensionY - 1,
-             minZ: Math.min(UE, DE),
-             maxZ: Math.max(UE, DE)
+         function Wm(kk) {
+           const mk = [];
+           for (const Gk of kk) {
+             const kk = dm(Gk);
+             if (null === kk) return null;
+             mk.push(kk)
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9438-L9442` → after: `L8690-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8690-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8690-L8699) · [Before (L9438-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9438-L9442)

```diff
-         function ym(EE, mE, XE) {
-           return function(EE, mE) {
-             null !== EE.xRotationOffset && (mE = EE.xRotationOffset - mE);
-             return mE + EE.anchorX
-           }(EE, EE.shouldSwapXZ ? XE : mE)
+         function Vm(kk) {
+           if (!Bm(kk, hk.c, tm)) return null;
+           const mk = kk,
+             Gk = dm(mk.gridSize),
+             Qk = dm(mk.minDist);
+           return mk.useJitteredGrid && mk.useKthClosestPoint && "string" === typeof mk.seed && null !== Gk && null !== Qk ? {
+             seed: mk.seed,
+             gridSize: Gk,
+             minDistance: Qk
+           } : null
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9445-L9449` → after: `L8702-L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8702-L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8702-L8734) · [Before (L9445-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9445-L9449)

```diff
-         function bm(EE, mE, XE) {
-           return function(EE, mE) {
-             null !== EE.zRotationOffset && (mE = EE.zRotationOffset - mE);
-             return mE + EE.anchorZ
-           }(EE, EE.shouldSwapXZ ? mE : XE)
+         function zm(kk) {
+           const mk = [];
+           for (const jk of kk.anchorOptions) {
+             const kk = Wm([jk.offset[0], jk.offset[1], jk.offset[2], jk.vH]);
+             if (null === kk) return null;
+             const [Gk, Qk, hk, ck] = kk;
+             mk.push({
+               offset: [Gk, Qk, hk],
+               vH: ck,
+               below: jk.offset === Xm
+             })
+           }
+           const Gk = Wm([kk.clusterBoxSize, kk.KG, kk.bG, kk.OG]);
+           if (null === Gk) return null;
+           const [Qk, hk, ck, xk] = Gk, {
+             WG: Hk,
+ ... (17 more added lines; see GitHub link above)
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9451-L9469` → after: `L8736-L8779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8736-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8736-L8779) · [Before (L9451-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9451-L9469)

```diff
-         Pm.DECODED_PREFAB_SCHEMATIC_CACHE = new WeakMap, Pm.BLOCK_ID_MAPPINGS = void 0, Pm.DEFAULT_MOB_TYPE = "Draugr Zombie", Pm.DEFAULT_CHEST_QUALITY = DE.h.COMMON;
-         var Hm = function(EE) {
-             return EE[EE.STANDARD = 0] = "STANDARD", EE[EE.FRILLED = 1] = "FRILLED", EE[EE.TALL = 2] = "TALL", EE[EE.FLAT = 3] = "FLAT", EE[EE.DROOPY = 4] = "DROOPY", EE
-           }(Hm || {}),
-           hm = function(EE) {
-             return EE[EE.TOP = 0] = "TOP", EE[EE.UPPER_MIDDLE = 1] = "UPPER_MIDDLE", EE[EE.MIDDLE = 2] = "MIDDLE", EE[EE.LOWER_MIDDLE = 3] = "LOWER_MIDDLE", EE[EE.BOTTOM = 4] = "BOTTOM", EE
-           }(hm || {}),
-           jm = function(EE) {
-             return EE[EE.CIRCLE = 0] = "CIRCLE", EE[EE.DIAMOND = 1] = "DIAMOND", EE
-           }(jm || {}),
-           zm = function(EE) {
-             return EE[EE.ALWAYS = 0] = "ALWAYS", EE[EE.SOMETIMES = 1] = "SOMETIMES", EE[EE.NEVER = 2] = "NEVER", EE
-           }(zm || {});
-         class Qm {
-           static initCanopyGenerationSchemaByShape(EE, mE, XE, uE) {
-             return this.initCanopyGenerationSchemaByFunction(XE, ((XE, OE) => {
- ... (3 more removed lines; see GitHub link above)
+ 
+         function Am(kk) {
+           if (!Bm(kk, Em.e, ["addBiomeFloraToColumn"])) return null;
+           const mk = kk,
+             Gk = Wm([mk.grassChance, mk.tallGrassChance, mk.cornChance, mk.spectralGrassChance, mk.pineGrassChance, mk.pineFernChance, mk.jungleTallGrassChance, mk.catnipChance, mk.autumnFernChance]),
+             Qk = Wm([mk.cactusChance, mk.maxCactusHeight]),
+             ck = function(kk) {
+               const mk = dm(kk.totalFlowerPatchChance);
+               if (null === mk) return;
+               if (!kk.doFlowerGen || !(mk > 0)) return null;
+               const Gk = kk.flowerPatchPointGen,
+                 Qk = Bm(Gk, hk.c, tm) ? Mm(Gk) : null,
+                 ck = dm(kk.maxPatchRadius);
+               if (null === Qk || null === ck || !Array.isArray(kk.flowerInfos)) return;
+               const xk = [];
+               for (const hk of kk.flowerInfos) {
+ ... (28 more added lines; see GitHub link above)
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9471-L9476` → after: `L8781-L8806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8781-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8781-L8806) · [Before (L9471-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9471-L9476)

```diff
-           static initCanopyGenerationSchemaByFunction(EE, mE) {
-             const XE = new uE.e(2 * EE + 1, [-EE, -EE]);
-             for (let uE = -EE; uE <= EE; uE++)
-               for (let OE = -EE; OE <= EE; OE++) {
-                 const EE = mE(uE, OE);
-                 XE.set(uE, OE, EE)
+         }
+ 
+         function ym(kk) {
+           const {
+             biomeSelector: mk,
+             surfaceGenerator: Gk,
+             caveDecorationGenerator: Qk,
+             chunkFiller: hk
+           } = kk, ck = hk.oreGenerator;
+           if (32 !== kk.Nj || !Bm(mk, km.c, ["getBiomeFromId"]) || !Bm(Gk, bm, ["getInfoForChunkColumn", "isInsideWater", "isBesideLake", "isLakeWater"]) || 32 !== Gk.Nj || Gk.biomeSelector !== mk || "string" !== typeof Gk.seed || ck.seed !== Gk.seed || Qk.seed !== Gk.seed) retur … [truncated]
+           const xk = function(kk) {
+               if (!Bm(kk, Om, ["getOreBlocksForChunk"]) || 32 !== kk.Nj) return null;
+               const mk = [];
+               for (const Gk of kk.kQ) {
+                 const kk = Vm(Gk.pointGenerator),
+                   Qk = Wm([Gk.radius, Gk.PG, Gk.LG, Gk.QQ]);
+ ... (10 more added lines; see GitHub link above)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9478` → after: `L8808-L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8808-L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8808-L8859) · [Before (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9478)

```diff
-             return XE
+               return mk
+             }(ck),
+             Hk = function(kk, mk) {
+               if (!Bm(kk, am, ["getDecorationsForChunkColumn", "collectClusterPlacements", "scatterClusterCells"]) || 32 !== kk.Nj) return null;
+               const Gk = Vm(kk.pointsGen),
+                 Qk = dm(kk.maxHalfBox),
+                 {
+                   numCaveTypes: hk,
+                   caveTypeToBlockId: ck
+                 } = mk.caveMetadataForChunkCache;
+               if (null === Gk || null === Qk || 16 !== hk) return null;
+               const xk = [];
+               for (const Jk of kk.configs) {
+                 const kk = zm(Jk);
+                 if (null === kk) return null;
+                 xk.push(kk)
+ ... (36 more added lines; see GitHub link above)
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9480-L9612` → after: `L8861-L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8861-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8861-L9032) · [Before (L9480-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9480-L9612)

```diff
-           constructor(EE, mE, XE, uE, pE) {
-             this.hI = XE, this.seed = uE, this.blockMetadata = pE, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
-             const lE = 1 / 30;
-             if (this.treeInfos = {
-                 [DE.t.Maple]: {
-                   trunkBlockId: pE["Maple Log"].id,
-                   trunkBaseId: pE["Maple Log|TreeBase|Maple"].id,
-                   canopyLeavesId: pE["Maple Leaves|TreeCanopy"].id,
-                   canopyLeavesWithDropId: pE["Fruity Maple Leaves"].id,
-                   canopyType: Hm.STANDARD,
-                   vineProbability: lE
-                 },
-                 [DE.t.Pine]: {
-                   trunkBlockId: pE["Pine Log"].id,
-                   trunkBaseId: pE["Pine Log|TreeBase|Pine"].id,
-                   canopyLeavesId: pE["Pine Leaves|TreeCanopy"].id,
- ... (117 more removed lines; see GitHub link above)
+           const Mk = Zk(mk.baseBiome.floraGenerator);
+           return -1 === Mk ? null : {
+             seed: Gk.seed,
+             kQ: xk,
+             uG: Hk,
+             floras: dk,
+             AG: jk,
+             baseFlora: Mk,
+             lilyPadId: Nm(Gk.lilyPadId)
+           }
+         }
+         const Fm = [0, 90, 180, 270];
+ 
+         function fm(kk) {
+           var mk;
+           return null === kk ? null : null !== (mk = dm(kk)) && void 0 !== mk ? mk : void 0
+ ... (156 more added lines; see GitHub link above)
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9614-L9660` → after: `L9034-L9057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9034-L9057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9034-L9057) · [Before (L9614-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9614-L9660)

```diff
-                 [DE.t.FallenLog]: {
-                   trunkBlockId: pE["Barkless Maple Log"].id,
-                   trunkBaseId: pE["Barkless Maple Log"].id,
-                   canopyLeavesId: 0,
-                   canopyLeavesWithDropId: null,
-                   canopyType: Hm.STANDARD,
-                   vineProbability: 0,
-                   minHeight: 3,
-                   maxHeight: 6
-                 }
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((EE => pE[EE].id)), this.maxTreeRadius = EE.maxTreeRadius, this.hI <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.hI <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
-             this.canopyInfos = {
-               [Hm.STANDARD]: {
-                 canopyBottomOffset: -2,
-                 canopyTopOffset: 1,
- ... (31 more removed lines; see GitHub link above)
+                 min: xk,
+                 max: Hk
+               }
+             }(jk.treePointGen) : null,
+             Lk = dm(jk.maxTreeRadius);
+           null !== Pk && null !== Lk && Pk.max > Pk.min || (Rk = !1);
+           const ik = null !== (mk = null === Pk || void 0 === Pk ? void 0 : Pk.max) && void 0 !== mk ? mk : 0,
+             Ik = function(kk) {
+               const mk = dm(kk.minTreeHeight),
+                 Gk = dm(kk.maxTreeHeight);
+               if (null === mk || null === Gk || "object" !== typeof kk.treeInfos || null === kk.treeInfos) return null;
+               const Qk = {};
+               for (const hk of Object.keys(kk.treeInfos)) {
+                 const ck = kk.treeInfos[hk],
+                   xk = Number(hk);
+                 if (void 0 === ck || !Number.isInteger(xk) || xk < 0 || xk > 255) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9662-L9677` → after: `L9059-L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9059-L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9059-L9090) · [Before (L9662-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9662-L9677)

```diff
-               },
-               [Hm.FLAT]: {
-                 canopyBottomOffset: 0,
-                 canopyTopOffset: 1,
-                 radius: 3,
-                 canopyLevelToGenerationSchema: {
-                   [hm.TOP]: Qm.initCanopyGenerationSchemaByShape(2.2, 2.5, 3, jm.CIRCLE),
-                   [hm.UPPER_MIDDLE]: Qm.initCanopyGenerationSchemaByFunction(3, ((EE, mE) => {
-                     if (Math.sqrt(EE * EE + mE * mE) > 3.2) return zm.NEVER;
-                     const XE = Math.abs(EE),
-                       uE = Math.abs(mE);
-                     return 1 === XE && 3 === uE || 3 === XE && 1 === uE ? zm.SOMETIMES : zm.ALWAYS
-                   })),
-                   [hm.MIDDLE]: null,
-                   [hm.LOWER_MIDDLE]: null,
-                   [hm.BOTTOM]: null
+               }
+               return Qk
+             }(jk);
+           null === Ik && (Rk = !1);
+           const Tk = [];
+           for (const {
+               biome: hk
+             }
+             of xk.AG) {
+             if (hk.getRandomPrefab !== sk.g.prototype.getRandomPrefab || hk.hasPrefabs !== sk.g.prototype.hasPrefabs || hk.allowsPrefab !== sk.g.prototype.allowsPrefab) return null;
+             let mk = null;
+             if (hk.canPlaceSurfacePrefab !== sk.g.prototype.canPlaceSurfacePrefab) {
+               const Gk = hk;
+               if (mk = dm(Gk.maxPrefabDistFromLakeEdge), !(hk instanceof sk.I) || hk.canPlaceSurfacePrefab !== sk.I.prototype.canPlaceSurfacePrefab || Gk.worldGenerator !== kk || null === mk) return null
+             }
+             const Gk = hk.prefabDataPerType,
+ ... (16 more added lines; see GitHub link above)
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9680-L9693` → after: `L9123-L9305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9123-L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9123-L9305) · [Before (L9680-L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9680-L9693)

```diff
-               [Hm.DROOPY]: {
-                 canopyBottomOffset: -2,
-                 canopyTopOffset: 1,
-                 radius: 2,
-                 canopyLevelToGenerationSchema: {
-                   [hm.TOP]: Qm.initCanopyGenerationSchemaByShape(2, 2, 2, jm.CIRCLE),
-                   [hm.UPPER_MIDDLE]: Qm.initCanopyGenerationSchemaByShape(2.2, 2.8, 2, jm.CIRCLE),
-                   [hm.MIDDLE]: null,
-                   [hm.LOWER_MIDDLE]: Qm.initCanopyGenerationSchemaByFunction(2, ((EE, mE) => 2 === Math.abs(EE) && 2 === Math.abs(mE) ? zm.SOMETIMES : zm.ALWAYS)),
-                   [hm.BOTTOM]: Qm.initCanopyGenerationSchemaByFunction(2, ((EE, mE) => {
-                     const XE = Math.abs(EE),
-                       uE = Math.abs(mE);
-                     return 2 === XE && 2 === uE || 0 === XE && 1 === uE || 1 === XE && 0 === uE ? zm.ALWAYS : zm.NEVER
-                   }))
+               treeMin: null !== (Qk = null === Pk || void 0 === Pk ? void 0 : Pk.min) && void 0 !== Qk ? Qk : 0,
+               treeMax: ik,
+               maxTreeRadius: null !== Lk && void 0 !== Lk ? Lk : 0,
+               treeInfos: GG(Ik),
+               fallenLogType: Jk.s.FallenLog
+             },
+             live: {
+               prefabs: pk,
+               rotationValues: Xk.values,
+               mirrorValues: Uk.values
+             },
+             stages: Mk.A | (Rk ? Mk.D : 0)
+           }
+         }
+ 
+         function GG(kk) {
+ ... (167 more added lines; see GitHub link above)
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9710-L9734` → after: `L9310-L9358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9310-L9358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9310-L9358) · [Before (L9710-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9710-L9734)

```diff
-           getTreesForChunk(EE, mE, XE, uE, OE, UE, CE) {
-             const IE = [];
-             for (let cE = EE - this.maxTreeRadius; cE < EE + this.hI + this.maxTreeRadius; cE++)
-               for (let EE = mE - this.maxTreeRadius; EE < mE + this.hI + this.maxTreeRadius; EE++) {
-                 if (!this.treePointGen.isPoint(cE, EE)) continue;
-                 const mE = uE.biome(cE, EE);
-                 if (null !== mE.treeMinDist) {
-                   if (mE.getTotalTreeChance() <= 0 && console.error("Biome", mE, "has 0 total tree chance"), XE.getOrGenerate(cE, EE, pE.g.WaterHeight) !== lE.q) continue;
-                   const uE = XE.getOrGenerate(cE, EE, pE.g.GroundHeight);
-                   if (oE.isInCave(cE, uE, EE, OE)) continue;
-                   if (Pm.isWithinPrefabClearing(cE, EE, UE)) continue;
-                   if (FE.c.isNearFixedPointPrefab(cE, EE, CE)) continue;
-                   const LE = new qE.j(`${cE}${EE}${this.seed}treeHeight`),
-                     ME = Qm.getTreeTypeFromBiome(mE, LE);
-                   let {
-                     height: eE,
- ... (9 more removed lines; see GitHub link above)
+         }
+         class XG {
+           constructor(kk) {
+             this.itemCategoryDistributions = void 0, this.shouldEnchantDistribution = void 0, this.enchantmentTier = void 0;
+             const mk = [];
+             for (const Qk of kk.itemCategories) {
+               const kk = new dk.j(Qk.minItems, Qk.maxItems + 1),
+                 hk = [];
+               for (const mk of Qk.items) {
+                 var Gk;
+                 const kk = mk.amount ? new dk.j(mk.amount.min, mk.amount.max + 1) : null,
+                   Qk = null !== (Gk = mk.itemAttributesDistribution) && void 0 !== Gk ? Gk : null;
+                 hk.push({
+                   weight: mk.frequency,
+                   value: {
+                     name: mk.name,
+ ... (33 more added lines; see GitHub link above)
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9759-L9764` → after: `L9366-L9369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9366-L9369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9366-L9369) · [Before (L9759-L9764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9759-L9764)

```diff
-           static getTreeTypeFromBiome(EE, mE) {
-             const XE = Math.floor(mE.next() * EE.getTotalTreeChance());
-             let uE = 0,
-               OE = 0;
-             for (; uE <= XE;) uE += EE.treeChances[OE].chance, OE++;
-             return EE.treeChances[OE - 1].treeType
+           getEnchantmentAttributesForItem(kk, mk, Gk) {
+             if (!this.shouldEnchantDistribution.sample(kk)) return null;
+             const Qk = ZG.getPossibleEnchantmentsForItem(Gk);
+             return 0 === Qk.length ? null : ZG.chooseRandomEnchantmentAttributes(kk, this.enchantmentTier, Qk, mk())
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9766-L9774` → after: `L9371-L9587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9371-L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9371-L9587) · [Before (L9766-L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9766-L9774)

```diff
-           addTreesToChunk(EE, mE, XE, uE, OE) {
-             for (const pE of OE) {
-               const OE = new qE.j(`${pE.treeX}|${pE.treeZ}|${pE.trunkBase}|tree`);
-               if (pE.treeType === DE.t.Dead || pE.treeType === DE.t.FallenLog) {
-                 this.addDeadTreeToChunk(EE, mE, XE, uE, pE, OE);
-                 continue
-               }
-               const lE = this.addTreeCanopyToChunk(EE, mE, XE, uE, pE, OE);
-               this.addTreeTrunkToChunk(EE, mE, XE, uE, pE, lE)
+         }
+ 
+         function UG(kk, mk) {
+           let Gk = 0;
+           for (const ck of kk) Gk += ck.frequency;
+           const Qk = mk / Gk,
+             hk = [];
+           for (const ck of kk) hk.push({
+             ...ck,
+             frequency: ck.frequency * Qk
+           });
+           return hk
+         }
+         var gG = function(kk) {
+           return kk.WOOD = "Wood", kk.STONE = "Stone", kk.IRON = "Iron", kk.GOLD = "Gold", kk.DIAMOND = "Diamond", kk
+         }(gG || {});
+ ... (201 more added lines; see GitHub link above)
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9776-L9791` → after: `L9589-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9589-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9589-L9594) · [Before (L9776-L9791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9776-L9791)

```diff
-           }
-           addDeadTreeToChunk(EE, mE, XE, uE, OE, pE) {
-             const lE = this.deadWoodIds[Math.floor(pE.next() * this.deadWoodIds.length)],
-               {
-                 treeX: UE,
-                 treeZ: qE,
-                 trunkBase: CE,
-                 height: IE
-               } = OE,
-               cE = (OE, pE, UE) => {
-                 OE >= mE && OE < mE + this.hI && pE >= XE && pE < XE + this.hI && UE >= uE && UE < uE + this.hI && EE.set(OE - mE, pE - XE, UE - uE, lE)
-               };
-             if (OE.treeType === DE.t.FallenLog) {
-               if (IE <= 1) return void cE(UE, CE, qE);
-               for (let EE = -1; EE < IE - 1; EE++) cE(0 === OE.vineDir ? UE + EE : UE, CE, 0 === OE.vineDir ? qE : qE + EE);
-               return
+           }, {
+             name: "Maple Log",
+             frequency: 1,
+             amount: {
+               min: 10,
+               max: 20
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9793-L9801` → after: `L9596-L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9596-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9596-L9601) · [Before (L9793-L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9793-L9801)

```diff
-             for (let DE = CE; DE < CE + IE; DE++) cE(UE, DE, qE);
-             const LE = IE <= 3 ? 1 : 1 + Math.floor(3 * pE.next()),
-               ME = CE + (IE >> 1);
-             for (let DE = 0; DE < LE; DE++) {
-               const EE = ME + Math.floor(pE.next() * (CE + IE - ME)),
-                 mE = Math.floor(4 * pE.next()),
-                 XE = 0 === mE ? 1 : 1 === mE ? -1 : 0,
-                 uE = 2 === mE ? 1 : 3 === mE ? -1 : 0;
-               cE(UE + XE, EE, qE + uE), pE.next() < .5 && cE(UE + 2 * XE, EE + (pE.next() < .6 ? 1 : 0), qE + 2 * uE)
+           }, {
+             name: "Bricks",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9803-L9838` → after: `L9603-L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9603-L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9603-L9608) · [Before (L9803-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9803-L9838)

```diff
-             pE.next() < .35 && cE(UE, CE + IE, qE)
-           }
-           addTreeCanopyToChunk(EE, mE, XE, uE, OE, pE) {
-             const lE = OE.treeX,
-               UE = OE.treeZ,
-               DE = OE.trunkBase,
-               qE = DE + OE.height - 1,
-               CE = this.treeInfos[OE.treeType],
-               IE = this.canopyInfos[CE.canopyType],
-               cE = DE + OE.height + IE.canopyBottomOffset,
-               LE = DE + OE.height + IE.canopyTopOffset,
-               ME = Math.max(cE, XE),
-               eE = Math.min(LE, XE + this.hI - 1);
-             if (eE < ME) return cE;
-             const AE = Math.max(lE - IE.radius, mE),
-               PE = Math.min(lE + IE.radius, mE + this.hI - 1);
- ... (20 more removed lines; see GitHub link above)
+           }, {
+             name: "Chalk",
+             frequency: .5,
+             amount: {
+               min: 15,
+               max: 40
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9840-L9857` → after: `L9610-L9631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9610-L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9610-L9631) · [Before (L9840-L9857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9840-L9857)

```diff
-           }
-           addFrilledCanopyToChunk(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE) {
-             const oE = PE.next() < .7;
-             for (let JE = lE; JE <= UE; JE++) {
-               const lE = JE - OE;
-               for (let OE = LE; OE <= ME; OE++) {
-                 const UE = eE - OE;
-                 let LE;
-                 if (0 === UE) LE = hm.TOP;
-                 else if (2 === UE) {
-                   if (!oE) continue;
-                   LE = hm.LOWER_MIDDLE
-                 } else LE = 4 === UE ? hm.BOTTOM : hm.UPPER_MIDDLE;
-                 const ME = AE[LE];
-                 for (let eE = DE; eE <= qE; eE++) {
-                   const UE = eE - pE;
- ... (2 more removed lines; see GitHub link above)
+           }], kk)
+         }
+ 
+         function IG(kk) {
+           const mk = [
+               ["White Concrete", "Orange Concrete", "Magenta Concrete", "Light Blue Concrete", "Yellow Concrete", "Lime Concrete", "Pink Concrete", "Gray Concrete", "Light Gray Concrete", "Cyan Concrete", "Purple Concrete", "Blue Concrete", "Brown Concrete", "Green Concrete", "Re … [truncated]
+               ["Green Glass", "White Glass", "Light Gray Glass", "Gray Glass", "Black Glass", "Brown Glass", "Red Glass", "Orange Glass", "Yellow Glass", "Lime Glass", "Cyan Glass", "Light Blue Glass", "Blue Glass", "Purple Glass", "Magenta Glass", "Pink Glass"],
+               ["Patterned Green Glass", "Patterned White Glass", "Patterned Light Gray Glass", "Patterned Gray Glass", "Patterned Black Glass", "Patterned Brown Glass", "Patterned Red Glass", "Patterned Orange Glass", "Patterned Yellow Glass", "Patterned Lime Glass", "Patterned C … [truncated]
+               ["White Baked Clay", "Orange Baked Clay", "Magenta Baked Clay", "Light Blue Baked Clay", "Yellow Baked Clay", "Lime Baked Clay", "Pink Baked Clay", "Gray Baked Clay", "Light Gray Baked Clay", "Cyan Baked Clay", "Purple Baked Clay", "Blue Baked Clay", "Brown Baked Cl … [truncated]
+               ["White Ceramic", "Orange Ceramic", "Magenta Ceramic", "Light Blue Ceramic", "Yellow Ceramic", "Lime Ceramic", "Pink Ceramic", "Gray Ceramic", "Light Gray Ceramic", "Cyan Ceramic", "Purple Ceramic", "Blue Ceramic", "Brown Ceramic", "Green Ceramic", "Red Ceramic", "B … [truncated]
+               ["Stone Bricks", "Engraved Stone", "Mossy Stone Bricks", "Cracked Stone Bricks", "Mossy Messy Stone", "Compressed Messy Stone", "Extra Compressed Messy Stone", "Smooth Sandstone", "Engraved Sandstone", "Marked Sandstone", "Sandstone Bricks", "Smooth Red Sandstone",  … [truncated]
+               ["White Chalk", "Orange Chalk", "Magenta Chalk", "Light Blue Chalk", "Yellow Chalk", "Lime Chalk", "Pink Chalk", "Gray Chalk", "Light Gray Chalk", "Cyan Chalk", "Purple Chalk", "Blue Chalk", "Brown Chalk", "Green Chalk", "Red Chalk", "Black Chalk"]
+             ],
+             Gk = [];
+           for (const ck of mk) {
+             const kk = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9859` → after: `L9633-L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9633-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9633-L9634) · [Before (L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9859)

```diff
-             }
+             });
+             Gk.push(...UG(kk, 1))
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9861-L9872` → after: `L9636-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9636-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9636-L9643) · [Before (L9861-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9861-L9872)

```diff
-           addTallOrDroopyCanopyToChunk(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE) {
-             for (let oE = lE; oE <= UE; oE++) {
-               const lE = oE - OE;
-               for (let OE = LE; OE <= ME; OE++) {
-                 let UE;
-                 UE = OE === eE ? hm.TOP : OE === eE - 1 ? hm.UPPER_MIDDLE : OE === eE - 2 ? hm.LOWER_MIDDLE : hm.BOTTOM;
-                 const LE = AE[UE];
-                 for (let ME = DE; ME <= qE; ME++) {
-                   const UE = ME - pE;
-                   this.applyCanopyGenerationSchema(EE, mE, XE, uE, oE, OE, ME, CE, IE, cE, lE, UE, LE, PE)
-                 }
-               }
+           const Qk = ["Super Compressed Messy Stone", "Hyper Compressed Messy Stone", "Ultra Compressed Messy Stone"],
+             hk = [];
+           for (const ck of Qk) hk.push({
+             name: ck,
+             frequency: 1,
+             amount: {
+               min: 1,
+               max: 1
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9874-L9885` → after: `L9645-L9676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9645-L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9645-L9676) · [Before (L9874-L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9874-L9885)

```diff
-           }
-           addFlatCanopyToChunk(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE) {
-             for (let oE = lE; oE <= UE; oE++) {
-               const lE = oE - OE;
-               for (let OE = LE; OE <= ME; OE++) {
-                 let UE;
-                 OE === eE ? UE = hm.TOP : OE === eE - 1 && (UE = hm.UPPER_MIDDLE);
-                 const LE = AE[UE];
-                 for (let ME = DE; ME <= qE; ME++) {
-                   const UE = ME - pE;
-                   this.applyCanopyGenerationSchema(EE, mE, XE, uE, oE, OE, ME, CE, IE, cE, lE, UE, LE, PE)
-                 }
+           });
+           return [...UG(Gk, .999 * kk), ...UG(hk, .001 * kk)]
+         }
+ 
+         function TG(kk, mk) {
+           return UG([{
+             name: `${kk} Pickaxe`,
+             frequency: 1,
+             amount: null
+           }, {
+             name: `${kk} Axe`,
+             frequency: .9,
+             amount: null
+           }, {
+             name: `${kk} Spade`,
+             frequency: .7,
+ ... (16 more added lines; see GitHub link above)
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9888-L9938` → after: `L9688-L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9688-L9689) · [Before (L9888-L9938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9888-L9938)

```diff
-           }
-           applyCanopyGenerationSchema(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE) {
-             if (pE <= UE && 0 === CE && 0 === IE) return;
-             let ME;
-             const eE = cE.get(CE, IE);
-             if (eE === zm.ALWAYS) ME = DE;
-             else {
-               if (eE === zm.NEVER) return;
-               if (eE !== zm.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${eE}`);
-               if (!(LE.next() < .8)) return;
-               ME = DE
-             }
-             null !== qE && LE.next() < 1 / 15 && (ME = qE), EE.set(OE - mE, pE - XE, lE - uE, ME)
-           }
-           addTreeTrunkToChunk(EE, mE, XE, uE, OE, pE) {
-             const lE = mE + this.hI,
- ... (35 more removed lines; see GitHub link above)
+           });
+           return Gk.push(...UG(hk, mk)), UG(Gk, kk)
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9940-L9951` → after: `L9691-L9711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9691-L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9691-L9711) · [Before (L9940-L9951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9940-L9951)

```diff
-         class Sm {
-           constructor(EE, mE, XE, uE) {
-             this.treeBlocks = EE, this.startX = mE, this.startY = XE, this.startZ = uE
-           }
-           set(EE, mE, XE, uE) {
-             this.treeBlocks.push({
-               x: EE + this.startX,
-               y: mE + this.startY,
-               z: XE + this.startZ,
-               id: uE
-             })
-           }
+ 
+         function SG(kk, mk) {
+           return UG([{
+             name: `${kk} Sword`,
+             frequency: .75,
+             amount: null
+           }, {
+             name: `${kk} Bow`,
+             frequency: .6,
+             amount: null
+           }, {
+             name: `${kk} Crossbow`,
+             frequency: .15,
+             amount: null
+           }, ...vG(1, {
+             [gG.WOOD]: .05,
+ ... (5 more added lines; see GitHub link above)
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9953` → after: `L9713-L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9713-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9713-L9981) · [Before (L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9953)

```diff
-         let im = null;
+ 
+         function uG(kk, mk) {
+           if (kk === gG.STONE) throw new Error(`${kk} armour is not supported`);
+           const Gk = [{
+               name: `${kk} Helmet`,
+               frequency: 1,
+               amount: null
+             }, {
+               name: `${kk} Chestplate`,
+               frequency: 1,
+               amount: null
+             }, {
+               name: `${kk} Gauntlets`,
+               frequency: 1,
+               amount: null
+             }, {
+ ... (253 more added lines; see GitHub link above)
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9955-L9983` → after: `L9983-L9984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9983-L9984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9983-L9984) · [Before (L9955-L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9955-L9983)

```diff
-           constructor(EE, mE, XE, pE, lE, UE, DE, qE) {
-             this.biomeSelector = EE, this.noWaterHeightmapGenerator = mE, this.hydrology = XE, this.lakeRadiusNoiseModifier = pE, this.seed = lE, this.needOutsideWaterDist = DE, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
-           }
-           getWaterGenInfo(EE, mE, XE) {
-             const OE = this.maxRadius + XE,
-               pE = OE * OE;
-             let lE, UE = null,
-               DE = 0,
-               qE = 0,
-               CE = 1e4;
-             for (const IE of this.pointGenerator.getPointsAroundPoint(EE, mE)) {
-               if ((0, uE.K)(IE, EE, mE) > pE) continue;
-               const XE = this.getLakeAtOrigin(IE);
-               if (null === XE) continue;
-               void 0 === lE && (lE = this.lakeRadiusNoiseModifier.getOctaves(EE, mE) + this.lakeRadiusNoiseAmplitude);
-               const OE = (0, uE.H)(XE.origin, EE, mE),
- ... (13 more removed lines; see GitHub link above)
+           constructor(kk, mk, Gk, Qk, hk, ck, xk) {
+             this.lootChestBlockId = kk, this.seed = mk, this.x = Gk, this.y = Qk, this.z = hk, this.chestQuality = ck, this.nativeLoot = xk, this.lootChestInventoryDistribution = void 0, this.lootChestInventoryDistribution = DG[ck]
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9985-L9991` → after: `L9986-L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9986-L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9986-L9987) · [Before (L9985-L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9985-L9991)

```diff
-           getLakeAtOrigin(EE) {
-             const mE = this.lakes.get(EE[0], EE[1]);
-             if (!(0, DE.H)(mE)) return mE.lake;
-             const XE = this.buildLake(EE);
-             return this.lakes.set(EE[0], EE[1], {
-               lake: XE
-             }), XE
+           getBlockId() {
+             return this.lootChestBlockId
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9993-L10003` → after: `L9989-L9990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9989-L9990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9989-L9990) · [Before (L9993-L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9993-L10003)

```diff
-           buildLake(EE) {
-             const mE = this.biomeSelector.generate(EE[0], EE[1]);
-             if (!mE[0].biome.hasScatteredLakes) return null;
-             const {
-               minRadius: XE,
-               maxRadius: uE,
-               minGapFromHydrologyWater: OE
-             } = this, pE = new qE.j(`${EE[0]}|${EE[1]}${this.seed}oasisLake`), lE = this.hydrology.getHydrologyWaterGenInfo(EE[0], EE[1]), UE = Math.floor(lE.distFromWater - lE.waterRadius - OE);
-             if (UE < XE) return null;
-             const DE = Math.min(XE + Math.floor(pE.next() * (uE - XE + 1)), UE),
-               CE = Math.floor(this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(EE[0], EE[1], mE) - 7);
+           generate() {
+             var kk, mk;
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10005-L10008` → after: `L9992-L9998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9992-L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9992-L9998) · [Before (L10005-L10008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10005-L10008)

```diff
-               origin: [EE[0], EE[1]],
-               radius: DE,
-               waterHeight: CE,
-               bedHeight: Math.floor(CE - (4 + .35 * DE))
+               data: {
+                 persisted: {
+                   chestStr: null !== (kk = null === (mk = this.nativeLoot) || void 0 === mk ? void 0 : mk.chest(this.x, this.y, this.z, this.chestQuality)) && void 0 !== kk ? kk : this.jsChestStr(),
+                   lootQuality: this.chestQuality
+                 }
+               },
+               persisted: !0
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10011-L10014` → after: `L10001-L10008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10001-L10008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10001-L10008) · [Before (L10011-L10014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10011-L10014)

```diff
-         }
-         class Rm {
-           constructor() {
-             this.hasLake = !1, this.lakeCreationHasBeenAttempted = !1, this.lakeWaterHeight = 0, this.lakeRadius = 0, this.lakeBedHeight = 0
+           jsChestStr() {
+             const kk = `${this.seed}|${this.x}|${this.y}|${this.z}`,
+               mk = new dk.f(`${kk}|lootChestIds`),
+               Gk = Fk(fk, 21, (kk => Uint8Array.from({
+                 length: kk
+               }, (() => Math.floor(256 * mk.next()))))),
+               Qk = this.lootChestInventoryDistribution.sample(new dk.f(`${kk}|lootChest`), Gk);
+             return (0, Jk.z)(Qk)
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10019-L10052` → after: `L10012-L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10012-L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10012-L10026) · [Before (L10019-L10052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10019-L10052)

```diff
-           constructor(EE, mE, XE, OE, pE, lE, UE, DE) {
-             this.biomeSelector = EE, this.noWaterHeightmapGenerator = mE, this.needOutsideWaterBodyDist = lE, this.OX = DE, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
-               width: 23,
-               atFlux: 800
-             }, this.lakeSettings = {
-               minRadius: 15,
-               maxRadius: 60,
-               maxRadiusAtFlux: 1700,
-               noLakeFluxCutoff: 50
-             }, this.widthOffset = 2, this.seed = void 0, this.lakeRadiusNoiseModifier = void 0, this.lakeRadiusNoiseAmplitude = void 0, this.lastReadInfo = {
-               cellX: NaN,
-               cellZ: NaN,
-               info: null
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Bm || (Bm = new IE.c("water cells", UE ? 800 : 60, 6e4)), this.waterBodyInfos = Bm.partition();
-             const qE = Math.max(this.lakeSettings.maxRadius, this.maxRiverSettings.width / 2 + this.widthOffset) + lE + pE;
-             this.cellCenterMaxOffset = this.gridSize / 2 - qE, this.seed = XE, this.lakeRadiusNoiseModifier = new uE.i([{
- ... (18 more removed lines; see GitHub link above)
+           constructor(kk) {
+             this.seed = void 0, this.Nj = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.nativeLoot … [truncated]
+             const {
+               seed: mk,
+               Nj: Gk,
+               blockMetadata: Qk,
+               itemMetadata: xk,
+               prefabSize: Hk,
+               typeSettings: Jk
+             } = kk;
+             EG.BLOCK_ID_MAPPINGS || (EG.BLOCK_ID_MAPPINGS = new zk(Qk)), ZG || (ZG = new Ik(xk)), this.seed = mk, this.Nj = Gk, this.nativeLoot = Mk.v ? (0, Mk.R)((() => function(kk) {
+               const mk = HG();
+               return null === mk ? null : {
+                 seed: kk,
+                 ...mk
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10054-L10087` → after: `L10028-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10028-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10028-L10040) · [Before (L10054-L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10054-L10087)

```diff
-               of EE)
-               if (uE.hasScatteredLakes) return !0;
-             return this.biomeSelector.regionMayHaveScatteredLakes(mE, XE)
-           }
-           getDistToScatteredLakeEdge(EE, mE, XE) {
-             const uE = this.scatteredLakes.getWaterGenInfo(EE, mE, XE);
-             return null === uE ? 1e4 : Km(uE)
-           }
-           getHydrologyWaterGenInfo(EE, mE) {
-             const XE = [EE, mE],
-               OE = this.getWaterInfo(EE, mE, !0);
-             let pE = 1e4,
-               lE = 0,
-               UE = 0,
-               DE = 0,
-               qE = 0,
- ... (18 more removed lines; see GitHub link above)
+             }(mk))) : null, this.invisibleSolidBlockId = Qk["Invisible Solid"].id, this.emptySpawnerBlockId = Qk["Empty Spawner Block"].id, this.chestToLootChestBlockId = new Lk.e({
+               [Qk.Chest.id]: Qk["Loot Chest"].id,
+               [Qk["Chest|meta|rot2"].id]: Qk["Loot Chest|meta|rot2"].id,
+               [Qk["Chest|meta|rot3"].id]: Qk["Loot Chest|meta|rot3"].id,
+               [Qk["Chest|meta|rot4"].id]: Qk["Loot Chest|meta|rot4"].id
+             }, "number");
+             const dk = {};
+             for (const hk of ck.o) dk[hk] = Qk[`${hk} Spawner Block`].id;
+             this.mobTypeToSpawnerBlockId = dk, this.defaultSpawnerBlockId = this.mobTypeToSpawnerBlockId[EG.DEFAULT_MOB_TYPE], this.prefabRadius = Math.ceil(Hk / 2);
+             const Zk = {};
+             for (const ck in Jk) {
+               const kk = Number(ck);
+               Zk[kk] = {};
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10089-L10135` → after: `L10042-L10050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10042-L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10042-L10050) · [Before (L10089-L10135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10089-L10135)

```diff
-                 YD: EE,
-                 fracAlong: mE,
-                 lineSegmentLength: LE
-               } = (0, uE.A)(XE, cE.origin, OE.origin), ME = Math.floor(EE);
-               let eE = cE.incomingFlux;
-               eE += mE * cE.selfFlux;
-               const AE = Math.min(1, eE / this.maxRiverSettings.atFlux),
-                 PE = Math.max(1, Math.ceil(AE * this.maxRiverSettings.width)),
-                 oE = ME - PE / 2;
-               if (oE < pE)
-                 if (pE = oE, lE = ME, DE = AE, UE = PE, CE = cE.originNoWaterHeight + -3, OE.lakeInfo.hasLake) {
-                   IE = OE.lakeInfo.lakeWaterHeight;
-                   const EE = LE - OE.lakeInfo.lakeRadius,
-                     XE = LE * mE;
-                   qE = Math.min(1, XE / EE)
-                 } else IE = OE.originNoWaterHeight + -3, qE = mE
- ... (31 more removed lines; see GitHub link above)
+                 densitySettings: Qk
+               } = Jk[kk];
+               for (const ck in Qk) {
+                 const xk = Number(ck),
+                   Hk = Qk[xk];
+                 let Jk = null;
+                 if (null !== Hk) {
+                   const Qk = Math.ceil(400 / Hk.minDistanceBetweenPrefabs);
+                   Jk = new hk.c(`prefab|${kk}|${xk}`, Hk.minDistanceBetweenPrefabs, !1, !0, mk, Qk, Gk, null, !0)
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10139` → after: `L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10089) · [Before (L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10139)

```diff
-             return gm(this.needOutsideWaterBodyDist)
+             return ck
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10141-L10147` → after: `L10091-L10137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10091-L10137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10091-L10137) · [Before (L10141-L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10141-L10147)

```diff
-           getWaterInfo(EE, mE, XE) {
-             const uE = Math.floor(EE / this.gridSize),
-               OE = Math.floor(mE / this.gridSize),
-               pE = this.getCellInfo(uE, OE);
-             if (pE.uphills || this.fillInUphillInfo(uE, OE, pE), pE.downhill || pE.lakeInfo.lakeCreationHasBeenAttempted || (this.fillInLakeInfo(pE), pE.lakeInfo.lakeCreationHasBeenAttempted = !0), XE && pE.downhill) {
-               const EE = this.getWaterInfo(pE.downhill.origin[0], pE.downhill.origin[1], !1);
-               pE.downhill.lakeInfo = EE.lakeInfo
+           getPrefabsForChunk(kk, mk, Gk, Qk, hk, xk, Hk) {
+             const Jk = [],
+               dk = this.Nj >> 1,
+               Zk = kk - this.prefabRadius,
+               jk = kk + this.Nj + this.prefabRadius,
+               Mk = mk - this.prefabRadius,
+               nk = mk + this.Nj + this.prefabRadius;
+             for (const ek in this.prefabCentrePointGeneratorPerDensityPerType) {
+               const Xk = Number(ek),
+                 Uk = this.prefabCentrePointGeneratorPerDensityPerType[Xk];
+               for (const ek in Uk) {
+                 const gk = Number(ek),
+                   lk = Uk[gk];
+                 if (null === lk) continue;
+                 if (Xk === ck.n.SURFACE && gk === ck.m.VERY_HIGH && !Hk.regionMayHaveVeryHighSurfacePrefabs(Zk, Mk, jk, nk)) continue;
+                 const pk = lk.getPointsAroundPoint(kk + dk, mk + dk);
+ ... (31 more added lines; see GitHub link above)
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10151-L10167` → after: `L10141-L10169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10141-L10169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10141-L10169) · [Before (L10151-L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10151-L10167)

```diff
-           getCellInfo(EE, mE) {
-             if (EE === this.lastReadInfo.cellX && mE === this.lastReadInfo.cellZ) return this.lastReadInfo.info;
-             const XE = this.waterBodyInfos.get(EE, mE);
-             if (!(0, DE.H)(XE)) return this.lastReadInfo.cellX = EE, this.lastReadInfo.cellZ = mE, this.lastReadInfo.info = XE, XE;
-             const uE = this.getCellOrigin(EE, mE),
-               OE = this.biomeSelector.generate(uE[0], uE[1]),
-               pE = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(uE[0], uE[1], OE),
-               lE = {
-                 origin: uE,
-                 originNoWaterHeight: pE,
-                 downhill: this.getDownhillFromCell(EE, mE, pE),
-                 uphills: null,
-                 incomingFlux: null,
-                 selfFlux: this.getRainfall(uE[0], uE[1]),
-                 lakeInfo: new Rm
-               };
- ... (1 more removed lines; see GitHub link above)
+           prefabAtPoint(kk, mk, Gk, Qk, hk, ck) {
+             const xk = kk.prefab,
+               Hk = new ik.b;
+             for (let Zk = 0; Zk < xk.chestLocations.length; Zk++) {
+               const mk = xk.chestLocations[Zk],
+                 Gk = tG(kk, mk.localX, mk.localZ),
+                 ck = BG(kk, mk.localX, mk.localZ),
+                 Jk = Qk + mk.localY;
+               Hk.set(Gk, Jk, ck, hk[Zk])
+             }
+             const Jk = new ik.b;
+             for (let Zk = 0; Zk < xk.spawnerBlockLocations.length; Zk++) {
+               const mk = xk.spawnerBlockLocations[Zk],
+                 Gk = tG(kk, mk.localX, mk.localZ),
+                 hk = BG(kk, mk.localX, mk.localZ),
+                 Hk = Qk + mk.localY,
+ ... (13 more added lines; see GitHub link above)
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10169-L10174` → after: `L10171-L10179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10171-L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10171-L10179) · [Before (L10169-L10174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10169-L10174)

```diff
-           fillInUphillInfo(EE, mE, XE) {
-             const uE = this.getUphillsFromCell(EE, mE);
-             let OE = 0;
-             for (const {
-                 incomingFlux: pE,
-                 selfFlux: lE
+           static footprintRelief(kk, mk, Gk, Qk, hk) {
+             let xk = 1 / 0,
+               Hk = -1 / 0;
+             const Jk = Gk >> 1,
+               dk = Qk >> 1;
+             for (let Zk = -Jk; Zk <= Jk; Zk += Math.max(1, Jk))
+               for (let Gk = -dk; Gk <= dk; Gk += Math.max(1, dk)) {
+                 const Qk = hk.getOrGenerate(kk + Zk, mk + Gk, ck.g.GroundHeight);
+                 xk = Math.min(xk, Qk), Hk = Math.max(Hk, Qk)
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10176-L10177` → after: `L10181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10181) · [Before (L10176-L10177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10176-L10177)

```diff
-               of uE) OE += pE + lE;
-             XE.uphills = uE, XE.incomingFlux = OE
+             return Hk - xk
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10179-L10194` → after: `L10183-L10193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10183-L10193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10183-L10193) · [Before (L10179-L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10179-L10194)

```diff
-           getUphillsFromCell(EE, mE) {
-             const XE = [];
-             for (let pE = -1; pE <= 1; pE++)
-               for (let lE = -1; lE <= 1; lE++) {
-                 var uE, OE;
-                 const UE = EE + pE,
-                   DE = mE + lE,
-                   qE = Math.abs(pE) + Math.abs(lE);
-                 if (2 === qE || 0 === qE) continue;
-                 const CE = this.getCellInfo(UE, DE);
-                 (null === (uE = CE.downhill) || void 0 === uE ? void 0 : uE.cell[0]) === EE && (null === (OE = CE.downhill) || void 0 === OE ? void 0 : OE.cell[1]) === mE && (CE.uphills || this.fillInUphillInfo(UE, DE, CE), XE.push({
-                   incomingFlux: CE.incomingFlux,
-                   selfFlux: CE.selfFlux,
-                   origin: CE.origin,
-                   originNoWaterHeight: CE.originNoWaterHeight
-                 }))
+           getPrefabGroundingInfo(kk, mk, Gk, Qk, hk) {
+             const ck = kk.prefab,
+               xk = kk.centreX,
+               Hk = kk.centreZ,
+               Jk = [];
+             if ("centre" === ck.groundingPoints) Jk.push([xk, Hk]);
+             else
+               for (const jk of ck.groundingPoints) {
+                 const mk = tG(kk, jk.localX, jk.localZ),
+                   Gk = BG(kk, jk.localX, jk.localZ);
+                 Jk.push([mk, Gk])
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10196` → after: `L10195-L10204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10195-L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10195-L10204) · [Before (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10196)

```diff
-             return XE
+             let dk;
+             const Zk = ck.undergroundYInterval;
+             if (null !== Zk) {
+               const {
+                 PG: kk,
+                 LG: Gk
+               } = Zk;
+               dk = this.getCaveGroundingInfoFromGroundingPoints(Jk, ck.groundingRadius, mk, kk, Gk, Qk)
+             } else dk = this.getSurfaceGroundingInfoFromGroundingPoints(Jk, ck.groundingRadius, Gk, Qk, hk);
+             return dk.anchorY += ck.yOffset, dk
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10198-L10203` → after: `L10206-L10248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10206-L10248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10206-L10248) · [Before (L10198-L10203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10198-L10203)

```diff
-           getDownhillFromCell(EE, mE, XE) {
-             const uE = {
-               cell: [0, 0],
-               origin: null,
-               originNoWaterHeight: 0,
-               lakeInfo: new Rm
+           getSurfaceGroundingInfoFromGroundingPoints(kk, mk, Gk, Qk, hk) {
+             let Hk = 1e4;
+             for (const Jk of kk) {
+               const kk = Jk[0],
+                 dk = Jk[1];
+               for (let Jk = kk - mk; Jk < kk + mk; Jk++)
+                 for (let kk = dk - mk; kk < dk + mk; kk++) {
+                   if (Gk.getOrGenerate(Jk, kk, ck.g.WaterHeight) !== xk.q) return {
+                     anchorY: -1e4,
+                     isOnSolidGround: !1
+                   };
+                   const mk = Gk.getOrGenerate(Jk, kk, ck.g.GroundHeight);
+                   if (lk.isInCave(Jk, mk, kk, Qk)) return {
+                     anchorY: -1e4,
+                     isOnSolidGround: !1
+                   };
+ ... (27 more added lines; see GitHub link above)
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10205-L10218` → after: `L10250-L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10250-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10250-L10262) · [Before (L10205-L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10205-L10218)

```diff
-             let OE = -1;
-             for (let pE = -1; pE <= 1; pE++)
-               for (let lE = -1; lE <= 1; lE++) {
-                 const UE = EE + pE,
-                   DE = mE + lE,
-                   qE = Math.abs(pE) + Math.abs(lE);
-                 if (2 === qE || 0 === qE) continue;
-                 const CE = this.getCellOrigin(UE, DE),
-                   IE = this.biomeSelector.generate(CE[0], CE[1]),
-                   cE = this.noWaterHeightmapGenerator.getNoWaterHeightmapVal(CE[0], CE[1], IE),
-                   LE = XE - cE;
-                 LE > 0 && LE > OE && (OE = LE, uE.cell[0] = UE, uE.cell[1] = DE, uE.origin = CE, uE.originNoWaterHeight = cE)
-               }
-             return -1 !== OE ? uE : null
+             if (function(kk, mk, Gk) {
+                 for (let Qk = 0; Qk < kk.length; Qk++) {
+                   const hk = kk[Qk];
+                   (hk.floorY < mk || hk.floorY > Gk) && (kk.splice(Qk, 1), Qk--)
+                 }
+               }(xk, Qk, hk), 0 === xk.length) return {
+               anchorY: -1e4,
+               isOnSolidGround: !1
+             };
+             return {
+               anchorY: xk[Hk(0, xk.length - 1)].floorY,
+               isOnSolidGround: !0
+             }
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10220-L10224` → after: `L10264-L10276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10264-L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10264-L10276) · [Before (L10220-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10220-L10224)

```diff
-           getCellOrigin(EE, mE) {
-             const XE = EE * this.gridSize + this.gridSize / 2,
-               uE = mE * this.gridSize + this.gridSize / 2,
-               OE = new qE.j(`${EE}${mE}${this.seed}riverCell`);
-             return [XE + Math.floor(OE.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset), uE + Math.floor(OE.next() * this.cellCenterMaxOffset * 2 - this.cellCenterMaxOffset)]
+           getBlockFromPrefabAtPoint(kk, mk, Gk, Qk, hk) {
+             var ck, xk;
+             let Hk = this.getPrefabBlock(kk, mk, Gk, Qk);
+             if (0 === Hk) return Hk;
+             var Jk;
+             if (Hk === this.emptySpawnerBlockId && (Hk = null !== (Jk = Qk.spawnerBlockLocationToBlockId.get(kk, mk, Gk)) && void 0 !== Jk ? Jk : this.defaultSpawnerBlockId), Hk < 0) return Hk;
+             if (Hk = null !== (ck = null === (xk = Qk.blockIdMapping) || void 0 === xk ? void 0 : xk[Hk]) && void 0 !== ck ? ck : Hk, void 0 !== this.chestToLootChestBlockId.reverseGet(Hk)) {
+               var dk;
+               const ck = null !== (dk = Qk.chestLocationToQuality.get(kk, mk, Gk)) && void 0 !== dk ? dk : EG.DEFAULT_CHEST_QUALITY,
+                 xk = new wG(Hk, this.seed, kk, mk, Gk, ck, this.nativeLoot);
+               hk.set(kk, mk, Gk, xk)
+             }
+             return Hk
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10226-L10235` → after: `L10278-L10290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10278-L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10278-L10290) · [Before (L10226-L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10226-L10235)

```diff
-           fillInLakeInfo(EE) {
-             const mE = EE.lakeInfo,
-               XE = EE.incomingFlux + EE.selfFlux;
-             if (XE < this.lakeSettings.noLakeFluxCutoff) return;
-             mE.hasLake = !0;
-             const uE = XE / this.lakeSettings.maxRadiusAtFlux,
-               OE = this.lakeSettings.minRadius + Math.ceil(uE * (this.lakeSettings.maxRadius - this.lakeSettings.minRadius));
-             mE.lakeRadius = OE, mE.lakeWaterHeight = Math.floor(EE.originNoWaterHeight - 7);
-             const pE = 4 + .35 * OE;
-             mE.lakeBedHeight = Math.floor(mE.lakeWaterHeight - pE)
+           getPrefabBlock(kk, mk, Gk, Qk) {
+             const hk = Qk.prefab,
+               ck = mk - Qk.anchorY;
+             if (ck < 0 || ck >= hk.dimensionY) return 0;
+             const xk = function(kk, mk, Gk) {
+                 if (kk.shouldSwapXZ) return OG(kk, Gk);
+                 return YG(kk, mk)
+               }(Qk, kk, Gk),
+               Hk = function(kk, mk, Gk) {
+                 if (kk.shouldSwapXZ) return YG(kk, mk);
+                 return OG(kk, Gk)
+               }(Qk, kk, Gk);
+             return xk < 0 || xk >= hk.dimensionX || Hk < 0 || Hk >= hk.dimensionZ ? 0 : Qk.decodedPrefabSchematic.get(xk, ck, Hk)
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10237-L10238` → after: `L10292-L10328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10292-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10292-L10328) · [Before (L10237-L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10237-L10238)

```diff
-           getRainfall(EE, mE) {
-             return 100
+           getDecodedPrefabSchematic(kk) {
+             const mk = EG.DECODED_PREFAB_SCHEMATIC_CACHE.get(kk.schematic);
+             if (void 0 !== mk) return mk;
+             const {
+               dimensionX: Gk,
+               dimensionY: Qk,
+               dimensionZ: hk
+             } = kk, ck = yk()(new Int32Array(Gk * Qk * hk), [Gk, Qk, hk]), xk = new ik.b;
+             for (const Hk of kk.chestLocations) xk.set(Hk.localX, Hk.localY, Hk.localZ, !0);
+             const dk = new ik.b;
+             for (const Hk of kk.spawnerBlockLocations) dk.set(Hk.localX, Hk.localY, Hk.localZ, !0);
+             for (let Zk = 0; Zk < Gk; Zk += Jk.x)
+               for (let mk = 0; mk < Qk; mk += Jk.x)
+                 for (let jk = 0; jk < hk; jk += Jk.x) {
+                   const Mk = yk()(new Uint16Array(Jk.x * Jk.x * Jk.x), [Jk.x, Jk.x, Jk.x]),
+                     nk = kk.schematic.getRLEChunk((0, Jk.N)(Zk), (0, Jk.N)(mk), (0, Jk.N)(jk));
+ ... (21 more added lines; see GitHub link above)
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10242-L10247` → after: `L10332-L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10332-L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10332-L10334) · [Before (L10242-L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10242-L10247)

```diff
-         function Km(EE) {
-           let {
-             distFromWater: mE,
-             waterRadius: XE
-           } = EE;
-           return mE - XE
+         function YG(kk, mk) {
+           let Gk = mk - kk.anchorX;
+           return null !== kk.xRotationOffset && (Gk = kk.xRotationOffset - Gk), Gk
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10250` → after: `L10337-L10360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10337-L10360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10337-L10360) · [Before (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10250)

```diff
-         function gm(EE) {
+         function OG(kk, mk) {
+           let Gk = mk - kk.anchorZ;
+           return null !== kk.zRotationOffset && (Gk = kk.zRotationOffset - Gk), Gk
+         }
+ 
+         function KG(kk, mk, Gk, Qk, hk) {
+           let ck = null,
+             xk = null,
+             Hk = hk;
+           switch (Qk) {
+             case 0:
+               break;
+             case 90:
+               ck = kk.dimensionX - 1, Hk = !Hk;
+               break;
+             case 180:
+ ... (8 more added lines; see GitHub link above)
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10252-L10257` → after: `L10362-L10369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10362-L10369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10362-L10369) · [Before (L10252-L10257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10252-L10257)

```diff
-             distFromWater: 1e4,
-             waterRadius: 0,
-             waterHeight: 0,
-             waterbedHeight: 0,
-             isLake: !1,
-             needOutsideWaterDist: EE
+             centreX: mk,
+             centreZ: Gk,
+             anchorX: mk - (kk.dimensionX >> 1),
+             anchorZ: Gk - (kk.dimensionZ >> 1),
+             prefab: kk,
+             xRotationOffset: ck,
+             zRotationOffset: xk,
+             shouldSwapXZ: Hk
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10260-L10295` → after: `L10372-L10412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10372-L10412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10372-L10412) · [Before (L10260-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10260-L10295)

```diff
-         const Wm = [{
-           blockName: "Moonstone Ore",
-           radius: 2,
-           iX: 40,
-           mX: -85,
-           XX: -85,
-           sX: .5
-         }, {
-           blockName: "Diamond Ore",
-           radius: 2,
-           iX: 13,
-           mX: -100,
-           XX: -85,
-           sX: .28
-         }, {
-           blockName: "Gold Ore",
- ... (20 more removed lines; see GitHub link above)
+ 
+         function bG(kk, mk) {
+           const {
+             prefab: Gk
+           } = kk, Qk = Gk.dimensionX - 1, hk = Gk.dimensionZ - 1, ck = tG(kk, 0, 0), xk = tG(kk, Qk, hk), Hk = BG(kk, 0, 0), Jk = BG(kk, Qk, hk);
+           return {
+             minX: Math.min(ck, xk),
+             maxX: Math.max(ck, xk),
+             PG: mk,
+             LG: mk + Gk.dimensionY - 1,
+             minZ: Math.min(Hk, Jk),
+             maxZ: Math.max(Hk, Jk)
+           }
+         }
+ 
+         function tG(kk, mk, Gk) {
+ ... (25 more added lines; see GitHub link above)
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10297-L10307` → after: `L10414-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10414-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10414-L10643) · [Before (L10297-L10307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10297-L10307)

```diff
-           constructor(EE, mE, XE, uE) {
-             this.seed = mE, this.hI = XE, this.QX = void 0, this.QX = uE.map((uE => {
-               const pE = new OE.b("ore", uE.iX, !1, !0, `${mE}${uE.blockName}`, 20, XE, null, !0);
-               return pE.assertReachableFromChunkCentre(XE, uE.radius), {
-                 TD: (0, DE.G)(uE.blockName, EE),
-                 radius: uE.radius,
-                 iX: uE.iX,
-                 mX: uE.mX,
-                 XX: uE.XX,
-                 sX: uE.sX,
-                 pointGenerator: pE
+           static initCanopyGenerationSchemaByShape(kk, mk, Gk, Qk) {
+             return this.initCanopyGenerationSchemaByFunction(Gk, ((Gk, hk) => {
+               const ck = Qk === VG.CIRCLE ? Math.sqrt(Gk * Gk + hk * hk) : Math.max(Math.abs(Gk - hk), Math.abs(Gk + hk));
+               return ck < kk ? zG.ALWAYS : ck < mk ? zG.SOMETIMES : zG.NEVER
+             }))
+           }
+           static initCanopyGenerationSchemaByFunction(kk, mk) {
+             const Gk = new Qk.i(2 * kk + 1, [-kk, -kk]);
+             for (let Qk = -kk; Qk <= kk; Qk++)
+               for (let hk = -kk; hk <= kk; hk++) {
+                 const kk = mk(Qk, hk);
+                 Gk.set(Qk, hk, kk)
+               }
+             return Gk
+           }
+           constructor(kk, mk, Gk, Qk, ck) {
+ ... (214 more added lines; see GitHub link above)
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309` → after: `L10645-L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10645-L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10645-L10657) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10309)

```diff
-             }))
+             };
+             for (const hk in this.canopyInfos) {
+               const kk = this.canopyInfos[hk];
+               if (kk.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${kk.radius} for canopy type "${hk}" is larger than tree radius ${this.maxTreeRadius}`)
+             }
+             let Hk = 1e5,
+               dk = 0;
+             for (const hk of kk.biomeSelector.AG) hk.biome.treeMinDist && (Hk = Math.min(Hk, hk.biome.treeMinDist), dk = Math.max(dk, hk.biome.treeMinDist));
+             this.treePointGen = new hk.c("tree", 6, !0, !1, Qk, 300, Gk, {
+               func: kk => mk.getBiome(kk[0], kk[1]).biome.treeMinDist || dk,
+               min: Hk,
+               max: dk
+             }, !1, 2)
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10311-L10330` → after: `L10659-L10684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10659-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10659-L10684) · [Before (L10311-L10330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10311-L10330)

```diff
-           getOreBlocksForChunk(EE, mE) {
-             const XE = [],
-               OE = new qE.j(`${EE}${mE}${this.seed}oreExists`);
-             for (const pE of this.QX) {
-               const lE = pE.pointGenerator.getPointsAroundPoint(EE + this.hI / 2, mE + this.hI / 2),
-                 UE = EE + this.hI + pE.radius,
-                 DE = EE - pE.radius - 1,
-                 CE = mE + this.hI + pE.radius,
-                 IE = mE - pE.radius - 1;
-               for (const cE of lE) {
-                 if (cE[0] >= UE || cE[0] <= DE || cE[1] >= CE || cE[1] <= IE) continue;
-                 const lE = new qE.j(`${cE[0]}${cE[1]}${this.seed}ore`),
-                   LE = Math.floor(lE.next() * (pE.XX + 1 - pE.mX)) + pE.mX,
-                   ME = Math.max(EE, cE[0] - pE.radius),
-                   eE = Math.min(EE + this.hI - 1, cE[0] + pE.radius),
-                   AE = Math.max(mE, cE[1] - pE.radius),
- ... (4 more removed lines; see GitHub link above)
+           getTreesForChunk(kk, mk, Gk, Qk, hk, Hk, Zk) {
+             const jk = [];
+             for (let Mk = kk - this.maxTreeRadius; Mk < kk + this.Nj + this.maxTreeRadius; Mk++)
+               for (let kk = mk - this.maxTreeRadius; kk < mk + this.Nj + this.maxTreeRadius; kk++) {
+                 if (!this.treePointGen.isPoint(Mk, kk)) continue;
+                 const mk = Qk.biome(Mk, kk);
+                 if (null !== mk.treeMinDist) {
+                   if (mk.getTotalTreeChance() <= 0 && console.error("Biome", mk, "has 0 total tree chance"), Gk.getOrGenerate(Mk, kk, ck.g.WaterHeight) !== xk.q) continue;
+                   const Qk = Gk.getOrGenerate(Mk, kk, ck.g.GroundHeight);
+                   if (lk.isInCave(Mk, Qk, kk, hk)) continue;
+                   if (EG.isWithinPrefabClearing(Mk, kk, Hk)) continue;
+                   if (rk.e.isNearFixedPointPrefab(Mk, kk, Zk)) continue;
+                   const nk = new dk.f(`${Mk}${kk}${this.seed}treeHeight`),
+                     ek = AG.getTreeTypeFromBiome(mk, nk);
+                   let {
+                     height: Xk,
+ ... (10 more added lines; see GitHub link above)
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10336-L10346` → after: `L10708-L10720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10708-L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10708-L10720) · [Before (L10336-L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10336-L10346)

```diff
-           addOresToChunk(EE, mE, XE, uE, OE, lE, UE) {
-             const DE = XE + this.hI,
-               qE = UE.length;
-             for (let CE = 0; CE < qE; CE += 4) {
-               const qE = UE[CE + 1];
-               if (qE < XE || qE >= DE) continue;
-               const IE = UE[CE],
-                 cE = UE[CE + 2];
-               if (qE < lE.get(IE, cE, pE.g.GroundHeight) - OE) {
-                 const OE = UE[CE + 3];
-                 EE.set(IE - mE, qE - XE, cE - uE, OE)
+           static getTreeTypeFromBiome(kk, mk) {
+             const Gk = Math.floor(mk.next() * kk.getTotalTreeChance());
+             let Qk = 0,
+               hk = 0;
+             for (; Qk <= Gk;) Qk += kk.treeChances[hk].chance, hk++;
+             return kk.treeChances[hk - 1].treeType
+           }
+           addTreesToChunk(kk, mk, Gk, Qk, hk) {
+             for (const ck of hk) {
+               const hk = new dk.f(`${ck.treeX}|${ck.treeZ}|${ck.trunkBase}|tree`);
+               if (ck.treeType === Jk.s.Dead || ck.treeType === Jk.s.FallenLog) {
+                 this.addDeadTreeToChunk(kk, mk, Gk, Qk, ck, hk);
+                 continue
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10350-L10436` → after: `L10726-L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10726-L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10726-L10740) · [Before (L10350-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10350-L10436)

```diff
-         }
-         var Nm = XE(65337);
-         const Fm = [0, -1, 0],
-           wm = [0, 1, 0],
-           Gm = [-1, 0, 0],
-           nm = [1, 0, 0],
-           Vm = [0, 0, -1],
-           Ym = [0, 0, 1];
- 
-         function km(EE, mE) {
-           const {
-             LX: XE,
-             oX: uE,
-             shallowClusterY: OE,
-             deepClusterY: pE
-           } = EE;
- ... (71 more removed lines; see GitHub link above)
+           addDeadTreeToChunk(kk, mk, Gk, Qk, hk, ck) {
+             const xk = this.deadWoodIds[Math.floor(ck.next() * this.deadWoodIds.length)],
+               {
+                 treeX: Hk,
+                 treeZ: dk,
+                 trunkBase: Zk,
+                 height: jk
+               } = hk,
+               Mk = (hk, ck, Hk) => {
+                 hk >= mk && hk < mk + this.Nj && ck >= Gk && ck < Gk + this.Nj && Hk >= Qk && Hk < Qk + this.Nj && kk.set(hk - mk, ck - Gk, Hk - Qk, xk)
+               };
+             if (hk.treeType === Jk.s.FallenLog) {
+               if (jk <= 1) return void Mk(Hk, Zk, dk);
+               for (let kk = -1; kk < jk - 1; kk++) Mk(0 === hk.vineDir ? Hk + kk : Hk, Zk, 0 === hk.vineDir ? dk : dk + kk);
+               return
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10438-L10445` → after: `L10742-L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10742-L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10742-L10752) · [Before (L10438-L10445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10438-L10445)

```diff
-           }(EE, mE)))
-         }
-         class dm {
-           constructor(EE) {
-             this.caveHeightmapVals = EE
-           }
-           generate(EE, mE) {
-             return GE(EE, mE, this.caveHeightmapVals, !1)
+             for (let Jk = Zk; Jk < Zk + jk; Jk++) Mk(Hk, Jk, dk);
+             const nk = jk <= 3 ? 1 : 1 + Math.floor(3 * ck.next()),
+               ek = Zk + (jk >> 1);
+             for (let Jk = 0; Jk < nk; Jk++) {
+               const kk = ek + Math.floor(ck.next() * (Zk + jk - ek)),
+                 mk = Math.floor(4 * ck.next()),
+                 Gk = 0 === mk ? 1 : 1 === mk ? -1 : 0,
+                 Qk = 2 === mk ? 1 : 3 === mk ? -1 : 0;
+               Mk(Hk + Gk, kk, dk + Qk), ck.next() < .5 && Mk(Hk + 2 * Gk, kk + (ck.next() < .6 ? 1 : 0), dk + 2 * Qk)
+             }
+             ck.next() < .35 && Mk(Hk, Zk + jk, dk)
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10447-L10450` → after: `L10754-L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10754-L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10754-L10774) · [Before (L10447-L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10447-L10450)

```diff
-         }
-         class am {
-           constructor(EE, mE, XE, uE) {
-             this.caveHeightmapVals = EE, this.heightmapVals = mE, this.surfaceMargin = XE, this.minCaveHeight = uE
+           addTreeCanopyToChunk(kk, mk, Gk, Qk, hk, ck) {
+             const xk = hk.treeX,
+               Hk = hk.treeZ,
+               Jk = hk.trunkBase,
+               dk = Jk + hk.height - 1,
+               Zk = this.treeInfos[hk.treeType],
+               jk = this.canopyInfos[Zk.canopyType],
+               Mk = Jk + hk.height + jk.canopyBottomOffset,
+               nk = Jk + hk.height + jk.canopyTopOffset,
+               ek = Math.max(Mk, Gk),
+               Xk = Math.min(nk, Gk + this.Nj - 1);
+             if (Xk < ek) return Mk;
+             const Uk = Math.max(xk - jk.radius, mk),
+               gk = Math.min(xk + jk.radius, mk + this.Nj - 1);
+             if (Uk > gk) return Mk;
+             const lk = Math.max(Hk - jk.radius, Qk),
+ ... (5 more added lines; see GitHub link above)
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10452-L10465` → after: `L10776-L10787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10776-L10787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10776-L10787) · [Before (L10452-L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10452-L10465)

```diff
-           generate(EE, mE) {
-             const XE = GE(EE, mE, this.caveHeightmapVals, !0);
-             if (0 === XE.length) return XE;
-             const uE = this.heightmapVals.getOrGenerate(EE, mE, pE.g.GroundHeight) - this.surfaceMargin,
-               {
-                 minCaveHeight: OE
-               } = this,
-               lE = [];
-             for (const pE of XE) {
-               const EE = Math.min(pE.ceilingY, uE);
-               EE - pE.floorY + 1 < OE || lE.push(EE === pE.ceilingY ? pE : {
-                 floorY: pE.floorY,
-                 ceilingY: EE
-               })
+           addStandardCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
+             for (let lk = xk; lk <= Hk; lk++) {
+               const xk = lk - hk;
+               for (let hk = nk; hk <= ek; hk++) {
+                 let Hk;
+                 Hk = hk === Xk ? WG.TOP : hk === Xk - 1 ? WG.MIDDLE : WG.BOTTOM;
+                 const nk = Uk[Hk];
+                 for (let ek = Jk; ek <= dk; ek++) {
+                   const Hk = ek - ck;
+                   this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, lk, hk, ek, Zk, jk, Mk, xk, Hk, nk, gk)
+                 }
+               }
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10474-L10478` → after: `L10790-L10808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10790-L10808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10790-L10808) · [Before (L10474-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10474-L10478)

```diff
-           getAllCaves(EE, mE) {
-             return this.allCavesCache.getOrGenerate(EE, mE)
-           }
-           getGroundHeight(EE, mE) {
-             return this.heightmapVals.getOrGenerate(EE, mE, pE.g.GroundHeight)
+           addFrilledCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
+             const lk = gk.next() < .7;
+             for (let pk = xk; pk <= Hk; pk++) {
+               const xk = pk - hk;
+               for (let hk = nk; hk <= ek; hk++) {
+                 const Hk = Xk - hk;
+                 let nk;
+                 if (0 === Hk) nk = WG.TOP;
+                 else if (2 === Hk) {
+                   if (!lk) continue;
+                   nk = WG.LOWER_MIDDLE
+                 } else nk = 4 === Hk ? WG.BOTTOM : WG.UPPER_MIDDLE;
+                 const ek = Uk[nk];
+                 for (let Xk = Jk; Xk <= dk; Xk++) {
+                   const Hk = Xk - ck;
+                   this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, pk, hk, Xk, Zk, jk, Mk, xk, Hk, ek, gk)
+ ... (3 more added lines; see GitHub link above)
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10480-L10481` → after: `L10810-L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10810-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10810-L10822) · [Before (L10480-L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10480-L10481)

```diff
-           getDecoratableCaves(EE, mE) {
-             return this.decoratableCavesCache.getOrGenerate(EE, mE)
+           addTallOrDroopyCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
+             for (let lk = xk; lk <= Hk; lk++) {
+               const xk = lk - hk;
+               for (let hk = nk; hk <= ek; hk++) {
+                 let Hk;
+                 Hk = hk === Xk ? WG.TOP : hk === Xk - 1 ? WG.UPPER_MIDDLE : hk === Xk - 2 ? WG.LOWER_MIDDLE : WG.BOTTOM;
+                 const nk = Uk[Hk];
+                 for (let ek = Jk; ek <= dk; ek++) {
+                   const Hk = ek - ck;
+                   this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, lk, hk, ek, Zk, jk, Mk, xk, Hk, nk, gk)
+                 }
+               }
+             }
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10483-L10497` → after: `L10824-L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10824-L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10824-L10836) · [Before (L10483-L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10483-L10497)

```diff
-         }
- 
-         function EX(EE, mE, XE, uE) {
-           if (mE > uE.getGroundHeight(EE, XE)) return !1;
-           const OE = uE.getAllCaves(EE, XE);
-           for (const pE of OE)
-             if (mE >= pE.floorY && mE <= pE.ceilingY) return !1;
-           return !0
-         }
- 
-         function mX(EE, mE, XE, uE, OE, pE) {
-           let lE = null;
-           const UE = [];
-           for (const DE of uE) {
-             EX(EE + DE.offset[0], mE + DE.offset[1], XE + DE.offset[2], pE) && (DE.offset === Fm ? lE = DE : UE.push(DE))
+           addFlatCanopyToChunk(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk) {
+             for (let lk = xk; lk <= Hk; lk++) {
+               const xk = lk - hk;
+               for (let hk = nk; hk <= ek; hk++) {
+                 let Hk;
+                 hk === Xk ? Hk = WG.TOP : hk === Xk - 1 && (Hk = WG.UPPER_MIDDLE);
+                 const nk = Uk[Hk];
+                 for (let ek = Jk; ek <= dk; ek++) {
+                   const Hk = ek - ck;
+                   this.applyCanopyGenerationSchema(kk, mk, Gk, Qk, lk, hk, ek, Zk, jk, Mk, xk, Hk, nk, gk)
+                 }
+               }
+             }
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10499-L10512` → after: `L10838-L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10838-L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10838-L10847) · [Before (L10499-L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10499-L10512)

```diff
-           return null !== lE ? lE : 0 === UE.length ? null : UE[Math.floor(OE * UE.length)]
-         }
-         class XX {
-           constructor(EE, mE, XE) {
-             let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-             this.hI = mE, this.seed = XE, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
-             const pE = Zm(EE, uE);
-             let lE = 0,
-               UE = 0;
-             for (const OE of pE) {
-               var DE;
-               if (!Number.isInteger(OE.clusterBoxSize) || OE.clusterBoxSize < 2 || OE.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${OE.seedPrefix}" has invalid clusterBoxSize (${OE.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
-               const EE = OE.clusterBoxSize >> 1;
-               EE > lE && (lE = EE), UE += Math.max(OE.LX, null !== (DE = OE.oX) && void 0 !== DE ? DE : OE.LX)
+           applyCanopyGenerationSchema(kk, mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk) {
+             if (ck <= Hk && 0 === Zk && 0 === jk) return;
+             let ek;
+             const Xk = Mk.get(Zk, jk);
+             if (Xk === zG.ALWAYS) ek = Jk;
+             else {
+               if (Xk === zG.NEVER) return;
+               if (Xk !== zG.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${Xk}`);
+               if (!(nk.next() < .8)) return;
+               ek = Jk
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10514-L10515` → after: `L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10849) · [Before (L10514-L10515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10514-L10515)

```diff
-             if (UE > 1) throw new Error(`Cave decoration cluster chances sum to ${UE} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
-             this.pointsGen = new OE.b("caveDeco", 10, !1, !0, XE, 4, mE, null, !0), this.pointsGen.assertReachableFromChunkCentre(mE, lE), this.configs = pE, this.maxHalfBox = lE
+             null !== dk && nk.next() < 1 / 15 && (ek = dk), kk.set(hk - mk, ck - Gk, xk - Qk, ek)
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10517-L10530` → after: `L10851-L10876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10851-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10851-L10876) · [Before (L10517-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10517-L10530)

```diff
-           getDecorationsForChunkColumn(EE, mE, XE, uE) {
-             const OE = [],
-               pE = this.hI,
-               lE = EE + pE,
-               UE = mE + pE,
-               DE = new tm(XE, uE, 4, 3),
-               qE = EE + (pE >> 1),
-               CE = mE + (pE >> 1),
-               IE = this.pointsGen.getPointsAroundPoint(qE, CE),
-               cE = this.maxHalfBox;
-             for (const LE of IE) {
-               const XE = LE[0],
-                 uE = LE[1];
-               XE + cE <= EE || XE - cE >= lE || uE + cE <= mE || uE - cE >= UE || this.collectClusterPlacements(XE, uE, EE, lE, mE, UE, DE, OE)
+           addTreeTrunkToChunk(kk, mk, Gk, Qk, hk, ck) {
+             const xk = mk + this.Nj,
+               Hk = Gk + this.Nj,
+               Jk = Qk + this.Nj,
+               dk = hk.treeX,
+               Zk = hk.trunkBase,
+               jk = hk.treeZ,
+               Mk = this.treeInfos[hk.treeType],
+               nk = mk <= dk && dk < xk && Qk <= jk && jk < Jk,
+               ek = Gk <= Zk && Zk < Hk,
+               Xk = Math.max(Zk + 1, Gk),
+               Uk = Math.min(Zk + hk.height, Hk) - 1;
+             if (ck = Math.min(ck, Hk), nk) {
+               ek && kk.set(dk - mk, Zk - Gk, jk - Qk, Mk.trunkBaseId);
+               for (let hk = Xk; hk <= Uk; hk++) kk.set(dk - mk, hk - Gk, jk - Qk, Mk.trunkBlockId)
+             }
+ ... (10 more added lines; see GitHub link above)
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10534-L10536` → after: `L10879-L10886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10879-L10886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10879-L10886) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10534-L10536)

```diff
-           static addCaveDecorationsToChunk(EE, mE, XE, uE, OE, pE) {
-             const lE = XE + OE;
-             for (const UE of pE) UE.y >= XE && UE.y < lE && EE.set(UE.x - mE, UE.y - XE, UE.z - uE, UE.TD)
+           getAllBlocksForTree(kk) {
+             const mk = this.Nj >> 1,
+               Gk = kk.treeX - mk,
+               Qk = kk.trunkBase,
+               hk = kk.treeZ - mk,
+               ck = [],
+               xk = new yG(ck, Gk, Qk, hk);
+             return this.addTreesToChunk(xk, Gk, Qk, hk, [kk]), ck
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10538-L10556` → after: `L10888-L10891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10888-L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10888-L10891) · [Before (L10538-L10556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10538-L10556)

```diff
-           collectClusterPlacements(EE, mE, XE, uE, OE, pE, lE, UE) {
-             const DE = lE.getDecoratableCaves(EE, mE);
-             if (0 === DE.length) return;
-             const CE = new qE.j(`${this.seed}|${EE}|${mE}|cluster`),
-               IE = CE.next(),
-               cE = CE.next(),
-               LE = CE.next(),
-               ME = DE[Math.floor(IE * DE.length)],
-               eE = ME.floorY + Math.floor(cE * (ME.ceilingY - ME.floorY + 1));
-             let AE = 0,
-               PE = null;
-             for (const qE of this.configs)
-               if (AE += km(qE, eE), LE < AE) {
-                 PE = qE;
-                 break
-               } if (null === PE) return;
- ... (3 more removed lines; see GitHub link above)
+         }
+         class yG {
+           constructor(kk, mk, Gk, Qk) {
+             this.treeBlocks = kk, this.startX = mk, this.startY = Gk, this.startZ = Qk
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10558-L10583` → after: `L10893-L10899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10893-L10899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10893-L10899) · [Before (L10558-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10558-L10583)

```diff
-           scatterClusterCells(EE, mE, XE, uE, OE, pE, lE) {
-             const {
-               clusterBoxSize: UE,
-               MX: DE,
-               anchorOptions: qE
-             } = uE, CE = UE >> 1, IE = EE - CE, cE = mE - CE, LE = XE - CE;
-             for (let ME = 0; ME < CE; ME++)
-               for (let EE = 0; EE < CE; EE++)
-                 for (let mE = 0; mE < CE; mE++) {
-                   const XE = pE.next(),
-                     uE = pE.next(),
-                     UE = pE.next();
-                   if (XE >= DE) continue;
-                   const CE = Math.floor(8 * uE),
-                     eE = IE + 2 * ME + (1 & CE),
-                     AE = cE + 2 * EE + (CE >> 1 & 1),
- ... (10 more removed lines; see GitHub link above)
+           set(kk, mk, Gk, Qk) {
+             this.treeBlocks.push({
+               x: kk + this.startX,
+               y: mk + this.startY,
+               z: Gk + this.startZ,
+               id: Qk
+             })
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10595` → after: `L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10904) · [Before (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10595)

```diff
-             this.prefabGenerator = uE, this.seed = void 0, this.hI = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.spanWaterId = void … [truncated]
+             this.prefabGenerator = Qk, this.seed = void 0, this.Nj = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.nativeFill = null, this.bedrockId = void 0, … [truncated]
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10598` → after: `L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10907) · [Before (L10598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10598)

```diff
-             if (XE + this.hI <= lE.t.bedrockLevel) return {
+             if (Gk + this.Nj <= xk.u.bedrockLevel) return {
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10601` → after: `L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10910) · [Before (L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10601)

```diff
-             const PE = new jE.c,
+             const gk = new ik.b,
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10604-L10651` → after: `L10913-L10915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10913-L10915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10913-L10915) · [Before (L10604-L10651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10604-L10651)

```diff
-               yE = AE.hasWater;
-             if (TE >= XE && JE < XE + this.hI)
-               for (let uE = mE; uE < mE + this.hI; uE++)
-                 for (let DE = OE; DE < OE + this.hI; DE++) {
-                   const qE = LE.biomeIds.get(uE, DE),
-                     CE = this.biomeSelector.getBiomeFromId(qE),
-                     IE = UE.get(uE, DE, pE.g.GroundHeight);
-                   if (IE >= XE && IE < XE + this.hI) {
-                     const qE = UE.get(uE, DE, pE.g.IsLake) === lE.k ? CE.getDryBedBlock(uE, IE, DE) : CE.getTopsoilBlock(uE, IE, DE);
-                     EE.set(uE - mE, IE - XE, DE - OE, qE)
-                   }
-                 }
-             if (TE + 1 >= XE && JE - 4 < XE + this.hI)
-               for (let uE = mE; uE < mE + this.hI; uE++)
-                 for (let lE = OE; lE < OE + this.hI; lE++) {
-                   const DE = LE.biomeIds.get(uE, lE),
- ... (32 more removed lines; see GitHub link above)
+               qk = Uk.hasWater,
+               Ck = this.nativeFill;
+             null !== Ck && Ck.base(kk, mk, Gk, hk, Hk, nk, jk, Mk, Xk, Uk) || this.fillBaseJs(kk, mk, Gk, hk, Hk, jk, Mk, nk, Xk, Uk);
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10654-L10656` → after: `L10918-L10920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10918-L10920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10918-L10920) · [Before (L10654-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10654-L10656)

```diff
-                 lE = Math.min(mE + this.hI - 1, pE.maxX),
-                 UE = Math.min(XE + this.hI - 1, pE.XX),
-                 DE = Math.min(OE + this.hI - 1, pE.maxZ);
+                 xk = Math.min(mk + this.Nj - 1, ck.maxX),
+                 Hk = Math.min(Gk + this.Nj - 1, ck.LG),
+                 Jk = Math.min(hk + this.Nj - 1, ck.maxZ);
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10658` → after: `L10922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10922) · [Before (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10658)

```diff
-                 for (let lE = Math.max(XE, pE.mX); lE <= UE; lE++)
+                 for (let xk = Math.max(Gk, ck.PG); xk <= Hk; xk++)
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10671-L10672` → after: `L10935-L10936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10935-L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10935-L10936) · [Before (L10671-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10671-L10672)

```diff
-               for (let XE = Math.max(pE, 0); XE < Math.min(lE, this.hI); XE++) EE.set(mE, XE, OE, this.spanWaterId);
-               if (lE >= 0 && lE < this.hI) {
+               for (let Gk = Math.max(ck, 0); Gk < Math.min(xk, this.Nj); Gk++) kk.set(mk, Gk, hk, this.spanWaterId);
+               if (xk >= 0 && xk < this.Nj) {
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10678-L10680` → after: `L10942-L10944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10942-L10944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10942-L10944) · [Before (L10678-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10678-L10680)

```diff
-             if (this.addSurfaceBlocks(EE, XE, AE.lilyPads), yE && TE >= XE && JE < XE + this.hI)
-               for (let oE = mE; oE < mE + this.hI; oE++)
-                 for (let DE = OE; DE < OE + this.hI; DE++) {
+             if (this.addSurfaceBlocks(kk, Gk, Uk.lilyPads), qk && pk >= Gk && lk < Gk + this.Nj)
+               for (let ik = mk; ik < mk + this.Nj; ik++)
+                 for (let Jk = hk; Jk < hk + this.Nj; Jk++) {
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10683` → after: `L10947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10947) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10683)

```diff
-                   if (CE !== lE.q && IE >= XE && IE < XE + this.hI)
+                   if (Zk !== xk.q && jk >= Gk && jk < Gk + this.Nj)
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10687` → after: `L10951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10951) · [Before (L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10687)

```diff
-                       if ((0, uE.K)(pE, oE, DE) < 100) hE === pE[0] && zE === pE[1] || (hE = pE[0], zE = pE[1], QE = new qE.j(`${this.seed}${hE}${zE}`).next() < .3 ? this.chalkId : this.clayId), EE.set(oE - mE, IE - XE, DE - OE, QE), IE - 1 >= XE && EE.set(oE - mE, IE - 1 - XE, D … [truncated]
+                       if ((0, Qk.L)(ck, ik, Jk) < 100) Pk === ck[0] && Lk === ck[1] || (Pk = ck[0], Lk = ck[1], Ik = new dk.f(`${this.seed}${Pk}${Lk}`).next() < .3 ? this.chalkId : this.clayId), kk.set(ik - mk, jk - Gk, Jk - hk, Ik), jk - 1 >= Gk && kk.set(ik - mk, jk - 1 - Gk, J … [truncated]
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10696-L10699` → after: `L10960-L10963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10960-L10963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10960-L10963) · [Before (L10696-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10696-L10699)

```diff
-               for (let pE = mE; pE < mE + this.hI; pE++)
-                 for (let lE = XE; lE < XE + this.hI; lE++)
-                   for (let UE = OE; UE < OE + this.hI; UE++) {
-                     const DE = FE.c.getBlockFromFixedPointPrefab(pE, lE, UE, uE);
+               for (let ck = mk; ck < mk + this.Nj; ck++)
+                 for (let xk = Gk; xk < Gk + this.Nj; xk++)
+                   for (let Hk = hk; Hk < hk + this.Nj; Hk++) {
+                     const Jk = rk.e.getBlockFromFixedPointPrefab(ck, xk, Hk, Qk);
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10713-L10714` → after: `L10977-L11025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10977-L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10977-L11025) · [Before (L10713-L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10713-L10714)

```diff
-             return {
-               specialBlocks: SE
+             return {
+               specialBlocks: Tk
+             }
+           }
+           fillBaseJs(kk, mk, Gk, Qk, hk, Hk, Jk, dk, Zk, jk) {
+             const Mk = jk.minTerrainHeight,
+               nk = jk.maxTerrainHeight;
+             if (nk >= Gk && Mk < Gk + this.Nj)
+               for (let Xk = mk; Xk < mk + this.Nj; Xk++)
+                 for (let Hk = Qk; Hk < Qk + this.Nj; Hk++) {
+                   const Jk = dk.biomeIds.get(Xk, Hk),
+                     Zk = this.biomeSelector.getBiomeFromId(Jk),
+                     jk = hk.get(Xk, Hk, ck.g.GroundHeight);
+                   if (jk >= Gk && jk < Gk + this.Nj) {
+                     const Jk = hk.get(Xk, Hk, ck.g.IsLake) === xk.g ? Zk.getDryBedBlock(Xk, jk, Hk) : Zk.getTopsoilBlock(Xk, jk, Hk);
+                     kk.set(Xk - mk, jk - Gk, Hk - Qk, Jk)
+ ... (33 more added lines; see GitHub link above)
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10720-L10767` → after: `L11035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11035) · [Before (L10720-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10720-L10767)

```diff
-               OE >= 0 && OE < this.hI && EE.set(XE[uE], OE, XE[uE + 2], XE[uE + 3])
-             }
-           }
-         }
-         class pX {
-           constructor() {
-             this.blocks = [], this.startY = 0
-           }
-           set(EE, mE, XE, uE) {
-             return this.blocks.push(EE, this.startY + mE, XE, uE), uE
-           }
-         }
-         class lX {
-           constructor(EE, mE, XE, uE) {
-             this.hI = EE, this.biomeSelector = mE, this.seed = XE, this.random = new qE.j(""), this.lilyPadId = void 0, this.lilyPadId = uE["Lily Pad"].id
-           }
- ... (32 more removed lines; see GitHub link above)
+               hk >= 0 && hk < this.Nj && kk.set(Gk[Qk], hk, Gk[Qk + 2], Gk[Qk + 3])
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10823` → after: `L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11081) · [Before (L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10823)

```diff
-             this.biomeSelector = EE, this.chunkX = mE, this.chunkZ = XE, this.hI = uE, this.biomeIds = OE, this.stoneIds = pE, this.outer = lE, this.js = UE
+             this.biomeSelector = kk, this.chunkX = mk, this.chunkZ = Gk, this.Nj = Qk, this.biomeIds = hk, this.stoneIds = ck, this.outer = xk, this.js = Hk
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10826` → after: `L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11084) · [Before (L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10826)

```diff
-             return EE >= this.chunkX && EE < this.chunkX + this.hI && mE >= this.chunkZ && mE < this.chunkZ + this.hI
+             return kk >= this.chunkX && kk < this.chunkX + this.Nj && mk >= this.chunkZ && mk < this.chunkZ + this.Nj
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10852` → after: `L11110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11110) · [Before (L10852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10852)

```diff
-             if (OE.length > cE.d) return null;
+             if (hk.length > Mk.o) return null;
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10856-L10858` → after: `L11114-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11114-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11114-L11118) · [Before (L10856-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10856-L10858)

```diff
-               DE = new uE.e(XE.hI, [EE, mE], lE.biomeIds.slice()),
-               qE = new uE.e(XE.hI, [EE, mE], lE.stoneIds.slice()),
-               CE = null === lE.pX ? null : lE.pX.slice(),
+               Jk = new Qk.i(Gk.Nj, [kk, mk], xk.biomeIds.slice()),
+               dk = new Qk.i(Gk.Nj, [kk, mk], xk.stoneIds.slice()),
+               Zk = null === xk.TG ? null : xk.TG.slice(),
+               jk = (this.native.hasSurface ? Mk.z : 0) | (null === this.native.placement ? 0 : Mk.w & this.native.placement.stages),
+               nk = null !== Zk && 0 !== jk ? this.native.surface(kk, mk, jk) : null,
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10866` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11126) · [Before (L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10866)

```diff
-               PE = uE.s.fromInner(UE, XE.hI, [EE, mE], pE.g.NumFields, AE),
+               pk = Qk.r.fromInner(Hk, Gk.Nj, [kk, mk], ck.g.NumFields, lk),
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10869` → after: `L11129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11129) · [Before (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10869)

```diff
-               mainBiomes: new LX(XE.biomeSelector, EE, mE, XE.hI, DE, qE, ME, eE),
+               mainBiomes: new GQ(Gk.biomeSelector, kk, mk, Gk.Nj, Jk, dk, Uk, gk),
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10877` → after: `L11137-L11138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11137-L11138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11137-L11138) · [Before (L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10877)

```diff
-               })
+               }),
+               native: nk
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10881-L10923` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11142) · [Before (L10881-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10881-L10923)

```diff
-         var eX = XE(65275);
- 
-         function AX(EE) {
-           return "number" === typeof EE ? EE : null
-         }
- 
-         function PX(EE) {
-           for (const mE in EE)
-             if (null === AX(EE[mE])) return null;
-           return EE
-         }
- 
-         function oX(EE) {
-           if (!(EE instanceof uE.i) || EE.getOctaves !== uE.i.prototype.getOctaves) return null;
-           const mE = [],
-             XE = [],
- ... (27 more removed lines; see GitHub link above)
+         const hQ = ["getTopsoilBlock", "getLowsoilBlockType", "getDryBedBlock", "getStrataBlock"];
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10926-L10956` → after: `L11145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11145) · [Before (L10926-L10956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10926-L10956)

```diff
-           if (EE.carveGround !== eX.i.prototype.carveGround) return null;
-           let mE = null;
-           if (EE.getHeightmapVal === eX.i.prototype.getHeightmapVal) {
-             const XE = oX(EE._heightmapSimplex);
-             mE = null === XE ? null : {
-               kind: "octaves",
-               octaves: XE
-             }
-           } else if (EE instanceof eX.fb && EE.getHeightmapVal === eX.fb.prototype.getHeightmapVal) {
-             const XE = AX(EE.ridgedNoiseAmplitude),
-               uE = oX(EE.ridgedNoiseOctave1),
-               OE = oX(EE.ridgedNoiseOctave2),
-               pE = oX(EE.nonRidgedNoise);
-             null !== XE && null !== uE && null !== OE && null !== pE && (mE = {
-               kind: "snowyMountains",
-               ridgedAmplitude: XE,
- ... (15 more removed lines; see GitHub link above)
+           return 65535 & kk
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10958-L11072` → after: `L11147-L11216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11147-L11216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11147-L11216) · [Before (L10958-L11072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10958-L11072)

```diff
- 
-         function yX(EE) {
-           const {
-             biomeSelector: mE,
-             noWaterHeightmapGenerator: XE,
-             waterBodyGenerator: uE
-           } = EE;
-           if (32 !== EE.hI || mE.constructor !== Nm.b || 32 !== mE.hI || XE.getNoWaterHeightmapVal !== UX.f.prototype.getNoWaterHeightmapVal || "string" !== typeof mE.seed) return null;
-           const OE = [],
-             pE = [],
-             lE = [],
-             UE = mE.yX;
-           for (let AE = 0; AE < UE.length; AE++) {
-             const {
-               biome: EE,
-               altBiome: XE,
- ... (99 more removed lines; see GitHub link above)
+ 
+         function xQ(kk) {
+           if (!(kk instanceof sk.g)) return null;
+           const mk = sk.g.prototype;
+           if (hQ.every((Gk => kk[Gk] === mk[Gk]))) return {
+             snowy: !1,
+             topsoil: cQ(kk.topsoilBlockType),
+             lowsoil: cQ(kk.lowsoilBlockType)
+           };
+           const Gk = sk.X.prototype;
+           if (kk.getTopsoilBlock !== Gk.getTopsoilBlock || kk.getLowsoilBlockType !== Gk.getLowsoilBlockType || kk.getDryBedBlock !== mk.getDryBedBlock || kk.getStrataBlock !== mk.getStrataBlock) return null;
+           const Qk = [];
+           for (const Zk of ["Snow", "Stone", "Grass Block", "Rocky Dirt", "Dirt"]) {
+             var hk;
+             const mk = null === (hk = kk.blockMetadata) || void 0 === hk ? void 0 : hk[Zk];
+             if (void 0 === mk || null === mk) return null;
+ ... (54 more added lines; see GitHub link above)
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11078-L11079` → after: `L11229-L11230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11229-L11230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11229-L11230) · [Before (L11078-L11079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11078-L11079)

```diff
-             var ME, eE, AE, PE, JE, TE, yE;
-             if (this.hI = EE, this.hashChunkContents = CE, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             var ek, Xk, Uk, gk, pk, qk, Ck, Rk, Pk;
+             if (this.Nj = kk, this.hashChunkContents = Zk, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11083-L11084` → after: `L11234-L11235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11234-L11235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11234-L11235) · [Before (L11083-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11083-L11084)

```diff
-             this.chunkColumnInfos = bX.partition(), this.caveGenerator = new oE(OE, EE, mE, null !== (ME = null === DE || void 0 === DE ? void 0 : DE.pX.UX) && void 0 !== ME ? ME : "Lava");
-             const bE = new xm(mE, OE, EE, null !== (eE = null === DE || void 0 === DE ? void 0 : DE.QX) && void 0 !== eE ? eE : [...Wm, ...null !== (AE = null === qE || void 0 === qE ? void 0 : qE.gX) && void 0 !== AE ? AE : []]),
+             this.chunkColumnInfos = jQ.partition(), this.caveGenerator = new lk(hk, kk, mk, null !== (ek = null === Jk || void 0 === Jk ? void 0 : Jk.TG.SG) && void 0 !== ek ? ek : "Lava");
+             const Lk = new Om(mk, hk, kk, null !== (Xk = null === Jk || void 0 === Jk ? void 0 : Jk.kQ) && void 0 !== Xk ? Xk : [...Ym, ...null !== (Uk = null === dk || void 0 === dk ? void 0 : dk.dQ) && void 0 !== Uk ? Uk : []]),
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11086` → after: `L11237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11237) · [Before (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11086)

```diff
-                 hI: EE,
+                 Nj: kk,
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11094-L11097` → after: `L11245-L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11245-L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11245-L11248) · [Before (L11094-L11097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11094-L11097)

```diff
-               hE = null !== (PE = null === DE || void 0 === DE ? void 0 : DE.yX) && void 0 !== PE ? PE : null,
-               jE = null !== (JE = null === qE || void 0 === qE ? void 0 : qE.buildBiomes) && void 0 !== JE ? JE : null,
-               zE = null !== hE ? (0, Nm.f)(hE, HE) : null !== jE ? this.buildTerrainBiomes(jE, HE) : (0, Nm.i)(HE);
-             this.biomeSelector = new Nm.b(this, bE, OE, EE, mE, zE), this.treeGenerator = new Qm(this, this.biomeSelector, EE, OE, mE), this.fixedPointPrefabTracker = new FE.c(UE, EE), this.prefabGenerator = new Pm({
+               Ik = null !== (gk = null === Jk || void 0 === Jk ? void 0 : Jk.AG) && void 0 !== gk ? gk : null,
+               Tk = null !== (pk = null === dk || void 0 === dk ? void 0 : dk.buildBiomes) && void 0 !== pk ? pk : null,
+               vk = null !== Ik ? (0, km.e)(Ik, ik) : null !== Tk ? this.buildTerrainBiomes(Tk, ik) : (0, km.g)(ik);
+             this.biomeSelector = new km.c(this, Lk, hk, kk, mk, vk), this.treeGenerator = new AG(this, this.biomeSelector, kk, hk, mk), this.fixedPointPrefabTracker = new rk.e(Hk, kk), this.prefabGenerator = new EG({
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11099` → after: `L11250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11250) · [Before (L11099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11099)

```diff
-               hI: EE,
+               Nj: kk,
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11103` → after: `L11254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11254) · [Before (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11103)

```diff
-                 [pE.o.SURFACE]: {
+                 [ck.n.SURFACE]: {
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11105` → after: `L11256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11256) · [Before (L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11105)

```diff
-                     [pE.l.MEDIUM]: {
+                     [ck.m.MEDIUM]: {
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11108` → after: `L11259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11259) · [Before (L11108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11108)

```diff
-                     [pE.l.HIGH]: {
+                     [ck.m.HIGH]: {
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11111` → after: `L11262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11262) · [Before (L11111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11111)

```diff
-                     [pE.l.VERY_HIGH]: {
+                     [ck.m.VERY_HIGH]: {
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11116` → after: `L11267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11267) · [Before (L11116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11116)

```diff
-                 [pE.o.UNDERGROUND]: {
+                 [ck.n.UNDERGROUND]: {
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11118` → after: `L11269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11269) · [Before (L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11118)

```diff
-                     [pE.l.MEDIUM]: {
+                     [ck.m.MEDIUM]: {
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11121-L11122` → after: `L11272-L11273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11272-L11273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11272-L11273) · [Before (L11121-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11121-L11122)

```diff
-                     [pE.l.HIGH]: null,
-                     [pE.l.VERY_HIGH]: null
+                     [ck.m.HIGH]: null,
+                     [ck.m.VERY_HIGH]: null
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11127` → after: `L11278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11278) · [Before (L11127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11127)

```diff
-             }), this.noWaterHeightmapGenerator = new UX.f((0, UX.i)(OE)), this.heightmapPerturb = new uE.i([{
+             }), this.noWaterHeightmapGenerator = new mm.h((0, mm.l)(hk)), this.heightmapPerturb = new Qk.k([{
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11136` → after: `L11287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11287) · [Before (L11136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11136)

```diff
-             }], `${OE}HeightmapPerturb`);
+             }], `${hk}HeightmapPerturb`);
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11142-L11143` → after: `L11293-L11294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11293-L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11293-L11294) · [Before (L11142-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11142-L11143)

```diff
-             this.waterBodyGenerator = new fm(this.biomeSelector, this.noWaterHeightmapGenerator, OE, EE, QE, this.needOutsideWaterDist, lE, null === (TE = null === DE || void 0 === DE ? void 0 : DE.OX) || void 0 === TE || TE), this.caveDecorationGenerator = new XX(mE, EE, OE, nul … [truncated]
-               hI: EE,
+             this.waterBodyGenerator = new xm(this.biomeSelector, this.noWaterHeightmapGenerator, hk, kk, Sk, this.needOutsideWaterDist, xk, null === (qk = null === Jk || void 0 === Jk ? void 0 : Jk.IG) || void 0 === qk || qk), this.caveDecorationGenerator = new am(mk, kk, hk, nul … [truncated]
+               Nj: kk,
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11148` → after: `L11299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11299) · [Before (L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11148)

```diff
-               heightmapGenerator: (EE, mE) => new UX.b(EE, mE, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
+               heightmapGenerator: (kk, mk) => new mm.e(kk, mk, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator)
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11150-L11151` → after: `L11301-L11367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11301-L11367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11301-L11367) · [Before (L11150-L11151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11150-L11151)

```diff
-             const SE = (0, cE.k)((() => yX(this)), this.caveGenerator.nativeCaves);
-             this.nativeColumnTerrain = null === SE ? null : new MX(SE, this.terrainParts)
+             const uk = (0, Mk.W)((() => em(this)), this.caveGenerator.nativeCaves, (() => ym(this)), (() => mG(this)));
+             this.nativeColumnTerrain = null === uk ? null : new QQ(uk, this.terrainParts), this.nativePlacementLive = null !== (Rk = null === uk || void 0 === uk || null === (Pk = uk.placement) || void 0 === Pk ? void 0 : Pk.live) && void 0 !== Rk ? Rk : null, this.chunkFiller.na … [truncated]
+               const mk = (0, Mk._)();
+               if (!Mk.s || null === mk || ! function(kk) {
+                   return void 0 !== kk.addFill && void 0 !== kk.fillColumn && void 0 !== kk.fillBase && void 0 !== kk.fillOut
+                 }(mk)) return null;
+               const Gk = kk();
+               return null === Gk ? null : new HQ(mk, Gk)
+             }((() => function(kk) {
+               const {
+                 biomeSelector: mk,
+                 chunkFiller: Gk,
+                 caveGenerator: Qk
+               } = kk;
+               if (32 !== kk.Nj || !Bm(Gk, FG, ["fillChunk", "fillBaseJs", "addSurfaceBlocks"]) || 32 !== Gk.Nj || Gk.biomeSelector !== mk || !Bm(mk, km.c, ["getBiomeFromId"]) || mk.anyStrata || !Bm(Gk.oreGenerator, Om, ["addOresToChunk"]) || 32 !== Gk.oreGenerator.Nj) return null … [truncated]
+               const hk = [];
+ ... (51 more added lines; see GitHub link above)
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11170` → after: `L11386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11386) · [Before (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11170)

```diff
-             const XE = this.hI,
+             const Gk = this.Nj,
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11188` → after: `L11404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11404) · [Before (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11188)

```diff
-               if ((null !== (OE = uE.get(pE.key)) && void 0 !== OE ? OE : pE) !== pE) throw new Error(`A world-gen terrain built two biomes keyed "${pE.key}"`);
+               if ((null !== (hk = Qk.get(ck.key)) && void 0 !== hk ? hk : ck) !== ck) throw new Error(`A world-gen terrain built two biomes keyed "${ck.key}"`);
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11198-L11199` → after: `L11414-L11415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11414-L11415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11414-L11415) · [Before (L11198-L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11198-L11199)

```diff
-               const EE = `${Math.floor(DE.x/this.hI)}|${Math.floor(DE.z/this.hI)}`,
-                 mE = null !== (lE = pE.get(EE)) && void 0 !== lE ? lE : [];
+               const kk = `${Math.floor(Jk.x/this.Nj)}|${Math.floor(Jk.z/this.Nj)}`,
+                 mk = null !== (xk = ck.get(kk)) && void 0 !== xk ? xk : [];
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11204-L11205` → after: `L11420-L11421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11420-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11420-L11421) · [Before (L11204-L11205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11204-L11205)

```diff
-               const EE = Math.floor(DE[0].x / this.hI) * this.hI,
-                 mE = Math.floor(DE[0].z / this.hI) * this.hI,
+               const kk = Math.floor(Jk[0].x / this.Nj) * this.Nj,
+                 mk = Math.floor(Jk[0].z / this.Nj) * this.Nj,
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11226` → after: `L11442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11442) · [Before (L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11226)

```diff
-                   dm: qE.prefab.name
+                   pG: dk.prefab.name
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11256` → after: `L11473-L11474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11473-L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11473-L11474) · [Before (L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11256)

```diff
-                 caveHeightmapVals: DE
+                 caveHeightmapVals: jk,
+                 native: Mk
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11258-L11261` → after: `L11476-L11523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11476-L11523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11476-L11523) · [Before (L11258-L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11258-L11261)

```diff
-               qE = this.prefabGenerator.getPrefabsForChunk(EE, mE, UE, OE, DE, pE, this.biomeSelector),
-               CE = this.treeGenerator.getTreesForChunk(EE, mE, UE, OE, DE, qE, pE),
-               IE = OE.biome(EE + Math.floor(this.hI / 2), mE + Math.floor(this.hI / 2)).oreGenerator.getOreBlocksForChunk(EE, mE),
-               cE = this.caveDecorationGenerator.getDecorationsForChunkColumn(EE, mE, UE, DE),
+               nk = null !== Mk && void 0 !== Mk && Mk.prefabs && null !== this.nativePlacementLive ? function(kk, mk, Gk) {
+                 const Qk = [];
+                 let hk = 0;
+                 for (; hk < kk.length;) {
+                   if (hk + dQ > kk.length) return null;
+                   const ck = mk.prefabs[kk[hk]],
+                     xk = kk[hk + 6],
+                     Hk = kk[hk + 7],
+                     Jk = hk + dQ + xk + Hk;
+                   if (void 0 === ck || xk !== ck.chestLocations.length || Hk !== ck.spawnerBlockLocations.length || Jk > kk.length) return null;
+                   const dk = ck.transformationsEnabled ? mk.rotationValues[kk[hk + 3]] : 0,
+                     Zk = !!ck.transformationsEnabled && mk.mirrorValues[kk[hk + 4]];
+                   if (void 0 === dk || void 0 === Zk) return null;
+                   const jk = [];
+                   for (let mk = 0; mk < xk; mk++) {
+                     const Gk = JQ(ck.chestLocations[mk].qualityDistribution, kk[hk + dQ + mk]);
+ ... (32 more added lines; see GitHub link above)
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11263` → after: `L11525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11525) · [Before (L11263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11263)

```diff
-               ME = this.surfaceGenerator.getInfoForChunkColumn(EE, mE, UE, DE, LE, pE),
+               pk = null !== (hk = null === Mk || void 0 === Mk ? void 0 : Mk.surface) && void 0 !== hk ? hk : this.surfaceGenerator.getInfoForChunkColumn(kk, mk, Zk, jk, lk, Jk),
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11279` → after: `L11541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11541) · [Before (L11279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11279)

```diff
-             return null !== (XE = null === (OE = this.nativeColumnTerrain) || void 0 === OE ? void 0 : OE.make(EE, mE)) && void 0 !== XE ? XE : function(EE, mE, XE) {
+             return null !== (Gk = null === (hk = this.nativeColumnTerrain) || void 0 === hk ? void 0 : hk.make(kk, mk)) && void 0 !== Gk ? Gk : function(kk, mk, Gk) {
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11286` → after: `L11548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11548) · [Before (L11286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11286)

```diff
-                 qE = uE.s.create(EE.hI, [mE, XE], pE.g.NumFields, DE),
+                 dk = Qk.r.create(kk.Nj, [mk, Gk], ck.g.NumFields, Jk),
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11295` → after: `L11557-L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11557-L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11557-L11558) · [Before (L11295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11295)

```diff
-                 biomeInfos: () => EE.biomeSelector.getBiomeInfoForChunkFill(mE, XE, IE)
+                 biomeInfos: () => kk.biomeSelector.getBiomeInfoForChunkFill(mk, Gk, jk),
+                 native: null
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11300` → after: `L11563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11563) · [Before (L11300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11300)

```diff
-             return uE.w.create(this.hI, [EE, mE], this.biomeSelector)
+             return Qk.v.create(this.Nj, [kk, mk], this.biomeSelector)
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11304` → after: `L11567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11567) · [Before (L11304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11304)

```diff
-       65249: (EE, mE, XE) => {
+       66151: (kk, mk, Gk) => {
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11306-L11308` → after: `L11569-L11582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11569-L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11569-L11582) · [Before (L11306-L11308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11306-L11308)

```diff
-           d: () => uE,
-           e: () => IE,
-           h: () => qE,
+           A: () => Jk,
+           D: () => dk,
+           E: () => ck,
+           G: () => hk,
+           J: () => xk,
+           N: () => Pk,
+           R: () => Tk,
+           U: () => Ck,
+           W: () => ik,
+           _: () => lk,
+           ab: () => gk,
+           b: () => pk,
+           c: () => ek,
+           g: () => Xk,
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11310-L11311` → after: `L11584-L11588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11584-L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11584-L11588) · [Before (L11310-L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11310-L11311)

```diff
-           l: () => lE,
-           m: () => pE
+           o: () => Qk,
+           s: () => Mk,
+           v: () => jk,
+           w: () => Zk,
+           z: () => Hk
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11313` → after: `L11590-L11602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11590-L11602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11590-L11602) · [Before (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11313)

```diff
-         const uE = 16;
+         const Qk = 16,
+           hk = 1,
+           ck = 2,
+           xk = 4,
+           Hk = hk | ck | xk,
+           Jk = 8,
+           dk = 16,
+           Zk = Jk,
+           jk = !0,
+           Mk = !0,
+           nk = 0,
+           ek = 1,
+           Xk = 2;
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11353` → after: `L11642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11642) · [Before (L11353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11353)

```diff
-           const pE = mE.map(((mE, XE) => `${EE}${XE}`)),
+           const hk = mk.map(((mk, Gk) => `${kk}${Gk}`)),
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11387-L11388` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11676-L11677) · [Before (L11387-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11387-L11388)

```diff
-           constructor(EE, mE, XE) {
-             this.backend = EE, this.registration = void 0, this.registration = new UE(EE, (() => EE.addTerrain(mE, null === XE ? null : XE.idNow())))
+           constructor(kk, mk, Gk, Qk, hk) {
+             this.backend = kk, this.registration = void 0, this.hasSurface = void 0, this.placement = void 0, this.hasSurface = null !== Qk, this.placement = hk, this.registration = new pk(kk, (() => kk.addTerrain(mk, null === Gk ? null : Gk.idNow(), Qk, null === hk ? null : hk.s … [truncated]
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11398` → after: `L11690-L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11690-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11690-L11705) · [Before (L11398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11398)

```diff
-         function LE(EE, mE) {
+         function ik(kk, mk, Gk, Qk) {
+           const hk = Uk;
+           if (null === hk) return null;
+           const ck = kk();
+           return null === ck ? null : new Lk(hk, ck, mk, null === mk ? null : Gk(), null === mk ? null : Qk())
+         }
+         class Ik {
+           constructor(kk, mk) {
+             this.backend = kk, this.registration = void 0, this.registration = new pk(kk, (() => kk.addLoot(mk)))
+           }
+           chest(kk, mk, Gk, Qk) {
+             return this.backend.lootChest(this.registration.idNow(), kk, mk, Gk, Qk)
+           }
+         }
+ 
+         function Tk(kk) {
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11402` → after: `L11709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11709) · [Before (L11402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11402)

```diff
-           return null === uE ? null : new cE(XE, uE, mE)
+           return null === Gk ? null : new Ik(mk, Gk)
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11405` → after: `L11712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11712) · [Before (L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11405)

```diff
-       65238: (EE, mE, XE) => {
+       66134: (kk, mk, Gk) => {
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11412-L11416` → after: `L11719-L11722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11719-L11722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11719-L11722) · [Before (L11412-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11412-L11416)

```diff
-           s: () => WE,
-           w: () => sE,
-           y: () => yE,
-           A: () => TE,
-           E: () => HE,
+           r: () => Ok,
+           v: () => uk,
+           z: () => Ck,
+           C: () => qk,
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11420` → after: `L11726-L11727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11726-L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11726-L11727) · [Before (L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11420)

```diff
-           K: () => oE
+           J: () => pk,
+           L: () => lk
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11422` → after: `L11729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11729) · [Before (L11422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11422)

```diff
-         var uE = XE(65206),
+         var Qk = Gk(66110),
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11435` → after: `L11742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11742) · [Before (L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11435)

```diff
-             const mE = "function" == typeof EE ? EE : function(EE) {
+             const mk = "function" == typeof kk ? kk : function(kk) {
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11644-L11645` → after: `L11951-L11952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11951-L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11951-L11952) · [Before (L11644-L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11644-L11645)

```diff
-         var ME = XE(65240),
-           eE = XE(65249);
+         var ek = Gk(66142),
+           Xk = Gk(66151);
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11674` → after: `L11981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11981) · [Before (L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11674)

```diff
-             YD: JE(EE, pE, lE),
+             Jj: pk(kk, ck, xk),
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11704-L11705` → after: `L12011-L12012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12011-L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12011-L12012) · [Before (L11704-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11704-L11705)

```diff
-             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== mE, "Seed must be defined"), this.customOctaves = EE, this.seed = mE, this.native = (0, eE.h)(mE, EE), null === this.native)
-               for (let XE = 0; XE < EE.length; XE++) this._simplexes.push(new LE(`${mE}${XE}`))
+             if (this.customOctaves = void 0, this._simplexes = [], this.native = void 0, this.seed = void 0, console.assert(void 0 !== mk, "Seed must be defined"), this.customOctaves = kk, this.seed = mk, this.native = (0, Xk.U)(mk, kk), null === this.native)
+               for (let Gk = 0; Gk < kk.length; Gk++) this._simplexes.push(new nk(`${mk}${Gk}`))
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11733` → after: `L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12040) · [Before (L11733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11733)

```diff
-             if (this.native = (0, eE.h)(XE, EE, {
+             if (this.native = (0, Xk.U)(Gk, kk, {
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11738` → after: `L12045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12045) · [Before (L11738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11738)

```diff
-               for (let OE = 0; OE < EE.length; OE++) this._simplexes.push(new LE(`${XE}${OE}`))
+               for (let hk = 0; hk < kk.length; hk++) this._simplexes.push(new nk(`${Gk}${hk}`))
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11744` → after: `L12051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12051) · [Before (L11744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11744)

```diff
-               if (XE - this.remainingAmplitudes[uE] > this.threshold.high || XE + this.remainingAmplitudes[uE] < this.threshold.low) return ME.c;
+               if (Gk - this.remainingAmplitudes[Qk] > this.threshold.high || Gk + this.remainingAmplitudes[Qk] < this.threshold.low) return ek.d;
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11769` → after: `L12079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12079) · [Before (L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11769)

```diff
-             if (this.chunkBottomLeft = mE, this.chunkTopRight = void 0, this.array = void 0, pE.length !== EE * EE * XE * uE) throw new Error(`Int16FourDArray data holds ${pE.length} values, not ${EE*EE*XE*uE}`);
+             if (this.chunkBottomLeft = mk, this.chunkTopRight = void 0, this.array = void 0, ck.length !== kk * kk * Gk * Qk) throw new Error(`Int16FourDArray data holds ${ck.length} values, not ${kk*kk*Gk*Qk}`);
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11856-L11857` → after: `L12172-L12360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12172-L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12172-L12360) · [Before (L11856-L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11856-L11857)

```diff
-           constructor() {
-             this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
+           constructor() {
+             this.columns = [], this.lastX = NaN, this.lastZ = NaN, this.lastColumn = void 0
+           }
+           get(kk, mk) {
+             if (kk !== this.lastX || mk !== this.lastZ) {
+               var Gk;
+               const Qk = null === (Gk = this.columns[kk]) || void 0 === Gk ? void 0 : Gk[mk];
+               if (void 0 === Qk) return;
+               this.keep(kk, mk, Qk)
+             }
+             return this.lastColumn
+           }
+           getOrCreate(kk, mk) {
+             return kk === this.lastX && mk === this.lastZ || this.keep(kk, mk, (this.columns[kk] ??= [])[mk] ??= []), this.lastColumn
+           }
+           keep(kk, mk, Gk) {
+ ... (173 more added lines; see GitHub link above)
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11859-L11866` → after: `L12362-L12365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12362-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12362-L12365) · [Before (L11859-L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11859-L11866)

```diff
-           get(EE, mE) {
-             if (EE !== this.lastX || mE !== this.lastZ) {
-               var XE;
-               const uE = null === (XE = this.columns[EE]) || void 0 === XE ? void 0 : XE[mE];
-               if (void 0 === uE) return;
-               this.keep(EE, mE, uE)
-             }
-             return this.lastColumn
+           reseed(kk) {
+             let mk = 2166136261;
+             for (let Gk = 0; Gk < kk.length; Gk++) mk = Math.imul(mk ^ kk.charCodeAt(Gk), 16777619);
+             this.a = mk
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11868-L11869` → after: `L12367-L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12367-L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12367-L12369) · [Before (L11868-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11868-L11869)

```diff
-           getOrCreate(EE, mE) {
-             return EE === this.lastX && mE === this.lastZ || this.keep(EE, mE, (this.columns[EE] ??= [])[mE] ??= []), this.lastColumn
+           next() {
+             let kk = this.a += 1831565813;
+             return kk = Math.imul(kk ^ kk >>> 15, 1 | kk), kk ^= kk + Math.imul(kk ^ kk >>> 7, 61 | kk), ((kk ^ kk >>> 14) >>> 0) / 4294967296
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11871-L11872` → after: `L12371-L12376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12371-L12376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12371-L12376) · [Before (L11871-L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11871-L11872)

```diff
-           keep(EE, mE, XE) {
-             this.lastX = EE, this.lastZ = mE, this.lastColumn = XE
+         }
+ 
+         function hk(kk, mk) {
+           for (let Gk = 0; Gk < kk.length; Gk++) {
+             const Qk = Gk + Math.floor(mk.next() * (kk.length - Gk));
+             [kk[Gk], kk[Qk]] = [kk[Qk], kk[Gk]]
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11876-L11881` → after: `L12381-L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12381-L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12381-L12403) · [Before (L11876-L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11876-L11881)

```diff
-           constructor() {
-             this.columns = new BE
-           }
-           get(EE, mE, XE) {
-             var uE;
-             return null === (uE = this.columns.get(EE, mE)) || void 0 === uE ? void 0 : uE[XE]
+           constructor(kk) {
+             if (this.distribution = void 0, kk.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(kk)}`);
+             const mk = new Set;
+             let Gk = 0;
+             for (const hk of kk) {
+               const Qk = hk.value;
+               if (mk.has(Qk)) throw new Error(`Values must be unique: ${JSON.stringify(kk)}`);
+               mk.add(Qk);
+               const ck = hk.weight;
+               if (ck <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(kk)}`);
+               Gk += ck
+             }
+             let Qk = 0;
+             this.distribution = kk.map((kk => {
+               let {
+                 weight: mk,
+ ... (7 more added lines; see GitHub link above)
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11883-L11884` → after: `L12405-L12409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12405-L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12405-L12409) · [Before (L11883-L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11883-L11884)

```diff
-           set(EE, mE, XE, uE) {
-             this.columns.getOrCreate(EE, mE)[XE] = uE
+           sample(kk) {
+             const mk = kk.next();
+             for (const Gk of this.distribution)
+               if (mk < Gk.cumulativeProbability) return Gk.value;
+             return this.distribution[this.distribution.length - 1].value
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11889` → after: `L12414-L12416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12414-L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12414-L12416) · [Before (L11889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11889)

```diff
-             this.outerSparseArray = EE, this.innerContiguousArray = mE
+             let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.offset = void 0, this.multiplier = void 0, kk > mk) throw new Error(`Min must be less than or equal to Max, but Min=${kk} and Max=${mk}`);
+             Gk ? (this.multiplier = kk - mk, this.offset = mk) : (this.multiplier = mk - kk, this.offset = kk)
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11891-L11895` → after: `L12418-L12419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12418-L12419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12418-L12419) · [Before (L11891-L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11891-L11895)

```diff
-           get(EE, mE, XE) {
-             if (this.innerContiguousArray.isInBounds(EE, mE)) return this.innerContiguousArray.get(EE, mE, XE);
-             const uE = this.outerSparseArray.get(EE, mE, XE);
-             if (void 0 === uE) throw new Error(`Number not found for x=${EE}, z=${mE}, thirdIndex=${XE}`);
-             return uE
+           sample(kk) {
+             return kk.next() * this.multiplier + this.offset
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11903-L11909` → after: `L12424-L12425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12424-L12425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12424-L12425) · [Before (L11903-L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11903-L11909)

```diff
-             this.innerContiguousArray = EE, this.generator = mE, this.outerSparseArray = new fE
-           }
-           static create(EE, mE, XE, uE) {
-             const OE = new SE(EE, mE, XE);
-             for (let pE = mE[0]; pE < mE[0] + EE; pE++)
-               for (let XE = mE[1]; XE < mE[1] + EE; XE++) uE.generateAndSet(pE, XE, OE);
-             return new WE(OE, uE)
+             let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new xk(kk, mk, Gk), !Number.isInteger(kk) || !Number.isInteger(mk)) throw new Error(`Min and Max must be integers, but Min=${kk} and Max=${mk}`)
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11911-L11912` → after: `L12427-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12427-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12427-L12429) · [Before (L11911-L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11911-L11912)

```diff
-           static fromInner(EE, mE, XE, uE, OE) {
-             return new WE(new SE(mE, XE, uE, EE), OE)
+           sample(kk) {
+             const mk = this.uniformRealDistribution.sample(kk);
+             return Math.floor(mk)
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11914-L11920` → after: `L12431-L12434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12431-L12434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12431-L12434) · [Before (L11914-L11920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11914-L11920)

```diff
-           getOrGenerate(EE, mE, XE) {
-             if (this.innerContiguousArray.isInBounds(EE, mE)) return this.innerContiguousArray.get(EE, mE, XE);
-             {
-               const uE = this.outerSparseArray.get(EE, mE, XE);
-               if (void 0 !== uE) return uE
-             }
-             return this.generator.generateAndSet(EE, mE, this.outerSparseArray), this.outerSparseArray.get(EE, mE, XE)
+         }
+         class Jk {
+           constructor(kk) {
+             this.probability = kk
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11922-L11923` → after: `L12436-L12437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12436-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12436-L12437) · [Before (L11922-L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11922-L11923)

```diff
-           viewJustInnerChunk() {
-             return new KE(gE, this.innerContiguousArray)
+           sample(kk) {
+             return kk.next() < this.probability
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11928` → after: `L12504-L12519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12504-L12519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12504-L12519) · [Before (L11928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11928)

```diff
-             this.columns = new BE
+             let {
+               max: kk = 1 / 0,
+               ttl: mk,
+               updateAgeOnGet: Gk = !1,
+               checkAgeOnGet: hk = !1,
+               noUpdateTTL: ck = !1,
+               dispose: xk,
+               noDisposeOnSet: Hk = !1
+             } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+             if (this.expirations = Object.create(null), this.data = new Map, this.expirationMap = new Map, void 0 !== mk && !Qk(mk)) throw new TypeError("ttl must be positive integer or Infinity if set");
+             if (!Qk(kk)) throw new TypeError("max must be positive integer or Infinity");
+             if (this.ttl = mk, this.max = kk, this.updateAgeOnGet = !!Gk, this.checkAgeOnGet = !!hk, this.noUpdateTTL = !!ck, this.noDisposeOnSet = !!Hk, void 0 !== xk) {
+               if ("function" !== typeof xk) throw new TypeError("dispose must be function if set");
+               this.dispose = xk
+             }
+             this.timer = void 0, this.timerExpiration = void 0
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11930-L11932` → after: `L12521-L12531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12521-L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12521-L12531) · [Before (L11930-L11932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11930-L11932)

```diff
-           get(EE, mE, XE, uE) {
-             var OE, pE;
-             return null === (OE = this.columns.get(EE, mE)) || void 0 === OE || null === (pE = OE[XE]) || void 0 === pE ? void 0 : pE[uE]
+           setTimer(kk, mk) {
+             if (this.timerExpiration < kk) return;
+             this.timer && clearTimeout(this.timer);
+             const Qk = setTimeout((() => {
+               this.timer = void 0, this.timerExpiration = void 0, this.purgeStale();
+               for (const kk in this.expirations) {
+                 this.setTimer(kk, Math.max(0, kk - Gk()));
+                 break
+               }
+             }), mk);
+             Qk.unref && Qk.unref(), this.timerExpiration = kk, this.timer = Qk
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11934-L11936` → after: `L12533-L12534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12533-L12534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12533-L12534) · [Before (L11934-L11936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11934-L11936)

```diff
-           set(EE, mE, XE, uE, OE) {
-             const pE = this.columns.getOrCreate(EE, mE);
-             pE[XE] || (pE[XE] = []), pE[XE][uE] = OE
+           cancelTimer() {
+             this.timer && (clearTimeout(this.timer), this.timerExpiration = void 0, this.timer = void 0)
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11938-L11941` → after: `L12536-L12537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12536-L12537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12536-L12537) · [Before (L11938-L11941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11938-L11941)

```diff
-         }
-         class NE {
-           constructor(EE, mE) {
-             this.outerSparseArray = EE, this.innerContiguousArray = mE
+           cancelTimers() {
+             return process.emitWarning('TTLCache.cancelTimers has been renamed to TTLCache.cancelTimer (no "s"), and will be removed in the next major version update'), this.cancelTimer()
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11943-L11947` → after: `L12539-L12542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12539-L12542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12539-L12542) · [Before (L11943-L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11943-L11947)

```diff
-           get(EE, mE, XE, uE) {
-             if (this.innerContiguousArray.isInBounds(EE, mE)) return this.innerContiguousArray.get(EE, mE, XE, uE);
-             const OE = this.outerSparseArray.get(EE, mE, XE, uE);
-             if (void 0 === OE) throw new Error(`Number not found for x=${EE}, z=${mE}, thirdIndex=${XE}, fourthIndex=${uE}`);
-             return OE
+           clear() {
+             const kk = this.dispose !== hk.prototype.dispose ? [...this] : [];
+             this.data.clear(), this.expirationMap.clear(), this.cancelTimer(), this.expirations = Object.create(null);
+             for (const [mk, Gk] of kk) this.dispose(Gk, mk, "delete")
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11949-L11955` → after: `L12544-L12576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12544-L12576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12544-L12576) · [Before (L11949-L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11949-L11955)

```diff
-         }
-         const FE = new class {
-           get(EE, mE, XE, uE) {}
-         };
-         class wE {
-           constructor(EE, mE) {
-             this.innerContiguousArray = EE, this.generator = mE, this.outerSparseArray = new xE
+           setTTL(kk) {
+             let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.ttl;
+             const Qk = this.expirationMap.get(kk);
+             if (void 0 !== Qk) {
+               const mk = this.expirations[Qk];
+               !mk || mk.length <= 1 ? delete this.expirations[Qk] : this.expirations[Qk] = mk.filter((mk => mk !== kk))
+             }
+             if (mk !== 1 / 0) {
+               const Qk = Math.floor(Gk() + mk);
+               this.expirationMap.set(kk, Qk), this.expirations[Qk] || (this.expirations[Qk] = [], this.setTimer(Qk, mk)), this.expirations[Qk].push(kk)
+             } else this.expirationMap.set(kk, 1 / 0)
+           }
+           set(kk, mk) {
+             let {
+               ttl: Gk = this.ttl,
+               noUpdateTTL: hk = this.noUpdateTTL,
+ ... (17 more added lines; see GitHub link above)
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11957-L11961` → after: `L12578-L12586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12578-L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12578-L12586) · [Before (L11957-L11961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11957-L11961)

```diff
-           static create(EE, mE, XE, uE, OE) {
-             const pE = new QE(EE, mE, XE, uE);
-             for (let lE = mE[0]; lE < mE[0] + EE; lE++)
-               for (let XE = mE[1]; XE < mE[1] + EE; XE++) OE.generateAndSet(lE, XE, pE);
-             return new wE(pE, OE)
+           get(kk) {
+             let {
+               updateAgeOnGet: mk = this.updateAgeOnGet,
+               ttl: Gk = this.ttl,
+               checkAgeOnGet: Qk = this.checkAgeOnGet
+             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             const hk = this.data.get(kk);
+             if (!Qk || 0 !== this.getRemainingTTL(kk)) return mk && this.setTTL(kk, Gk), hk;
+             this.delete(kk)
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11963-L11965` → after: `L12588-L12597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12588-L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12588-L12597) · [Before (L11963-L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11963-L11965)

```diff
-           static fromInner(EE, mE, XE, uE, OE, pE) {
-             const lE = new QE(mE, XE, uE, OE, EE);
-             return new wE(lE, pE)
+           dispose(kk, mk) {}
+           delete(kk) {
+             const mk = this.expirationMap.get(kk);
+             if (void 0 !== mk) {
+               const Gk = this.data.get(kk);
+               this.data.delete(kk), this.expirationMap.delete(kk);
+               const Qk = this.expirations[mk];
+               return Qk && (Qk.length <= 1 ? delete this.expirations[mk] : this.expirations[mk] = Qk.filter((mk => mk !== kk))), this.dispose(Gk, kk, "delete"), 0 === this.size && this.cancelTimer(), !0
+             }
+             return !1
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11967-L11971` → after: `L12599-L12613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12599-L12613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12599-L12613) · [Before (L11967-L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11967-L11971)

```diff
-           getOrGenerate(EE, mE, XE, uE) {
-             if (this.innerContiguousArray.isInBounds(EE, mE)) return this.innerContiguousArray.get(EE, mE, XE, uE);
-             {
-               const OE = this.outerSparseArray.get(EE, mE, XE, uE);
-               if (void 0 !== OE) return OE
+           purgeToCapacity() {
+             for (const kk in this.expirations) {
+               const mk = this.expirations[kk];
+               if (!(this.size - mk.length >= this.max)) {
+                 const kk = this.size - this.max,
+                   Gk = [];
+                 for (const Qk of mk.splice(0, kk)) Gk.push([Qk, this.data.get(Qk)]), this.data.delete(Qk), this.expirationMap.delete(Qk);
+                 for (const [mk, Qk] of Gk) this.dispose(Qk, mk, "evict");
+                 return
+               } {
+                 delete this.expirations[kk];
+                 const Gk = [];
+                 for (const kk of mk) Gk.push([kk, this.data.get(kk)]), this.data.delete(kk), this.expirationMap.delete(kk);
+                 for (const [kk, mk] of Gk) this.dispose(mk, kk, "evict")
+               }
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11975-L11976` → after: `L12616-L12640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12616-L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12616-L12640) · [Before (L11975-L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11975-L11976)

```diff
-           viewJustInnerChunk() {
-             return new NE(FE, this.innerContiguousArray)
+           get size() {
+             return this.data.size
+           }
+           purgeStale() {
+             const kk = Math.ceil(Gk());
+             for (const mk in this.expirations) {
+               if ("Infinity" === mk || mk > kk) return;
+               const Gk = [...this.expirations[mk] || []],
+                 Qk = [];
+               delete this.expirations[mk];
+               for (const kk of Gk) Qk.push([kk, this.data.get(kk)]), this.data.delete(kk), this.expirationMap.delete(kk);
+               for (const [kk, mk] of Qk) this.dispose(mk, kk, "stale")
+             }
+             0 === this.size && this.cancelTimer()
+           }* entries() {
+             for (const kk in this.expirations)
+ ... (9 more added lines; see GitHub link above)
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11980-L11999` → after: `L12645-L12649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12645-L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12645-L12649) · [Before (L11980-L11999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11980-L11999)

```diff
-       65240: (EE, mE, XE) => {
-         XE.d(mE, {
-           c: () => DE,
-           g: () => lE,
-           k: () => qE,
-           o: () => pE,
-           p: () => UE,
-           q: () => OE,
-           t: () => uE
-         });
-         const uE = {
-             seaLevel: 0,
-             bedrockLevel: -100
-           },
-           OE = -1e4,
-           pE = 1e4,
- ... (4 more removed lines; see GitHub link above)
+       66119: kk => {
+         kk.exports = function(kk) {
+           for (var mk = new Array(kk), Gk = 0; Gk < kk; ++Gk) mk[Gk] = Gk;
+           return mk
+         }
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12001-L12025` → after: `L12651-L12659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12651-L12659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12651-L12659) · [Before (L12001-L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12001-L12025)

```diff
-       65252: (EE, mE, XE) => {
-         XE.d(mE, {
-           d: () => OE,
-           g: () => uE,
-           j: () => DE,
-           l: () => UE,
-           o: () => lE,
-           p: () => pE
-         });
-         let uE = function(EE) {
-             return EE[EE.GroundHeight = 0] = "GroundHeight", EE[EE.WaterHeight = 1] = "WaterHeight", EE[EE.CavesAllowedBelowY = 2] = "CavesAllowedBelowY", EE[EE.IsLake = 3] = "IsLake", EE[EE.NumFields = 4] = "NumFields", EE
-           }({}),
-           OE = function(EE) {
-             return EE[EE.FloorY = 0] = "FloorY", EE[EE.CeilingY = 1] = "CeilingY", EE[EE.NumFields = 2] = "NumFields", EE
-           }({});
-         const pE = ["Cave Golem", "Draugr Zombie", "Draugr Skeleton", "Frost Golem", "Frost Zombie", "Frost Skeleton", "Draugr Knight", "Draugr Huntress", "Magma Golem"];
- ... (9 more removed lines; see GitHub link above)
+       66125: kk => {
+         function mk(kk) {
+           return !!kk.constructor && "function" === typeof kk.constructor.isBuffer && kk.constructor.isBuffer(kk)
+         }
+         kk.exports = function(kk) {
+           return null != kk && (mk(kk) || function(kk) {
+             return "function" === typeof kk.readFloatLE && "function" === typeof kk.slice && mk(kk.slice(0, 0))
+           }(kk) || !!kk._isBuffer)
+         }
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12027-L12038` → after: `L12661-L12697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12661-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12661-L12697) · [Before (L12027-L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12027-L12038)

```diff
-       3947: (EE, mE, XE) => {
-         XE.d(mE, {
-           b: () => DE,
-           f: () => pE,
-           j: () => uE,
-           m: () => UE,
-           n: () => lE,
-           r: () => OE
-         });
-         class uE {
-           constructor(EE) {
-             this.a = void 0, this.reseed(EE)
+       66238: kk => {
+         kk.exports = function(kk, mk) {
+           mk = mk || 2;
+           for (var Gk = 2 * (kk = kk || 1) + 1, Qk = Math.pow(Gk, mk) - 1, hk = new Array(Qk), ck = 0; ck < Qk; ck++)
+             for (var xk = hk[ck] = new Array(mk), Hk = ck < Qk / 2 ? ck : ck + 1, Jk = 1; Jk <= mk; Jk++) {
+               var dk = Hk % Math.pow(Gk, Jk);
+               xk[Jk - 1] = dk / Math.pow(Gk, Jk - 1) - kk, Hk -= dk
+             }
+           return hk
+         }
+       },
+       66110: (kk, mk, Gk) => {
+         var Qk = Gk(66119),
+           hk = Gk(66125),
+           ck = "undefined" !== typeof Float64Array;
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12040-L12043` → after: `L12699-L12782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12699-L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12699-L12782) · [Before (L12040-L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12040-L12043)

```diff
-           reseed(EE) {
-             let mE = 2166136261;
-             for (let XE = 0; XE < EE.length; XE++) mE = Math.imul(mE ^ EE.charCodeAt(XE), 16777619);
-             this.a = mE
+           if (0 === mk) {
+             ck = "function " + Gk + "(a,d) {this.data = a;this.offset = d};var proto=" + Gk + ".prototype;proto.dtype='" + kk + "';proto.index=function(){return this.offset};proto.dimension=0;proto.size=1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=p … [truncated]
+             return new Function("TrivialArray", ck)(dk[kk][0])
+           }
+           ck = ["'use strict'"];
+           var xk = Qk(mk),
+             Jk = xk.map((function(kk) {
+               return "i" + kk
+             })),
+             Zk = "this.offset+" + xk.map((function(kk) {
+               return "this.stride[" + kk + "]*i" + kk
+             })).join("+"),
+             jk = xk.map((function(kk) {
+               return "b" + kk
+             })).join(","),
+             Mk = xk.map((function(kk) {
+ ... (68 more added lines; see GitHub link above)
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12045-L12047` → after: `L12784-L12786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12784-L12786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12784-L12786) · [Before (L12045-L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12045-L12047)

```diff
-           next() {
-             let EE = this.a += 1831565813;
-             return EE = Math.imul(EE ^ EE >>> 15, 1 | EE), EE ^= EE + Math.imul(EE ^ EE >>> 7, 61 | EE), ((EE ^ EE >>> 14) >>> 0) / 4294967296
+           if (void 0 === Qk) {
+             Qk = 0;
+             for (Hk = 0; Hk < xk; ++Hk) Gk[Hk] < 0 && (Qk -= (mk[Hk] - 1) * Gk[Hk])
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12052-L12055` → after: `L12825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12825) · [Before (L12052-L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12052-L12055)

```diff
-           for (let XE = 0; XE < EE.length; XE++) {
-             const uE = XE + Math.floor(mE.next() * (EE.length - XE));
-             [EE[XE], EE[uE]] = [EE[uE], EE[XE]]
-           }
+           for (var Gk = 0, Qk = 0; Qk < kk.length; Qk++) Gk += Math.pow(kk[Qk] - mk[Qk], 2);
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12058-L12079` → after: `L12828-L12856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12828-L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12828-L12856) · [Before (L12058-L12079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12058-L12079)

```diff
-         class pE {
-           constructor(EE) {
-             if (this.distribution = void 0, EE.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(EE)}`);
-             const mE = new Set;
-             let XE = 0;
-             for (const OE of EE) {
-               const uE = OE.value;
-               if (mE.has(uE)) throw new Error(`Values must be unique: ${JSON.stringify(EE)}`);
-               mE.add(uE);
-               const pE = OE.weight;
-               if (pE <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(EE)}`);
-               XE += pE
-             }
-             let uE = 0;
-             this.distribution = EE.map((EE => {
-               let {
- ... (6 more removed lines; see GitHub link above)
+ 
+         function Hk(kk, mk) {
+           if ("function" === typeof kk.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the fixed density implementation with a distanceFunction");
+           this.shape = kk.shape, this.minDistance = kk.minDistance, this.maxDistance = kk.maxDistance || 2 * kk.minDistance, this.maxTries = Math.ceil(Math.max(1, kk.tries || 30)), this.rng = mk || Math.random, this.dimension = this.shape.length, this.squaredMinDistance = this.mi … [truncated]
+           for (var Gk = 0; Gk < this.dimension; Gk++) this.gridShape.push(Math.ceil(this.shape[Gk] / this.cellSize));
+           this.grid = Qk(this.gridShape)
+         }
+         Hk.prototype.shape = null, Hk.prototype.dimension = null, Hk.prototype.minDistance = null, Hk.prototype.maxDistance = null, Hk.prototype.minDistancePlusEpsilon = null, Hk.prototype.squaredMinDistance = null, Hk.prototype.deltaDistance = null, Hk.prototype.cellSize = null, … [truncated]
+           for (var kk = new Array(this.dimension), mk = 0; mk < this.dimension; mk++) kk[mk] = this.rng() * this.shape[mk];
+           return this.directAddPoint(kk)
+         }, Hk.prototype.addPoint = function(kk) {
+           var mk, Gk = !0;
+           if (kk.length === this.dimension)
+             for (mk = 0; mk < this.dimension && Gk; mk++) Gk = kk[mk] >= 0 && kk[mk] <= this.shape[mk];
+           else Gk = !1;
+           return Gk ? this.directAddPoint(kk) : null
+ ... (13 more added lines; see GitHub link above)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12081` → after: `L12858-L12860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12858-L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12858-L12860) · [Before (L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12081)

```diff
-             }))
+               Gk += hk * Hk[Qk]
+             }
+             if (-1 !== Gk && 0 !== this.grid.data[Gk] && xk(kk, this.samplePoints[this.grid.data[Gk] - 1]) < this.squaredMinDistance) return !0
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12083-L12087` → after: `L12862-L12869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12862-L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12862-L12869) · [Before (L12083-L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12083-L12087)

```diff
-           sample(EE) {
-             const mE = EE.next();
-             for (const XE of this.distribution)
-               if (mE < XE.cumulativeProbability) return XE.value;
-             return this.distribution[this.distribution.length - 1].value
+           return !1
+         }, Hk.prototype.next = function() {
+           for (var kk, mk, Gk, Qk, ck, xk, Hk; this.processList.length > 0;) {
+             for (null === this.currentPoint && (this.currentPoint = this.processList.shift()), Qk = this.currentPoint, kk = 0; kk < this.maxTries; kk++) {
+               for (xk = !0, Gk = this.minDistancePlusEpsilon + this.deltaDistance * this.rng(), 2 === this.dimension ? (mk = this.rng() * Math.PI * 2, ck = [Math.cos(mk), Math.sin(mk)]) : ck = hk(this.dimension, this.rng), Hk = 0; xk && Hk < this.dimension; Hk++) ck[Hk] = Qk[Hk]  … [truncated]
+               if (xk && !this.inNeighbourhood(ck)) return this.directAddPoint(ck)
+             }
+             kk === this.maxTries && (this.currentPoint = null)
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12090-L12094` → after: `L12895-L12935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12895-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12895-L12935) · [Before (L12090-L12094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12090-L12094)

```diff
-         class lE {
-           constructor(EE, mE) {
-             let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.offset = void 0, this.multiplier = void 0, EE > mE) throw new Error(`Min must be less than or equal to Max, but Min=${EE} and Max=${mE}`);
-             XE ? (this.multiplier = EE - mE, this.offset = mE) : (this.multiplier = mE - EE, this.offset = EE)
+ 
+         function Hk(kk, mk) {
+           if ("function" !== typeof kk.distanceFunction) throw new Error("PoissonDiskSampling: Tried to instantiate the variable density implementation without a distanceFunction");
+           this.shape = kk.shape, this.minDistance = kk.minDistance, this.maxDistance = kk.maxDistance || 2 * kk.minDistance, this.maxTries = Math.ceil(Math.max(1, kk.tries || 30)), this.distanceFunction = kk.distanceFunction, this.bias = Math.max(0, Math.min(1, kk.bias || 0)), th … [truncated]
+           for (var Gk = 0; Gk < this.dimension; Gk++) this.gridShape.push(Math.ceil(this.shape[Gk] / this.cellSize));
+           this.grid = Qk(this.gridShape)
+         }
+         Hk.prototype.shape = null, Hk.prototype.dimension = null, Hk.prototype.minDistance = null, Hk.prototype.maxDistance = null, Hk.prototype.minDistancePlusEpsilon = null, Hk.prototype.deltaDistance = null, Hk.prototype.cellSize = null, Hk.prototype.maxTries = null, Hk.protot … [truncated]
+           for (var kk = new Array(this.dimension), mk = 0; mk < this.dimension; mk++) kk[mk] = this.rng() * this.shape[mk];
+           return this.directAddPoint(kk)
+         }, Hk.prototype.addPoint = function(kk) {
+           var mk, Gk = !0;
+           if (kk.length === this.dimension)
+             for (mk = 0; mk < this.dimension && Gk; mk++) Gk = kk[mk] >= 0 && kk[mk] <= this.shape[mk];
+           else Gk = !1;
+           return Gk ? this.directAddPoint(kk) : null
+ ... (25 more added lines; see GitHub link above)
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12096-L12097` → after: `L12937-L12948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12937-L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12937-L12948) · [Before (L12096-L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12096-L12097)

```diff
-           sample(EE) {
-             return EE.next() * this.multiplier + this.offset
+           return !1
+         }, Hk.prototype.next = function() {
+           for (var kk, mk, Gk, Qk, ck, xk, Hk, Jk; this.processList.length > 0;) {
+             if (null === this.currentPoint) {
+               var dk = this.processList.shift();
+               this.currentPoint = this.samplePoints[dk], this.currentDistance = this.sampleDistance[dk]
+             }
+             for (Qk = this.currentPoint, ck = this.currentDistance, kk = 0; kk < this.maxTries; kk++) {
+               for (Hk = !0, Gk = this.minDistancePlusEpsilon + this.deltaDistance * (ck + (1 - ck) * this.bias), 2 === this.dimension ? (mk = this.rng() * Math.PI * 2, xk = [Math.cos(mk), Math.sin(mk)]) : xk = hk(this.dimension, this.rng), Jk = 0; Hk && Jk < this.dimension; Jk++) … [truncated]
+               if (Hk && !this.inNeighbourhood(xk)) return this.directAddPoint(xk)
+             }
+             kk === this.maxTries && (this.currentPoint = null)
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12099-L12103` → after: `L12950-L12962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12950-L12962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12950-L12962) · [Before (L12099-L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12099-L12103)

```diff
-         }
-         class UE {
-           constructor(EE, mE) {
-             let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new lE(EE, mE, XE), !Number.isInteger(EE) || !Number.isInteger(mE)) throw new Error(`Min and Max must be integers, but Min=${EE} and Max=${mE}`)
+           return null
+         }, Hk.prototype.fill = function() {
+           for (0 === this.samplePoints.length && this.addRandomPoint(); this.next(););
+           return this.samplePoints
+         }, Hk.prototype.getAllPoints = function() {
+           return this.samplePoints
+         }, Hk.prototype.getAllPointsWithDistance = function() {
+           var kk, mk = new Array(this.samplePoints.length),
+             Gk = 0,
+             Qk = 0;
+           for (Gk = 0; Gk < this.samplePoints.length; Gk++) {
+             for (kk = new Array(this.dimension + 1), Qk = 0; Qk < this.dimension; Qk++) kk[Qk] = this.samplePoints[Gk][Qk];
+             kk[this.dimension] = this.sampleDistance[Gk], mk[Gk] = kk
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12105-L12107` → after: `L12964-L13023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12964-L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12964-L13023) · [Before (L12105-L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12105-L12107)

```diff
-           sample(EE) {
-             const mE = this.uniformRealDistribution.sample(EE);
-             return Math.floor(mE)
+           return mk
+         }, Hk.prototype.reset = function() {
+           var kk = this.grid.data,
+             mk = 0;
+           for (mk = 0; mk < kk.length; mk++) kk[mk] = [];
+           this.samplePoints = [], this.currentPoint = null, this.processList.length = 0
+         }, kk.exports = Hk
+       },
+       66230: (kk, mk, Gk) => {
+         var Qk = Gk(66238);
+         var hk = {};
+         kk.exports = function(kk) {
+           return hk[kk] || (hk[kk] = function(kk) {
+             var mk, Gk = Qk(2, kk),
+               hk = [];
+             for (Gk = Gk.filter((function(mk) {
+ ... (44 more added lines; see GitHub link above)
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12110-L12115` → after: `L13028-L13051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13028-L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13028-L13051) · [Before (L12110-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12110-L12115)

```diff
-         class DE {
-           constructor(EE) {
-             this.probability = EE
-           }
-           sample(EE) {
-             return EE.next() < this.probability
+       },
+       66219: kk => {
+         kk.exports = {
+           integer: function(kk) {
+             var mk, Gk = kk.length,
+               Qk = 1,
+               hk = new Array(Gk);
+             for (mk = Gk; mk > 0; mk--) hk[mk - 1] = Qk, Qk *= kk[mk - 1];
+             return {
+               stride: hk,
+               data: new Uint32Array(Qk)
+             }
+           },
+           array: function(kk) {
+             var mk, Gk, Qk = kk.length,
+               hk = 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12119-L12142` → after: `L13055-L13056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13055-L13056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13055-L13056) · [Before (L12119-L12142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12119-L12142)

```diff
-       756: (EE, mE, XE) => {
-         XE.d(mE, {
-           A: () => qE,
-           D: () => LE,
-           G: () => ME,
-           H: () => DE,
-           R: () => IE,
-           d: () => UE,
-           h: () => lE,
-           j: () => OE,
-           t: () => pE,
-           w: () => cE
-         });
-         var uE = XE(765);
-         const OE = 36;
-         let pE = function(EE) {
- ... (8 more removed lines; see GitHub link above)
+       43300: (kk, mk, Gk) => {
+         var Qk = Gk(43308);
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12145-L12151` → after: `L13059-L13063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13059-L13063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13059-L13063) · [Before (L12145-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12145-L12151)

```diff
-           return void 0 === EE || null === EE
-         }
-         const qE = 32,
-           CE = 0 | Math.log2(qE);
- 
-         function IE(EE) {
-           return EE >> CE
+           for (var mk, Gk, hk = 0, ck = kk.length, xk = 0; xk < kk.length;) {
+             for (mk = kk[xk], Gk = 0; xk < ck && kk[xk] === mk;) ++xk, ++Gk;
+             hk += Qk.log2(Gk) / 7 | 0, hk += Qk.log2(mk >>> 0) / 7 | 0, hk += 2
+           }
+           return hk
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12153-L12155` → after: `L13065-L13085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13065-L13085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13065-L13085) · [Before (L12153-L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12153-L12155)

```diff
- 
-         function cE(EE) {
-           return EE << CE
+         mk.size = hk, mk.encode = function(kk, mk) {
+           mk || (mk = new Uint8Array(hk(kk)));
+           for (var Gk, Qk, ck = 0, xk = mk.length, Hk = 0; Hk < kk.length;) {
+             for (Gk = kk[Hk], Qk = 0; Hk < kk.length && kk[Hk] === Gk;) ++Hk, ++Qk;
+             for (; ck < xk && Qk >= 128;) mk[ck++] = 128 + (127 & Qk), Qk >>>= 7;
+             if (ck >= xk) throw new Error("RLE buffer overflow");
+             for (mk[ck++] = Qk, Gk >>>= 0; ck < xk && Gk >= 128;) mk[ck++] = 128 + (127 & Gk), Gk >>>= 7;
+             if (ck >= xk) throw new Error("RLE buffer overflow");
+             mk[ck++] = Gk
+           }
+           return mk
+         }, mk.decode = function(kk, mk) {
+           for (var Gk, Qk, hk, ck, xk = mk.length, Hk = kk.length, Jk = 0, dk = 0; dk < Hk;) {
+             for (Gk = 0, Qk = 0; dk < Hk && kk[dk] >= 128;) Gk += (127 & kk[dk++]) << Qk, Qk += 7;
+             if (Gk += kk[dk++] << Qk, dk >= Hk) throw new Error("RLE buffer underrun");
+             if (Jk + Gk > xk) throw new Error("Chunk buffer overflow");
+ ... (5 more added lines; see GitHub link above)
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12157` → after: `L13087-L13088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13087-L13088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13087-L13088) · [Before (L12157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12157)

```diff
- 
+       },
+       43308: (kk, mk) => {
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12159` → after: `L13090-L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13090-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13090-L13091) · [Before (L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12159)

```diff
-           return JSON.stringify(EE)
+           var mk = 32;
+           return (kk &= -kk) && mk--, 65535 & kk && (mk -= 16), 16711935 & kk && (mk -= 8), 252645135 & kk && (mk -= 4), 858993459 & kk && (mk -= 2), 1431655765 & kk && (mk -= 1), mk
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12161-L12167` → after: `L13093-L13139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13093-L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13093-L13139) · [Before (L12161-L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12161-L12167)

```diff
-         LE(new Array(OE).fill(null));
-         uE.d, Number(atob("NQ==")), Number(atob("MTM="));
- 
-         function ME(EE, mE) {
-           if ("Air" === EE) return 0;
-           const XE = mE[EE];
-           return null === XE || void 0 === XE ? void 0 : XE.id
+         mk.INT_BITS = 32, mk.INT_MAX = 2147483647, mk.INT_MIN = -1 << 31, mk.sign = function(kk) {
+           return (kk > 0) - (kk < 0)
+         }, mk.abs = function(kk) {
+           var mk = kk >> 31;
+           return (kk ^ mk) - mk
+         }, mk.min = function(kk, mk) {
+           return mk ^ (kk ^ mk) & -(kk < mk)
+         }, mk.max = function(kk, mk) {
+           return kk ^ (kk ^ mk) & -(kk < mk)
+         }, mk.isPow2 = function(kk) {
+           return !(kk & kk - 1) && !!kk
+         }, mk.log2 = function(kk) {
+           var mk, Gk;
+           return mk = (kk > 65535) << 4, mk |= Gk = ((kk >>>= mk) > 255) << 3, mk |= Gk = ((kk >>>= Gk) > 15) << 2, (mk |= Gk = ((kk >>>= Gk) > 3) << 1) | (kk >>>= Gk) >> 1
+         }, mk.log10 = function(kk) {
+           return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
+ ... (31 more added lines; see GitHub link above)
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12170-L12176` → after: `L13142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13142) · [Before (L12170-L12176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12170-L12176)

```diff
-       765: (EE, mE, XE) => {
-         XE.d(mE, {
-           d: () => uE
-         });
-         const uE = 894
-       },
-       438: EE => {
+       428: kk => {
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12181` → after: `L13147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13147) · [Before (L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12181)

```diff
-         mE.keys = () => [], mE.resolve = mE, mE.id = 438, EE.exports = mE
+         mk.keys = () => [], mk.resolve = mk, mk.id = 428, kk.exports = mk
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12204-L12210` → after: `L13170-L13176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13170-L13176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13170-L13176) · [Before (L12204-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12204-L12210)

```diff
-   }, XE.f = {}, XE.e = EE => Promise.all(Object.keys(XE.f).reduce(((mE, uE) => (XE.f[uE](EE, mE), mE)), [])), XE.u = EE => "static/js/6mv4m." + (95 === EE ? "worldgenTables" : EE) + "." + {
-     95: "62abb0a8",
-     99: "87a7f3f7",
-     100: "90507644",
-     101: "fdd68c32",
-     102: "2ac84676",
-     103: "247df10d"
+   }, Gk.f = {}, Gk.e = kk => Promise.all(Object.keys(Gk.f).reduce(((mk, Qk) => (Gk.f[Qk](kk, mk), mk)), [])), Gk.u = kk => "static/js/n07lhx." + (95 === kk ? "worldgenTables" : kk) + "." + {
+     95: "9b5ab2a9",
+     99: "53f7236a",
+     100: "09cf78c8",
+     101: "9276e94d",
+     102: "50995d4e",
+     103: "763470fd"
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12287` → after: `L13253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13253) · [Before (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12287)

```diff
-       XE = mE < 0 ? this.length + mE : mE;
+       Gk = mk < 0 ? this.length + mk : mk;
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12302-L12304` → after: `L13268-L13270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd...build/preprod.bloxd.io/n07lhx.7a0e17e6#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13268-L13270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/n07lhx.7a0e17e6/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13268-L13270) · [Before (L12302-L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a8d9eb35c5acf052ed95a7e049fdecfbab827bfd/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12302-L12304)

```diff
-     lc: () => IE,
-     Mc: () => cE,
-     BE: () => LE,
+     vM: () => jk,
+     uM: () => Mk,
+     BG: () => nk,
```
